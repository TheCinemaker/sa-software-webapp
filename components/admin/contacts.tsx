'use client'

import { useState, type FormEvent } from 'react'
import { money } from '@/lib/crm/quote'
import { ACTIVITY_KINDS, CONTACT_STATUSES, type Activity, type Contact } from '@/lib/crm/types'
import { Projects } from './projects'
import { Rentals } from './rentals'
import { Requests } from './requests'
import { Field, forgetUnsaved, localInput, Panel, Select, Table, useAdmin, useUnsaved, when } from './ui'

const FIELDS: [keyof Contact, string, string?][] = [
  ['name', 'Név'], ['company', 'Cégnév'], ['email', 'E-mail', 'email'], ['phone', 'Telefon', 'tel'],
  ['tax_number', 'Adószám'], ['country', 'Ország'], ['city', 'Település'], ['address', 'Cím'], ['source', 'Honnan jött'],
]

/** Új ügyfélnél bezárható űrlap, meglévőnél az adatlap maga szerkeszthető. */
function ContactForm({ contact, close }: { contact?: Contact; close?: (id?: string) => void }) {
  const { store, run } = useAdmin()
  const [state, setState] = useState<'clean' | 'dirty' | 'saved'>('clean')
  useUnsaved(state === 'dirty')

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const row = Object.fromEntries([...new FormData(event.currentTarget)].map(([k, v]) => [k, String(v).trim() || null])) as Partial<Contact>
    if (row.email) row.email = row.email.toLowerCase()
    let id = contact?.id
    const ok = await run(async () => {
      if (contact) await store.update('contacts', contact.id, row)
      else id = (await store.insert('contacts', row)).id
    })
    if (!ok) return
    setState('saved')
    forgetUnsaved()
    close?.(id)
  }

  return (
    <form className="a-form" onSubmit={submit} onChange={() => setState('dirty')} onReset={() => setState('clean')}>
      {FIELDS.map(([key, label, type]) => (
        <Field key={key} label={label}><input name={key} type={type ?? 'text'} required={key === 'name'} defaultValue={(contact?.[key] as string) ?? ''} /></Field>
      ))}
      <Field label="Állapot"><select key={contact?.status} name="status" defaultValue={contact?.status ?? 'érdeklődő'}>{CONTACT_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></Field>
      <Field label="Megjegyzés" wide><textarea name="notes" rows={3} defaultValue={contact?.notes ?? ''} /></Field>
      <div className="a-actions a-wide">
        <button type="submit" className="a-primary" disabled={!!contact && state !== 'dirty'}>{state === 'saved' && contact ? 'Mentve ✓' : 'Mentés'}</button>
        {close ? <button type="button" onClick={() => close()}>Mégse</button> : state === 'dirty' && <button type="reset">Visszaállítás</button>}
      </div>
    </form>
  )
}

export function Contacts() {
  const { db, go } = useAdmin()
  const [query, setQuery] = useState('')
  const [adding, setAdding] = useState(false)
  const q = query.toLowerCase()
  const list = db.contacts.filter((c) => [c.name, c.company, c.email, c.phone, c.city].join(' ').toLowerCase().includes(q))

  // A tájékoztató szerint a megbízás nélkül maradt érdeklődőket egy év után törölni kell.
  const yearAgo = new Date(Date.now() - 365 * 86_400_000).toISOString()
  const stale = db.contacts.filter((c) =>
    c.created_at < yearAgo && c.status === 'érdeklődő' &&
    !db.projects.some((p) => p.contact_id === c.id) && !db.rentals.some((r) => r.contact_id === c.id) &&
    !db.activities.some((a) => a.contact_id === c.id && a.created_at >= yearAgo))

  return (
    <>
      <Panel title="Ügyfelek" actions={<div className="a-actions"><input type="search" placeholder="Keresés…" aria-label="Keresés az ügyfelek között" value={query} onChange={(e) => setQuery(e.target.value)} /><button type="button" className="a-primary" onClick={() => setAdding(true)}>+ Új ügyfél</button></div>}>
        {adding && <ContactForm close={(id) => { setAdding(false); if (id) go(`#ugyfel/${id}`) }} />}
        <Table empty={query ? 'Nincs találat.' : 'Még nincs ügyfél.'} head={['Név', 'Cég', 'Telefon', 'E-mail', 'Állapot', 'Rögzítve']}
          rows={list.map((c) => ({ key: c.id, onClick: () => go(`#ugyfel/${c.id}`), cells: [c.name, c.company ?? '–', c.phone ?? '–', c.email ?? '–', c.status, when(c.created_at)] }))} />
      </Panel>

      {stale.length > 0 && (
        <Panel title="Törlésre érett érdeklődők (1 évnél régebbi, megbízás nélkül)">
          <Table empty="" head={['Név', 'Rögzítve']} rows={stale.map((c) => ({ key: c.id, onClick: () => go(`#ugyfel/${c.id}`), cells: [c.name, when(c.created_at)] }))} />
        </Panel>
      )}
    </>
  )
}

