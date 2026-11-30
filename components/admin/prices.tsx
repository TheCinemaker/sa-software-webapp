'use client'

import { useState, type FormEvent } from 'react'
import type { PriceItem } from '@/lib/crm/types'
import { Field, Panel, useAdmin } from './ui'

function Price({ item, field }: { item: PriceItem; field: 'price_huf' | 'price_eur' }) {
  const { store, run } = useAdmin()
  return (
    <input type="number" min="0" step="any" placeholder="egyedi" aria-label={`${item.name} ${field === 'price_huf' ? 'forint' : 'euró'} ára`}
      key={String(item[field])} defaultValue={item[field] ?? ''}
      onBlur={(e) => {
        const next = e.target.value === '' ? null : Number(e.target.value)
        if (next !== (item[field] === null ? null : Number(item[field]))) run(() => store.update('price_items', item.id, { [field]: next }))
      }} />
  )
}

export function Prices() {
  const { db, store, run } = useAdmin()
  const [query, setQuery] = useState('')
  const sections = [...new Set(db.price_items.map((i) => i.section))]
  const match = (i: PriceItem) => i.name.toLowerCase().includes(query.toLowerCase())

  const add = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>
    const sort = Math.max(0, ...db.price_items.filter((i) => i.section === f.section).map((i) => i.sort)) + 1
    const ok = await run(() => store.insert('price_items', {
      section: f.section, name: f.name, unit: f.unit, sort, is_from: false, active: true,
      price_huf: f.huf ? Number(f.huf) : null, price_eur: f.eur ? Number(f.eur) : null,
    }))
    if (ok) form.reset()
  }

  return (
    <>
      <Panel title="Árlista" actions={<input type="search" placeholder="Tétel keresése…" aria-label="Tétel keresése" value={query} onChange={(e) => setQuery(e.target.value)} />}>
        <p className="a-meta">Az ár a mezőből kilépve mentődik. Üres mező: egyedi kalkuláció. A már elkészült ajánlatok árai nem változnak.</p>
        {sections.map((section) => {
          const items = db.price_items.filter((i) => i.section === section && match(i))
          return items.length ? (
            <details key={section} open={!!query}>
              <summary>{section} <small>{items.length}</small></summary>
              <div className="a-scroll">
                <table className="a-prices">
                  <thead><tr><th>Megnevezés</th><th>Egység</th><th>HUF</th><th>EUR</th><th>-tól</th><th>Aktív</th></tr></thead>
                  <tbody>
                    {items.map((i) => (
                      <tr key={i.id} className={i.active ? undefined : 'is-off'}>
                        <td>{i.name}</td><td>{i.unit}</td>
                        <td><Price item={i} field="price_huf" /></td><td><Price item={i} field="price_eur" /></td>
                        <td><input type="checkbox" aria-label="Induló ár" checked={i.is_from} onChange={(e) => run(() => store.update('price_items', i.id, { is_from: e.target.checked }))} /></td>
                        <td><input type="checkbox" aria-label="Aktív" checked={i.active} onChange={(e) => run(() => store.update('price_items', i.id, { active: e.target.checked }))} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          ) : null
        })}
      </Panel>
      <Panel title="Új tétel">
        <form className="a-form" onSubmit={add}>
          <Field label="Fejezet"><input name="section" list="sections" required /><datalist id="sections">{sections.map((s) => <option key={s} value={s} />)}</datalist></Field>
          <Field label="Megnevezés"><input name="name" required /></Field>
          <Field label="Egység"><input name="unit" required defaultValue="óra" /></Field>
          <Field label="Ár HUF"><input name="huf" type="number" min="0" step="any" /></Field>
          <Field label="Ár EUR"><input name="eur" type="number" min="0" step="any" /></Field>
          <div className="a-actions a-wide"><button type="submit" className="a-primary">Hozzáadás</button></div>
        </form>
      </Panel>
    </>
  )
}
