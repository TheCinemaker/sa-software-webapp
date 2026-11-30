'use client'

import { REQUEST_STATUSES } from '@/lib/crm/types'
import { Panel, Select, useAdmin, when } from './ui'

export function Requests({ contactId }: { contactId?: string }) {
  const { db, store, run, go } = useAdmin()
  const list = db.quote_requests.filter((r) => !contactId || r.contact_id === contactId)

  return (
    <Panel title="Ajánlatkérések">
      {!list.length && <p className="a-empty">Még nem érkezett ajánlatkérés a weboldalról.</p>}
      {list.map((r) => (
        <article key={r.id} className="a-request">
          <header>
            <strong>{r.name}{r.company ? ` · ${r.company}` : ''}</strong>
            <span>{when(r.created_at)}</span>
            <Select label="Állapot" value={r.status} options={REQUEST_STATUSES} onChange={(status) => run(() => store.update('quote_requests', r.id, { status }))} />
          </header>
          <p className="a-contactline">
            <a href={`tel:${r.phone.replace(/[^\d+]/g, '')}`}>{r.phone}</a>
            <a href={`mailto:${r.email}`}>{r.email}</a>
            {r.city && <span>{r.city}</span>}
            {r.tax_number && <span>Adószám: {r.tax_number}</span>}
          </p>
          {r.services.length > 0 && <ul className="a-tags">{r.services.map((s) => <li key={s}>{s}</li>)}</ul>}
          <p className="a-message">{r.message}</p>
          <p className="a-meta">
            Határidő: {r.deadline || '–'} · Keret: {r.budget || '–'} · Marketing-hozzájárulás: {r.marketing_consent ? 'IGEN' : 'nincs'} · Tájékoztató elfogadva: {when(r.privacy_accepted_at)} (v{r.privacy_version})
          </p>
          <div className="a-actions">
            {!contactId && <button type="button" onClick={() => go(`#ugyfel/${r.contact_id}`)}>Ügyfél adatlapja</button>}
            <button type="button" onClick={() => go(`#ajanlat/uj/${r.contact_id}`)}>Árajánlat készítése</button>
            <button type="button" onClick={async () => {
              const ok = await run(() => store.insert('projects', { contact_id: r.contact_id, title: r.services.join(', ') || 'Új projekt', status: 'érdeklődés', currency: 'HUF', notes: r.message }))
              if (ok) go(`#ugyfel/${r.contact_id}`)
            }}>Projekt nyitása</button>
          </div>
        </article>
      ))}
    </Panel>
  )
}
