'use client'

import { createContext, useContext, type ReactNode } from 'react'
import type { Store } from '@/lib/crm/store'
import type { Database } from '@/lib/crm/types'

export type Admin = {
  db: Database
  store: Store
  /** Művelet futtatása, majd az adatok újratöltése; a hiba a fejlécben jelenik meg. */
  run: (action: () => Promise<unknown>) => Promise<boolean>
  go: (hash: string) => void
}
export const AdminContext = createContext<Admin | null>(null)
export const useAdmin = () => useContext(AdminContext)!

export const when = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleString('hu-HU', { dateStyle: 'short', timeStyle: 'short' }) : '–'
export const day = (iso: string | null | undefined) => (iso ? new Date(iso).toLocaleDateString('hu-HU') : '–')

export function Field({ label, children, wide }: { label: string; children: ReactNode; wide?: boolean }) {
  return <label className={wide ? 'a-field a-wide' : 'a-field'}><span>{label}</span>{children}</label>
}

export function Select({ value, options, onChange, label }: { value: string; options: string[]; onChange: (v: string) => void; label: string }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  )
}

export function Panel({ title, actions, children }: { title: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <section className="a-panel">
      <header><h2>{title}</h2>{actions}</header>
      {children}
    </section>
  )
}

export function Table({ head, rows, empty }: { head: string[]; rows: { key: string | number; cells: ReactNode[]; onClick?: () => void }[]; empty: string }) {
  if (!rows.length) return <p className="a-empty">{empty}</p>
  return (
    <div className="a-scroll">
      <table>
        <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.key} className={r.onClick ? 'is-link' : undefined} onClick={r.onClick} tabIndex={r.onClick ? 0 : undefined}
              onKeyDown={(e) => e.key === 'Enter' && r.onClick?.()}>
              {r.cells.map((c, i) => <td key={i}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
