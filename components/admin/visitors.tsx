'use client'

import { useState } from 'react'
import type { Visitor } from '@/lib/crm/types'
import { Panel, Table, useAdmin, when } from './ui'

export function VisitorTimeline({ visitor }: { visitor: Visitor }) {
  const { db } = useAdmin()
  const events = db.events.filter((e) => e.visitor_id === visitor.id)
  return (
    <div className="a-timeline">
      <p className="a-meta">
        Első: {when(visitor.created_at)} · Utolsó: {when(visitor.last_seen)} · {visitor.device ?? '?'} · {visitor.browser ?? '?'} · {visitor.country ?? 'ismeretlen ország'}
        {visitor.referrer && ` · innen: ${visitor.referrer}`}{visitor.campaign && ` · kampány: ${visitor.campaign}`}
      </p>
      <ol>
        {events.map((e) => <li key={e.id}><time>{when(e.created_at)}</time><b>{e.path}</b><span>{e.kind === 'click' ? e.label : 'megnyitotta'}</span></li>)}
      </ol>
    </div>
  )
}

export function Visitors() {
  const { db, go } = useAdmin()
  const [selected, setSelected] = useState<string | null>(null)
  const visitor = db.visitors.find((v) => v.id === selected)
  const since = new Date(Date.now() - 30 * 86_400_000).toISOString()
  const top = (values: (string | null)[]) =>
    Object.entries(values.reduce<Record<string, number>>((m, v) => (v ? { ...m, [v]: (m[v] ?? 0) + 1 } : m), {})).sort((a, b) => b[1] - a[1]).slice(0, 8)
  const recent = db.events.filter((e) => e.created_at >= since)

  return (
    <>
      <div className="a-columns">
        <Panel title="Legnézettebb oldalak (30 nap)">
          <Table empty="Nincs adat." head={['Oldal', 'Megnyitás']} rows={top(recent.filter((e) => e.kind === 'pageview').map((e) => e.path)).map(([k, n]) => ({ key: k, cells: [k, n] }))} />
        </Panel>
        <Panel title="Leggyakoribb kattintások (30 nap)">
          <Table empty="Nincs adat." head={['Mire', 'Db']} rows={top(recent.filter((e) => e.kind === 'click').map((e) => e.label)).map(([k, n]) => ({ key: k, cells: [k, n] }))} />
        </Panel>
        <Panel title="Honnan jönnek">
          <Table empty="Nincs adat." head={['Forrás', 'Látogató']} rows={top(db.visitors.map((v) => v.campaign || v.referrer || 'közvetlen')).map(([k, n]) => ({ key: k, cells: [k, n] }))} />
        </Panel>
      </div>

      {visitor && (
        <Panel title={`Látogató ${visitor.id.slice(0, 6)}`} actions={<button type="button" onClick={() => setSelected(null)}>Bezár</button>}>
          <VisitorTimeline visitor={visitor} />
        </Panel>
      )}

      <Panel title="Látogatók">
        <Table empty="Még nincs látogató. Csak a sütiket elfogadók jelennek meg." head={['Utoljára', 'Ki', 'Események', 'Eszköz', 'Forrás']}
          rows={db.visitors.map((v) => {
            const contact = db.contacts.find((c) => c.id === v.contact_id)
            return {
              key: v.id, onClick: () => (contact ? go(`#ugyfel/${contact.id}`) : setSelected(v.id)),
              cells: [when(v.last_seen), contact?.name ?? `névtelen ${v.id.slice(0, 6)}`, db.events.filter((e) => e.visitor_id === v.id).length, v.device ?? '–', v.campaign || v.referrer || 'közvetlen'],
            }
          })} />
      </Panel>
    </>
  )
}
