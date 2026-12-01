'use client'

import { useState, type FormEvent } from 'react'
import type { PriceItem } from '@/lib/crm/types'
import { CommitInput, Field, Panel, useAdmin } from './ui'

const toPrice = (text: string) => (text.trim() === '' ? null : Number(text.replace(/\s/g, '').replace(',', '.')))

function Row({ item, sections }: { item: PriceItem; sections: string[] }) {
  const { db, store, run } = useAdmin()
  const save = (patch: Partial<PriceItem>) => run(() => store.update('price_items', item.id, patch))
  const endOf = (section: string) => Math.max(0, ...db.price_items.filter((i) => i.section === section).map((i) => i.sort)) + 1

  const price = (field: 'price_huf' | 'price_eur', label: string) => (
    <CommitInput className="a-price" inputMode="decimal" placeholder="egyedi" aria-label={`${item.name} ${label} ára`}
      value={item[field] === null ? '' : String(Number(item[field])).replace('.', ',')}
      onCommit={async (text) => {
        const next = toPrice(text)
        if (next !== null && !(Number.isFinite(next) && next >= 0)) return false
        return save({ [field]: next })
      }} />
  )

  return (
    <tr className={item.active ? undefined : 'is-off'}>
      <td><CommitInput className="a-name" required aria-label="Megnevezés" value={item.name} onCommit={(name) => save({ name })} /></td>
      <td><CommitInput className="a-unit" required aria-label={`${item.name} egysége`} value={item.unit} onCommit={(unit) => save({ unit })} /></td>
      <td>{price('price_huf', 'forint')}</td>
      <td>{price('price_eur', 'euró')}</td>
      <td><input type="checkbox" aria-label="Induló ár" checked={item.is_from} onChange={(e) => save({ is_from: e.target.checked })} /></td>
      <td><input type="checkbox" aria-label="Aktív" checked={item.active} onChange={(e) => save({ active: e.target.checked })} /></td>
      <td>
        <select className="a-move" aria-label={`${item.name} fejezete`} value={item.section}
          onChange={(e) => save({ section: e.target.value, sort: endOf(e.target.value) })}>
          {sections.map((s) => <option key={s}>{s}</option>)}
        </select>
      </td>
      <td><button type="button" className="a-danger" aria-label={`${item.name} törlése`} onClick={() => {
        if (window.confirm(`Végleg törlöd az árlistából: ${item.name}? A már elkészült ajánlatok nem változnak.`)) run(() => store.remove('price_items', item.id))
      }}>×</button></td>
    </tr>
  )
}

export function Prices() {
  const { db, store, run } = useAdmin()
  const [query, setQuery] = useState('')
  const sections = [...new Set(db.price_items.map((i) => i.section))]
  const match = (i: PriceItem) => `${i.name} ${i.section}`.toLowerCase().includes(query.toLowerCase())

  const add = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>
    const sort = Math.max(0, ...db.price_items.filter((i) => i.section === f.section).map((i) => i.sort)) + 1
    const ok = await run(() => store.insert('price_items', {
      section: f.section.trim(), name: f.name.trim(), unit: f.unit.trim(), sort, is_from: false, active: true,
      price_huf: toPrice(f.huf), price_eur: toPrice(f.eur),
    }))
    if (ok) form.reset()
  }

  return (
    <>
      <Panel title="Árlista" actions={<input type="search" placeholder="Tétel keresése…" aria-label="Tétel keresése" value={query} onChange={(e) => setQuery(e.target.value)} />}>
        <p className="a-meta">Minden mező helyben szerkeszthető: kilépéskor vagy Enterre mentődik, Esc visszaállít. Üres ár: egyedi kalkuláció. A már elkészült ajánlatok nem változnak.</p>
        {sections.map((section) => {
          const all = db.price_items.filter((i) => i.section === section)
          const items = all.filter(match)
          return items.length ? (
            // a kulcs átnevezéskor sem változik, így a fejezet nyitva marad
            <details key={all[0].id} open={query ? true : undefined}>
              <summary>{section} <small>{items.length}</small></summary>
              <label className="a-section-name">
                <span>Fejezet neve</span>
                <CommitInput required value={section} onCommit={(next) => run(() => Promise.all(all.map((i) => store.update('price_items', i.id, { section: next }))))} />
              </label>
              <div className="a-scroll">
                <table className="a-prices">
                  <thead><tr><th>Megnevezés</th><th>Egység</th><th>HUF</th><th>EUR</th><th>-tól</th><th>Aktív</th><th>Fejezet</th><th /></tr></thead>
                  <tbody>
                    {items.map((i) => <Row key={i.id} item={i} sections={sections} />)}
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
          <Field label="Ár HUF"><input name="huf" inputMode="decimal" pattern="[0-9 ]*([.,][0-9]+)?" /></Field>
          <Field label="Ár EUR"><input name="eur" inputMode="decimal" pattern="[0-9 ]*([.,][0-9]+)?" /></Field>
          <div className="a-actions a-wide"><button type="submit" className="a-primary">Hozzáadás</button></div>
        </form>
      </Panel>
    </>
  )
}