function ActivityEditor({ activity, close }: { activity: Activity; close: () => void }) {
  const { store, run } = useAdmin()
  const [draft, setDraft] = useState({ kind: activity.kind, body: activity.body, at: localInput(activity.created_at) })
  const dirty = draft.kind !== activity.kind || draft.body !== activity.body || draft.at !== localInput(activity.created_at)
  useUnsaved(dirty)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const patch: Partial<Activity> = { kind: draft.kind, body: draft.body.trim() }
    if (draft.at !== localInput(activity.created_at)) patch.created_at = new Date(draft.at).toISOString()
    if (await run(() => store.update('activities', activity.id, patch))) close()
  }

  return (
    <form className="a-activity-edit" onSubmit={submit}>
      <input type="datetime-local" required aria-label="Időpont" value={draft.at} onChange={(e) => setDraft({ ...draft, at: e.target.value })} />
      <Select label="Típus" value={draft.kind} options={ACTIVITY_KINDS} onChange={(kind) => setDraft({ ...draft, kind })} />
      <textarea required rows={3} aria-label="Bejegyzés" autoFocus value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} />
      <div className="a-actions">
        <button type="submit" className="a-primary">Mentés</button>
        <button type="button" onClick={close}>Mégse</button>
        <button type="button" className="a-danger" onClick={async () => {
          if (window.confirm('Törlöd ezt a bejegyzést?') && (await run(() => store.remove('activities', activity.id)))) close()
        }}>Törlés</button>
      </div>
    </form>
  )
}

function Activities({ contactId }: { contactId: string }) {
  const { db, store, run } = useAdmin()
  const [editing, setEditing] = useState<string | null>(null)
  const list = db.activities.filter((a) => a.contact_id === contactId)
  const current = list.find((a) => a.id === editing)

  const add = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (await run(() => store.insert('activities', { contact_id: contactId, kind: f.kind, body: f.body }))) form.reset()
  }

  return (
    <Panel title="Előzmények">
      <form className="a-inline" onSubmit={add}>
        <select name="kind" aria-label="Típus">{ACTIVITY_KINDS.map((k) => <option key={k}>{k}</option>)}</select>
        <input name="body" required placeholder="Mi történt, mi a következő lépés?" aria-label="Bejegyzés" />
        <button type="submit" className="a-primary">Hozzáadás</button>
      </form>
      {current && <ActivityEditor key={current.id} activity={current} close={() => setEditing(null)} />}
      <Table empty="Még nincs bejegyzés." head={['Mikor', 'Típus', 'Bejegyzés', '']}
        rows={list.map((a) => ({
          key: a.id, cells: [when(a.created_at), a.kind, <span key="b" className="a-pre">{a.body}</span>, <button key="e" type="button" disabled={!!current} onClick={() => setEditing(a.id)}>Szerkesztés</button>],
        }))} />
    </Panel>
  )
}

