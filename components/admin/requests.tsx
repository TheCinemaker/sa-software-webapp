'use client'

import { useState, type FormEvent } from 'react'
import { RENTAL } from '@/lib/rental'
import { REQUEST_STATUSES, SERVICE_OPTIONS, type Contact, type QuoteRequest } from '@/lib/crm/types'
import { Field, Panel, Select, useAdmin, useUnsaved, when } from './ui'

const FIELDS: [keyof QuoteRequest, string, string?][] = [
  ['name', 'Név'], ['email', 'E-mail', 'email'], ['phone', 'Telefon', 'tel'], ['company', 'Cégnév'],
  ['tax_number', 'Adószám'], ['city', 'Település'], ['deadline', 'Határidő'], ['budget', 'Keret'],
]
const REQUIRED = ['name', 'email', 'phone']
// ezek az ügyfél adatlapján is szerepelnek
const SHARED = ['name', 'email', 'phone', 'company', 'tax_number', 'city'] as const

function RequestForm({ request, close }: { request: QuoteRequest; close: () => void }) {
  const { db, store, run } = useAdmin()
  const [dirty, setDirty] = useState(false)
  useUnsaved(dirty)
  const services = [...new Set([...SERVICE_OPTIONS, ...request.services])]

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const text = (key: string) => String(form.get(key) ?? '').trim()
    const row = {
      ...Object.fromEntries(FIELDS.map(([key]) => [key, text(key) || null])),
      email: text('email').toLowerCase(),
      message: text('message'),
      services: form.getAll('services').map(String),
    } as Partial<QuoteRequest>

    // Az adatlapon csak azt írjuk át, ami eddig is ebből a kérésből származott.
    const contact = db.contacts.find((c) => c.id === request.contact_id)
    const patch: Partial<Contact> = {}
    if (contact) {
      for (const key of SHARED) {
        const next = row[key] ?? null
        if ((contact[key] ?? null) === (request[key] ?? null) && next !== (contact[key] ?? null)) Object.assign(patch, { [key]: next })
      }
    }

    const ok = await run(async () => {
      await store.update('quote_requests', request.id, row)
      if (contact && Object.keys(patch).length) await store.update('contacts', contact.id, patch)
    })
    if (ok) close()
  }

  return (
    <form className="a-form" onSubmit={submit} onChange={() => setDirty(true)}>
      {FIELDS.map(([key, label, type]) => (
        <Field key={key} label={label}><input name={key} type={type ?? 'text'} required={REQUIRED.includes(key)} defaultValue={(request[key] as string) ?? ''} /></Field>
      ))}
      <fieldset className="a-checks a-wide">
        <legend>Miben</legend>
        {services.map((s) => <label key={s}><input type="checkbox" name="services" value={s} defaultChecked={request.services.includes(s)} />{s}</label>)}
      </fieldset>
      <Field label="Üzenet" wide><textarea name="message" rows={5} required defaultValue={request.message} /></Field>
      <p className="a-meta a-wide">A név és az elérhetőség javítása az ügyfél adatlapjára is átkerül, ha ott még a régi érték áll.</p>
      <div className="a-actions a-wide">
        <button type="submit" className="a-primary">Mentés</button>
        <button type="button" onClick={close}>Mégse</button>
      </div>
    </form>
  )
}

export function Requests({ contactId }: { contactId?: string }) {
  const { db, store, run, go } = useAdmin()
  const [editing, setEditing] = useState<string | null>(null)
  const list = db.quote_requests.filter((r) => !contactId || r.contact_id === contactId)

  return (
    <Panel title="Ajánlatkérések">
      {!list.length && <p className="a-empty">Még nem érkezett ajánlatkérés a weboldalról.</p>}
      {list.map((r) => (
        <article key={r.id} className="a-request">
          <header>
            <strong>{r.name}{r.company ? ` · ${r.company}` : ''}</strong>
            {r.services.includes(RENTAL.service) && <b className="a-rental">BÉRLÉS</b>}
            <span>{when(r.created_at)}</span>
            <Select label="Állapot" value={r.status} options={REQUEST_STATUSES} onChange={(status) => run(() => store.update('quote_requests', r.id, { status }))} />
          </header>
          {editing === r.id ? <RequestForm request={r} close={() => setEditing(null)} /> : (
            <>
              <p className="a-contactline">
                <a href={`tel:${r.phone.replace(/[^\d+]/g, '')}`}>{r.phone}</a>
                <a href={`mailto:${r.email}`}>{r.email}</a>
                {r.city && <span>{r.city}</span>}
                {r.tax_number && <span>Adószám: {r.tax_number}</span>}
              </p>
              {r.services.length > 0 && <ul className="a-tags">{r.services.map((s) => <li key={s}>{s}</li>)}</ul>}
              <p className="a-message">{r.message}</p>
              <p className="a-meta">Határidő: {r.deadline || '–'} · Keret: {r.budget || '–'}</p>
            </>
          )}
          {/* a hozzájárulás bizonyítéka: nem szerkeszthető, a marketing-hozzájárulás csak visszavonható */}
          <p className="a-meta">
            Marketing-hozzájárulás: {r.marketing_consent ? 'IGEN' : 'nincs'} · Tájékoztató elfogadva: {when(r.privacy_accepted_at)} (v{r.privacy_version})
          </p>
          <div className="a-actions">
            {editing !== r.id && <button type="button" disabled={list.some((x) => x.id === editing)} onClick={() => setEditing(r.id)}>Szerkesztés</button>}
            {!contactId && <button type="button" onClick={() => go(`#ugyfel/${r.contact_id}`)}>Ügyfél adatlapja</button>}
            <button type="button" onClick={() => go(`#ajanlat/uj/${r.contact_id}`)}>Árajánlat készítése</button>
            {r.services.includes(RENTAL.service) && !db.missing?.includes('rentals') && !db.rentals.some((x) => x.contact_id === r.contact_id) && (
              <button type="button" onClick={async () => {
                const domain = r.message.match(/Kért domain: (.+)$/m)?.[1] ?? null
                const ok = await run(() => store.insert('rentals', {
                  contact_id: r.contact_id, domain, status: 'előkészítés', setup_fee: RENTAL.setup, monthly_fee: RENTAL.monthly, hourly_fee: RENTAL.hourly, work: [],
                }))
                if (ok) go(`#ugyfel/${r.contact_id}`)
              }}>Bérlés indítása</button>
            )}
            <button type="button" onClick={async () => {
              const ok = await run(() => store.insert('projects', { contact_id: r.contact_id, title: r.services.join(', ') || 'Új projekt', status: 'érdeklődés', currency: 'HUF', notes: r.message }))
              if (ok) go(`#ugyfel/${r.contact_id}`)
            }}>Projekt nyitása</button>
            {r.marketing_consent && <button type="button" onClick={() => {
              if (window.confirm('Rögzíted, hogy visszavonta a marketing-hozzájárulást?')) run(() => store.update('quote_requests', r.id, { marketing_consent: false }))
            }}>Marketing visszavonása</button>}
            <button type="button" className="a-danger" onClick={() => {
              if (window.confirm(`Törlöd ${r.name} ajánlatkérését? Az ügyfél adatlapja megmarad.`)) run(() => store.remove('quote_requests', r.id))
            }}>Törlés</button>
          </div>
        </article>
      ))}
    </Panel>
  )
}
