'use client'

import { money } from '@/lib/crm/quote'
import { huf, rentalDue } from '@/lib/rental'
import { today } from './rentals'
import type { Currency } from '@/lib/crm/types'
import { Panel, Table, useAdmin, when } from './ui'

const DAY = 86_400_000

export function Overview() {
  const { db, go } = useAdmin()
  const since = (days: number) => new Date(Date.now() - days * DAY).toISOString()
  const fresh = db.quote_requests.filter((r) => r.status === 'új')
  const open = db.projects.filter((p) => !['kész', 'elveszett'].includes(p.status))
  const sum = (list: typeof db.projects, currency: Currency) =>
    money(list.filter((p) => p.currency === currency).reduce((s, p) => s + Number(p.value ?? 0), 0), currency)
  const done = db.projects.filter((p) => p.status === 'kész')
  const week = db.visitors.filter((v) => v.last_seen >= since(7)).length
  const month = db.visitors.filter((v) => v.last_seen >= since(30)).length

  // A tájékoztató szerint a megbízás nélkül maradt érdeklődőket egy év után törölni kell.
  const stale = db.contacts.filter((c) =>
    c.created_at < since(365) && c.status === 'érdeklődő' &&
    !db.projects.some((p) => p.contact_id === c.id) && !db.activities.some((a) => a.contact_id === c.id && a.created_at >= since(365)))

  const stats: [string, string, string, string][] = [
    ['Új ajánlatkérés', String(fresh.length), `${db.quote_requests.length} összesen`, '#keresek'],
    ['Nyitott projektek', String(open.length), `${sum(open, 'HUF')} · ${sum(open, 'EUR')}`, '#projektek'],
    ['Megvalósult', String(done.length), `${sum(done, 'HUF')} · ${sum(done, 'EUR')}`, '#projektek'],
    ['Aktív bérlés', String(db.rentals.filter((r) => r.status === 'aktív').length), `esedékes: ${huf(db.rentals.reduce((s, r) => s + rentalDue(r, today()).amount, 0))}`, '#berlesek'],
    ['Látogató (7 nap)', String(week), `${month} az elmúlt 30 napban`, '#latogatok'],
  ]

  return (
    <>
      <div className="a-stats">
        {stats.map(([label, value, note, hash]) => (
          <button key={label} type="button" onClick={() => go(hash)}><span>{label}</span><strong>{value}</strong><small>{note}</small></button>
        ))}
      </div>

      <Panel title="Új ajánlatkérések">
        <Table empty="Nincs feldolgozatlan ajánlatkérés." head={['Érkezett', 'Név', 'Telefon', 'Miben']}
          rows={fresh.map((r) => ({ key: r.id, onClick: () => go(`#ugyfel/${r.contact_id}`), cells: [when(r.created_at), r.name, r.phone, r.services.join(', ') || '–'] }))} />
      </Panel>

      <Panel title="Határidős projektek">
        <Table empty="Nincs határidős nyitott projekt." head={['Határidő', 'Projekt', 'Ügyfél', 'Állapot']}
          rows={open.filter((p) => p.due_date).sort((a, b) => a.due_date!.localeCompare(b.due_date!)).slice(0, 8).map((p) => ({
            key: p.id, onClick: () => go('#projektek'),
            cells: [<span key="d" className={p.due_date! < new Date().toISOString().slice(0, 10) ? 'a-late' : undefined}>{p.due_date}</span>, p.title, db.contacts.find((c) => c.id === p.contact_id)?.name ?? '–', p.status],
          }))} />
      </Panel>

      <Panel title="Utolsó látogatói események">
        <Table empty="Még nincs rögzített esemény. Csak a sütiket elfogadó látogatók jelennek meg." head={['Mikor', 'Ki', 'Mit', 'Hol']}
          rows={db.events.slice(0, 12).map((e) => {
            const visitor = db.visitors.find((v) => v.id === e.visitor_id)
            const contact = db.contacts.find((c) => c.id === visitor?.contact_id)
            return { key: e.id, onClick: () => go(contact ? `#ugyfel/${contact.id}` : '#latogatok'), cells: [when(e.created_at), contact?.name ?? `névtelen ${e.visitor_id.slice(0, 6)}`, e.kind === 'click' ? e.label : 'oldalmegnyitás', e.path] }
          })} />
      </Panel>

      {stale.length > 0 && (
        <Panel title="Törlésre érett érdeklődők (1 évnél régebbi, megbízás nélkül)">
          <Table empty="" head={['Név', 'Rögzítve']} rows={stale.map((c) => ({ key: c.id, onClick: () => go(`#ugyfel/${c.id}`), cells: [c.name, when(c.created_at)] }))} />
        </Panel>
      )}
    </>
  )
}
