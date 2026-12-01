'use client'

import { createContext, useContext, useEffect, useState, type InputHTMLAttributes, type ReactNode } from 'react'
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

/** ISO időpont a dátummezők helyi idő szerinti értékévé: "2026-12-01T14:30". */
export const localInput = (iso: string) => {
  const date = new Date(iso)
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16)
}

// Nem mentett módosítások: elnavigálás és bezárás előtt rákérdezünk.
const unsaved = new Set<symbol>()
export const hasUnsaved = () => unsaved.size > 0
export const forgetUnsaved = () => unsaved.clear()
export const confirmDiscard = () => window.confirm('Nem mentett módosításaid vannak. Eldobod őket?')

export function useUnsaved(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return
    const token = Symbol()
    unsaved.add(token)
    return () => { unsaved.delete(token) }
  }, [dirty])
}

/** Számmező, amelybe tizedesvesszővel és tizedesponttal is lehet írni. */
const parseNumber = (text: string) => Number(text.replace(/\s/g, '').replace(',', '.'))
const showNumber = (value: number) => String(value).replace('.', ',')
const NUMBERISH = /^\d*[.,]?\d*$/

export function NumberInput({ value, onChange, max, label, className }: { value: number; onChange: (v: number) => void; max?: number; label?: string; className?: string }) {
  const [text, setText] = useState(() => showNumber(value))
  // kívülről érkező változásnál (pl. pénznemváltás) a mező is frissül
  useEffect(() => {
    setText((current) => (parseNumber(current) === value ? current : showNumber(value)))
  }, [value])
  return (
    <input type="text" inputMode="decimal" className={className} aria-label={label} value={text}
      onFocus={(e) => e.target.select()}
      onBlur={() => setText(showNumber(value))}
      onChange={(e) => {
        const next = e.target.value
        if (!NUMBERISH.test(next.replace(/\s/g, ''))) return
        setText(next)
        const parsed = parseNumber(next)
        if (Number.isFinite(parsed)) onChange(max === undefined ? parsed : Math.min(max, parsed))
      }} />
  )
}

type CommitProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'onBlur' | 'defaultValue' | 'value'> & {
  value: string
  /** false: a mentés nem sikerült, a mező visszaáll. */
  onCommit: (next: string) => Promise<boolean>
}

/** Helyben szerkeszthető mező: kilépéskor vagy Enterre ment, Esc visszaállít. */
export function CommitInput({ value, onCommit, required, ...rest }: CommitProps) {
  return (
    <input {...rest} key={value} defaultValue={value} required={required}
      onKeyDown={(e) => {
        if (e.key === 'Escape') e.currentTarget.value = value
        if (e.key === 'Enter' || e.key === 'Escape') e.currentTarget.blur()
      }}
      onBlur={async (e) => {
        const input = e.currentTarget
        const next = input.value.trim()
        if (next === value) return
        if ((required && !next) || !(await onCommit(next))) input.value = value
      }} />
  )
}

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
        <thead><tr>{head.map((h, i) => <th key={`${i}-${h}`}>{h}</th>)}</tr></thead>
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
