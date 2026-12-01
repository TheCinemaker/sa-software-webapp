'use client'

import { money } from '@/lib/crm/quote'
import { Panel, Table, when, useAdmin } from './ui'

const dateLabel = (value: string | null | undefined) => value
  ? new Date(value + (value.length === 10 ? 'T12:00:00' : '')).toLocaleDateString('hu-HU')
  : 'Nincs határidő'

export function Dashboard() {
  const { db, go } = useAdmin()
  const today = new Date().toISOString().slice(0, 10)
  const activeProjects = db.projects.filter(p => ['elfogadva', 'folyamatban'].includes(p.status))
  const openRequests = db.quote_requests.filter(r => !['lezárt'].includes(r.status))
  const openQuotes = db.quotes.filter(q => ['vázlat', 'elküldve'].includes(q.status))
  const overdueProjects = activeProjects.filter(p => p.due_date && p.due_date < today)
  const unpaid = db.invoices.filter(i => Number(i.amount) > Number(i.paid_amount))
  const overdueInvoices = unpaid.filter(i => i.due_at && i.due_at < today)
  const outstandingHuf = unpaid.filter(i => i.currency === 'HUF').reduce((sum, i) => sum + Math.max(0, Number(i.amount) - Number(i.paid_amount)), 0)
  const outstandingEur = unpaid.filter(i => i.currency === 'EUR').reduce((sum, i) => sum + Math.max(0, Number(i.amount) - Number(i.paid_amount)), 0)
  const recent = [...db.activities].sort((a,b) => b.created_at.localeCompare(a.created_at)).slice(0, 7)
  const dueProjects = [...activeProjects].filter(p => p.due_date).sort((a,b) => (a.due_date ?? '').localeCompare(b.due_date ?? '')).slice(0, 5)

  const stats = [
    { label: 'Ügyfelek', value: db.contacts.length, note: 'Összes kapcsolat', href: '#ugyfelek' },
    { label: 'Aktív projektek', value: activeProjects.length, note: 'Elfogadva vagy folyamatban', href: '#projektek' },
    { label: 'Nyitott ajánlatkérések', value: openRequests.length, note: 'Feldolgozást igényel', href: '#keresek' },
    { label: 'Nyitott ajánlatok', value: openQuotes.length, note: 'Vázlat vagy elküldve', href: '#ajanlatok' },
  ]

  return (
    <div className="a-dashboard">
      <header className="a-pagehead">
        <div><p className="a-kicker">SA SOFTWARE / ÜGYFÉLKAPCSOLAT</p><h1>Áttekintés</h1><p className="a-subtitle">A vállalkozásod ügyfelei, projektjei és pénzügyei egy helyen.</p></div>
        <div className="a-head-actions"><button type="button" onClick={() => go('#ugyfelek')}>Ügyfelek</button><button type="button" className="a-primary" onClick={() => go('#projektek')}>Projekt megnyitása <span aria-hidden>↗</span></button></div>
      </header>

      <section className="a-statgrid" aria-label="Üzleti áttekintés">
        {stats.map((s, i) => <button className="a-stat" key={s.label} onClick={() => go(s.href)}>
          <span className="a-stat-index">0{i + 1}</span><span className="a-stat-label">{s.label}</span><strong>{s.value}</strong><small>{s.note}</small>
        </button>)}
      </section>

      <section className="a-focusgrid">
        <div className="a-focus a-focus-dark">
          <div><p className="a-kicker">PÉNZÜGYI HELYZET</p><h2>{money(outstandingHuf, 'HUF')}</h2>{outstandingEur > 0 && <p className="a-eur-total">+ {money(outstandingEur, 'EUR')}</p>}<p>Rögzített, még be nem folyt számlák összege</p></div>
          <div className="a-focus-foot"><span>{unpaid.length} nyitott számla</span><span>{overdueInvoices.length} lejárt</span><button onClick={() => go('#ugyfelek')}>Ügyfelek és számlák ↗</button></div>
        </div>
        <div className="a-focus a-focus-alert">
          <p className="a-kicker">FIGYELMET IGÉNYEL</p>
          <div className="a-alertrow"><strong>{overdueProjects.length}</strong><span>lejárt projekt határidő</span></div>
          <div className="a-alertrow"><strong>{overdueInvoices.length}</strong><span>lejárt számla</span></div>
          <div className="a-alertrow"><strong>{openRequests.length}</strong><span>nyitott ajánlatkérés</span></div>
          <button onClick={() => go('#keresek')}>Ajánlatkérések áttekintése ↗</button>
        </div>
      </section>

      <section className="a-dashboard-columns">
        <Panel title="Közelgő projekt-határidők" actions={<button type="button" onClick={() => go('#projektek')}>Összes projekt ↗</button>}>
          <Table empty="Nincs határidővel rendelkező aktív projekt." head={['Projekt', 'Ügyfél', 'Határidő', 'Állapot']}
            rows={dueProjects.map(p => ({ key:p.id, onClick:() => go('#projektek'), cells:[p.title, db.contacts.find(c => c.id === p.contact_id)?.name ?? '–', <span className={p.due_date && p.due_date < today ? 'a-overdue' : ''}>{dateLabel(p.due_date)}</span>, p.status] }))} />
        </Panel>
        <Panel title="Legutóbbi ügyfél-előzmények" actions={<button type="button" onClick={() => go('#ugyfelek')}>Ügyfelek ↗</button>}>
          {recent.length ? <div className="a-timeline">{recent.map(a => <button type="button" key={a.id} className="a-timeline-item" onClick={() => go('#ugyfel/' + a.contact_id)}>
            <span className="a-timeline-dot" /><span className="a-timeline-main"><strong>{db.contacts.find(c => c.id === a.contact_id)?.name ?? 'Ismeretlen ügyfél'}</strong><span>{a.body}</span><small>{a.kind} · {when(a.created_at)}</small></span><span className="a-timeline-arrow">↗</span>
          </button>)}</div> : <p className="a-empty">Még nincs rögzített ügyfél-előzmény. A telefonhívásokat, e-maileket és megbeszéléseket az ügyfél adatlapján tudod naplózni.</p>}
        </Panel>
      </section>

      <footer className="a-dashboard-footer"><span>SA CRM</span><span>Az adatok a jelenlegi CRM-nyilvántartásból származnak. A számlák összege a kézzel rögzített tételeket tartalmazza.</span></footer>
    </div>
  )
}