export function ContactDetail({ id }: { id: string }) {
  const { db, store, run, go } = useAdmin()
  const contact = db.contacts.find((c) => c.id === id)
  if (!contact) return <p className="a-empty">Ez az ügyfél nem található.</p>

  const visitors = db.visitors.filter((v) => v.contact_id === id)
  const quotes = db.quotes.filter((q) => q.contact_id === id)
  const invoices = db.invoices.filter((i) => i.contact_id === id)

  // hozzáférési kérelem teljesítéséhez: minden róla tárolt adat egy fájlban
  const exportData = () => {
    const ids = new Set(visitors.map((v) => v.id))
    const data = {
      ügyfél: contact, ajánlatkérések: db.quote_requests.filter((r) => r.contact_id === id), projektek: db.projects.filter((p) => p.contact_id === id),
      előzmények: db.activities.filter((a) => a.contact_id === id), bérlések: db.rentals.filter((r) => r.contact_id === id), árajánlatok: quotes, számlák: invoices, látogatások: visitors, események: db.events.filter((e) => ids.has(e.visitor_id)),
    }
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    link.download = `ugyfeladatok-${contact.name.replace(/[^\p{L}\p{N}]+/gu, '-')}.json`
    link.click()
    URL.revokeObjectURL(link.href)
  }

  return (
    <>
      <Panel title={contact.name} actions={
        <div className="a-actions">
          <button type="button" className="a-primary" onClick={() => go(`#ajanlat/uj/${id}`)}>Új árajánlat</button>
          <button type="button" onClick={exportData}>Adatok exportja</button>
          <button type="button" className="a-danger" onClick={async () => {
            if (window.confirm(`${contact.name} MINDEN adata törlődik (kérések, projektek, bérlések, ajánlatok, látogatások). Folytatod?`)) {
              forgetUnsaved()
              if (await run(() => store.remove('contacts', id))) go('#ugyfelek')
            }
          }}>Törlés (GDPR)</button>
        </div>
      }>
        <p className="a-contactline">
          {contact.phone && <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}>{contact.phone}</a>}
          {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
          <span className="a-meta">Rögzítve: {when(contact.created_at)}</span>
        </p>
        <ContactForm contact={contact} />
      </Panel>

      <Activities contactId={id} />

      <Projects contactId={id} />

      <Rentals contactId={id} />

      <Panel title="Árajánlatok">
        <Table empty="Még nincs árajánlat." head={['Szám', 'Tárgy', 'Összeg', 'Állapot']}
          rows={quotes.map((q) => ({ key: q.id, onClick: () => go(`#ajanlat/${q.id}`), cells: [q.number, q.title, money(Number(q.total), q.currency), q.status] }))} />
      </Panel>


      <Panel title="Számlák és fizetések">
        <form className="a-form" onSubmit={async (event) => {
          event.preventDefault()
          const form = event.currentTarget
          const f = Object.fromEntries(new FormData(form)) as Record<string, string>
          const amount = Number(f.amount), paid = Number(f.paid_amount || 0)
          if (!Number.isFinite(amount) || amount <= 0 || !Number.isFinite(paid) || paid < 0 || paid > amount) return
          if (await run(() => store.insert('invoices', {
            contact_id: id, project_id: f.project_id || null, invoice_number: f.invoice_number.trim(), title: f.title.trim(),
            amount, currency: f.currency as 'HUF' | 'EUR', issued_at: f.issued_at || null, due_at: f.due_at || null,
            paid_amount: paid, paid_at: f.paid_at || null, status: paid >= amount ? 'fizetve' : paid > 0 ? 'részben fizetve' : 'nyitott',
            invoice_url: f.invoice_url || null, notes: f.notes || null,
          }))) form.reset()
        }}>
          <Field label="Számlaszám"><input name="invoice_number" required /></Field>
          <Field label="Megnevezés"><input name="title" required placeholder="Weboldal fejlesztés" /></Field>
          <Field label="Kapcsolódó projekt"><select name="project_id"><option value="">– nincs –</option>{db.projects.filter(x => x.contact_id === id).map(x => <option key={x.id} value={x.id}>{x.title}</option>)}</select></Field>
          <Field label="Összeg"><input name="amount" type="number" min="0.01" step="0.01" required /></Field>
          <Field label="Pénznem"><select name="currency"><option>HUF</option><option>EUR</option></select></Field>
          <Field label="Kiállítás dátuma"><input name="issued_at" type="date" /></Field>
          <Field label="Fizetési határidő"><input name="due_at" type="date" /></Field>
          <Field label="Eddig fizetve"><input name="paid_amount" type="number" min="0" step="0.01" defaultValue="0" /></Field>
          <Field label="Utolsó fizetés dátuma"><input name="paid_at" type="date" /></Field>
          <Field label="Számla PDF / online link" wide><input name="invoice_url" type="url" placeholder="https://…" /></Field>
          <Field label="Megjegyzés" wide><input name="notes" /></Field>
          <div className="a-actions a-wide"><button className="a-primary" type="submit">Számla rögzítése</button></div>
        </form>
        <Table empty="Még nincs rögzített számla." head={['Számlaszám','Megnevezés','Összeg','Fizetve','Hátralék','Határidő','Állapot']}
          rows={invoices.map(i => ({key:i.id,cells:[i.invoice_number,i.title,money(Number(i.amount),i.currency),money(Number(i.paid_amount),i.currency),money(Math.max(0,Number(i.amount)-Number(i.paid_amount)),i.currency),i.due_at || '–',Number(i.paid_amount)>=Number(i.amount)?'fizetve':Number(i.paid_amount)>0?'részben fizetve':'nyitott']}))} />
        <p className="a-meta">Kézi CRM-rögzítés. A Számlázz.hu-integráció később automatikusan tölti majd ezeket az adatokat.</p>
      </Panel>

      <Requests contactId={id} />
    </>
  )
}
