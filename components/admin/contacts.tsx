'use client'

import { useState, type FormEvent } from 'react'
import { money } from '@/lib/crm/quote'
import { ACTIVITY_KINDS, CONTACT_STATUSES, type Contact } from '@/lib/crm/types'
import { Projects } from './projects'
import { Requests } from './requests'
import { Field, Panel, Table, useAdmin, when } from './ui'
import { VisitorTimeline } from './visitors'

const FIELDS: [keyof Contact, string, string?][] = [
  ['name', 'Név'], ['company', 'Cégnév'], ['email', 'E-mail', 'email'], ['phone', 'Telefon', 'tel'],
  ['tax_number', 'Adószám'], ['country', 'Ország'], ['city', 'Település'], ['address', 'Cím'], ['source', 'Honnan jött'],
]

function ContactForm({ contact, close }: { contact?: Contact; close: (id?: string) => void }) {
  const { store, run } = useAdmin()
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const row = Object.fromEntries([...new FormData(event.currentTarget)].map(([k, v]) => [k, String(v).trim() || null])) as Partial<Contact>
    if (row.email) row.email = row.email.toLowerCase()
    let id = contact?.id
    const ok = await run(async () => {
      if (contact) await store.update('contacts', contact.id, row)
      else id = (await store.insert('contacts', row)).id
    })
    if (ok) close(id)
  }
  return (
    <form className="a-form" onSubmit={submit}>
      {FIELDS.map(([key, label, type]) => (
        <Field key={key} label={label}><input name={key} type={type ?? 'text'} required={key === 'name'} defaultValue={(contact?.[key] as string) ?? ''} /></Field>
      ))}
      <Field label="Állapot"><select name="status" defaultValue={contact?.status ?? 'érdeklődő'}>{CONTACT_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></Field>
      <Field label="Megjegyzés" wide><textarea name="notes" rows={3} defaultValue={contact?.notes ?? ''} /></Field>
      <div className="a-actions a-wide"><button type="submit" className="a-primary">Mentés</button><button type="button" onClick={() => close()}>Mégse</button></div>
    </form>
  )
}

export function Contacts() {
  const { db, go } = useAdmin()
  const [query, setQuery] = useState('')
  const [adding, setAdding] = useState(false)
  const q = query.toLowerCase()
  const list = db.contacts.filter((c) => [c.name, c.company, c.email, c.phone, c.city].join(' ').toLowerCase().includes(q))

  return (
    <Panel title="Ügyfelek" actions={<div className="a-actions"><input type="search" placeholder="Keresés…" aria-label="Keresés az ügyfelek között" value={query} onChange={(e) => setQuery(e.target.value)} /><button type="button" className="a-primary" onClick={() => setAdding(true)}>+ Új ügyfél</button></div>}>
      {adding && <ContactForm close={(id) => { setAdding(false); if (id) go(`#ugyfel/${id}`) }} />}
      <Table empty={query ? 'Nincs találat.' : 'Még nincs ügyfél.'} head={['Név', 'Cég', 'Telefon', 'E-mail', 'Állapot', 'Rögzítve']}
        rows={list.map((c) => ({ key: c.id, onClick: () => go(`#ugyfel/${c.id}`), cells: [c.name, c.company ?? '–', c.phone ?? '–', c.email ?? '–', c.status, when(c.created_at)] }))} />
    </Panel>
  )
}

export function ContactDetail({ id }: { id: string }) {
  const { db, store, run, go } = useAdmin()
  const [editing, setEditing] = useState(false)
  const contact = db.contacts.find((c) => c.id === id)
  if (!contact) return <p className="a-empty">Ez az ügyfél nem található.</p>

  const visitors = db.visitors.filter((v) => v.contact_id === id)
  const quotes = db.quotes.filter((q) => q.contact_id === id)

  const addActivity = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (await run(() => store.insert('activities', { contact_id: id, kind: f.kind, body: f.body }))) form.reset()
  }

  // hozzáférési kérelem teljesítéséhez: minden róla tárolt adat egy fájlban
  const exportData = () => {
    const ids = new Set(visitors.map((v) => v.id))
    const data = {
      ügyfél: contact, ajánlatkérések: db.quote_requests.filter((r) => r.contact_id === id), projektek: db.projects.filter((p) => p.contact_id === id),
      előzmények: db.activities.filter((a) => a.contact_id === id), árajánlatok: quotes, látogatások: visitors, események: db.events.filter((e) => ids.has(e.visitor_id)),
    }
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    link.download = `ugyfeladatok-${contact.name.replace(/\W+/g, '-')}.json`
    link.click()
    URL.revokeObjectURL(link.href)
  }

  return (
    <>
      <Panel title={contact.name} actions={
        <div className="a-actions">
          <button type="button" className="a-primary" onClick={() => go(`#ajanlat/uj/${id}`)}>Új árajánlat</button>
          <button type="button" onClick={() => setEditing(!editing)}>Szerkesztés</button>
          <button type="button" onClick={exportData}>Adatok exportja</button>
          <button type="button" className="a-danger" onClick={async () => {
            if (window.confirm(`${contact.name} MINDEN adata törlődik (kérések, projektek, ajánlatok, látogatások). Folytatod?`) && (await run(() => store.remove('contacts', id)))) go('#ugyfelek')
          }}>Törlés (GDPR)</button>
        </div>
      }>
        {editing ? <ContactForm contact={contact} close={() => setEditing(false)} /> : (
          <dl className="a-data">
            {FIELDS.slice(1).map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{(contact[key] as string) || '–'}</dd></div>)}
            <div><dt>Állapot</dt><dd>{contact.status}</dd></div>
            <div><dt>Rögzítve</dt><dd>{when(contact.created_at)}</dd></div>
            {contact.notes && <div className="a-wide"><dt>Megjegyzés</dt><dd>{contact.notes}</dd></div>}
          </dl>
        )}
      </Panel>

      <Panel title="Előzmények">
        <form className="a-inline" onSubmit={addActivity}>
          <select name="kind" aria-label="Típus">{ACTIVITY_KINDS.map((k) => <option key={k}>{k}</option>)}</select>
          <input name="body" required placeholder="Mi történt, mi a következő lépés?" aria-label="Bejegyzés" />
          <button type="submit" className="a-primary">Hozzáadás</button>
        </form>
        <Table empty="Még nincs bejegyzés." head={['Mikor', 'Típus', 'Bejegyzés', '']}
          rows={db.activities.filter((a) => a.contact_id === id).map((a) => ({
            key: a.id, cells: [when(a.created_at), a.kind, a.body, <button key="x" type="button" aria-label="Bejegyzés törlése" onClick={() => run(() => store.remove('activities', a.id))}>×</button>],
          }))} />
      </Panel>

      <Projects contactId={id} />

      <Panel title="Árajánlatok">
        <Table empty="Még nincs árajánlat." head={['Szám', 'Tárgy', 'Összeg', 'Állapot']}
          rows={quotes.map((q) => ({ key: q.id, onClick: () => go(`#ajanlat/${q.id}`), cells: [q.number, q.title, money(Number(q.total), q.currency), q.status] }))} />
      </Panel>

      <Requests contactId={id} />

      <Panel title="Weboldal-látogatásai">
        {!visitors.length && <p className="a-empty">Nincs hozzákötött látogatás (nem fogadta el a követést, vagy nem a weboldalról jött).</p>}
        {visitors.map((v) => <VisitorTimeline key={v.id} visitor={v} />)}
      </Panel>
    </>
  )
}
