'use client'

import { useState, type FormEvent } from 'react'
import { day } from '@/lib/crm/format'
import { uuid } from '@/lib/uuid'
import { RENTAL_STATUSES, type Rental, type RentalWork } from '@/lib/crm/types'
import { huf, nextUnpaidMonth, RENTAL, rentalDue, rentalLoyalty, rentalWork } from '@/lib/rental'
import { Field, Panel, Select, useAdmin, useUnsaved } from './ui'

/** helyi idő szerinti mai nap: "2026-12-01" */
export const today = () => new Date().toLocaleDateString('sv-SE')
const monthName = (date: string) => new Date(`${date.slice(0, 7)}-01T12:00:00`).toLocaleDateString('hu-HU', { year: 'numeric', month: 'long' })

function RentalForm({ rental, contactId, close }: { rental?: Rental; contactId?: string; close: () => void }) {
  const { db, store, run } = useAdmin()
  const [dirty, setDirty] = useState(false)
  useUnsaved(dirty)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const f = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>
    const row: Partial<Rental> = {
      contact_id: f.contact_id, domain: f.domain.trim() || null, status: f.status,
      start_date: f.start_date || null, end_date: f.end_date || null,
      paid_until: f.paid_until ? `${f.paid_until}-01` : null,
      setup_fee: Number(f.setup_fee), monthly_fee: Number(f.monthly_fee), hourly_fee: Number(f.hourly_fee),
      setup_paid: f.setup_paid === 'on', notes: f.notes.trim() || null,
    }
    // aktív bérlés kezdőnap nélkül nem számlázható: a mai nappal indul
    if (row.status === 'aktív' && !row.start_date) row.start_date = today()
    const ok = await run(() => (rental ? store.update('rentals', rental.id, row) : store.insert('rentals', { ...row, work: [] })))
    if (ok) close()
  }

  return (
    <form className="a-form" onSubmit={submit} onChange={() => setDirty(true)}>
      <Field label="Ügyfél">
        <select name="contact_id" required defaultValue={rental?.contact_id ?? contactId ?? ''}>
          <option value="" disabled>– válassz –</option>
          {db.contacts.map((c) => <option key={c.id} value={c.id}>{c.name}{c.company ? ` (${c.company})` : ''}</option>)}
        </select>
      </Field>
      <Field label="Domain"><input name="domain" defaultValue={rental?.domain ?? ''} placeholder="pelda.hu" /></Field>
      <Field label="Állapot"><select name="status" defaultValue={rental?.status ?? 'előkészítés'}>{RENTAL_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></Field>
      <Field label="Indulás"><input type="date" name="start_date" defaultValue={rental?.start_date ?? ''} /></Field>
      <Field label="Lemondás, utolsó nap"><input type="date" name="end_date" defaultValue={rental?.end_date ?? ''} /></Field>
      <Field label="Fizetve eddig (hónap)"><input type="month" name="paid_until" defaultValue={rental?.paid_until?.slice(0, 7) ?? ''} /></Field>
      <Field label="Belépő díj (Ft)"><input type="number" name="setup_fee" min="0" required defaultValue={rental?.setup_fee ?? RENTAL.setup} /></Field>
      <Field label="Havidíj (Ft)"><input type="number" name="monthly_fee" min="0" required defaultValue={rental?.monthly_fee ?? RENTAL.monthly} /></Field>
      <Field label="Óradíj fejlesztésre (Ft)"><input type="number" name="hourly_fee" min="0" required defaultValue={rental?.hourly_fee ?? RENTAL.hourly} /></Field>
      <label className="a-checks"><span><input type="checkbox" name="setup_paid" defaultChecked={rental?.setup_paid} /> A belépő díj ki van fizetve</span></label>
      <Field label="Megjegyzés" wide><textarea name="notes" rows={3} defaultValue={rental?.notes ?? ''} /></Field>
      <div className="a-actions a-wide">
        <button type="submit" className="a-primary">Mentés</button>
        <button type="button" onClick={close}>Mégse</button>
      </div>
    </form>
  )
}

function Work({ rental }: { rental: Rental }) {
  const { store, run } = useAdmin()
  const [month, setMonth] = useState(today().slice(0, 7))
  const usage = rentalWork(rental, month)
  const entries = rental.work.filter((w) => w.date.startsWith(month)).sort((a, b) => b.date.localeCompare(a.date))
  const save = (work: RentalWork[]) => run(() => store.update('rentals', rental.id, { work }))

  const add = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>
    const entry: RentalWork = { key: uuid(), date: f.date, kind: f.kind as RentalWork['kind'], minutes: Number(f.minutes), text: f.text.trim() }
    if (await save([...rental.work, entry])) {
      form.reset()
      setMonth(entry.date.slice(0, 7))
    }
  }

  return (
    <div className="a-work">
      <p className="a-contactline">
        <input type="month" aria-label="Hónap" value={month} onChange={(e) => setMonth(e.target.value || today().slice(0, 7))} />
        <span className={usage.over ? 'a-late' : undefined}>Karbantartás: {usage.maintenance} / {RENTAL.includedMinutes} perc{usage.over ? ` (${usage.over} perccel túl)` : ''}</span>
        <span>Fejlesztés: {usage.development} perc → {usage.hours} óra = {huf(usage.amount)}</span>
      </p>
      <form className="a-inline" onSubmit={add}>
        <input type="date" name="date" required defaultValue={today()} aria-label="Nap" />
        <select name="kind" aria-label="Típus"><option>karbantartás</option><option>fejlesztés</option></select>
        <input type="number" name="minutes" min="1" required placeholder="perc" aria-label="Időtartam percben" />
        <input name="text" required placeholder="Mit csináltál?" aria-label="Leírás" />
        <button type="submit" className="a-primary">Rögzítés</button>
      </form>
      {entries.length > 0 && (
        <ul>
          {entries.map((w) => (
            <li key={w.key}>
              <span>{day(w.date)}</span><span>{w.kind}</span><span>{w.minutes} perc</span><span className="a-pre">{w.text}</span>
              <button type="button" className="a-danger" aria-label="Bejegyzés törlése" onClick={() => {
                if (window.confirm('Törlöd ezt a munkabejegyzést?')) save(rental.work.filter((x) => x.key !== w.key))
              }}>×</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function Rentals({ contactId }: { contactId?: string }) {
  const { db, store, run, go } = useAdmin()
  const [editing, setEditing] = useState<string | null>(null)
  const now = today()
  const list = db.rentals.filter((r) => !contactId || r.contact_id === contactId)
  const active = list.filter((r) => r.status === 'aktív')
  const owed = list.reduce((sum, r) => sum + rentalDue(r, now).amount, 0)

  if (db.missing?.includes('rentals')) {
    return (
      <Panel title="Bérlések">
        <p className="a-late">A bérlések táblája még nincs létrehozva az adatbázisban.</p>
        <p>Supabase → SQL Editor: másold be a <code>supabase/rentals.sql</code> fájl tartalmát, nyomj a Run gombra, majd itt a Frissítés gombra.</p>
      </Panel>
    )
  }

  return (
    <Panel title="Bérlések" actions={<button type="button" className="a-primary" disabled={editing !== null} onClick={() => setEditing('new')}>+ Új bérlés</button>}>
      {!contactId && list.length > 0 && (
        <p className="a-contactline">
          <span>Aktív: {active.length}</span>
          <span>Havi bevétel: {huf(active.reduce((sum, r) => sum + Number(r.monthly_fee), 0))}</span>
          <span className={owed ? 'a-late' : undefined}>Esedékes: {huf(owed)}</span>
        </p>
      )}
      {editing === 'new' && <RentalForm contactId={contactId} close={() => setEditing(null)} />}
      {!list.length && editing !== 'new' && <p className="a-empty">Még nincs bérlés.</p>}
      {list.map((r) => {
        const contact = db.contacts.find((c) => c.id === r.contact_id)
        const due = rentalDue(r, now)
        const next = nextUnpaidMonth(r, now)
        const loyalty = rentalLoyalty(r)
        return (
          <article key={r.id} className="a-request">
            <header>
              <strong>{r.domain || 'domain még nincs'}{!contactId && contact ? ` · ${contact.company || contact.name}` : ''}</strong>
              <span>{r.start_date ? `indult: ${day(r.start_date)}` : 'még nem indult'}</span>
              <Select label="Állapot" value={r.status} options={RENTAL_STATUSES}
                onChange={(status) => run(() => store.update('rentals', r.id, { status, ...(status === 'aktív' && !r.start_date ? { start_date: now } : {}) }))} />
            </header>
            {editing === r.id ? <RentalForm rental={r} close={() => setEditing(null)} /> : (
              <>
                <p className="a-contactline">
                  <span>Havidíj: {huf(Number(r.monthly_fee))}</span>
                  <span>Belépő: {huf(Number(r.setup_fee))} {r.setup_paid ? '✓' : '(nincs fizetve)'}</span>
                  <span>Fizetve eddig: {r.paid_until ? monthName(r.paid_until) : '–'}</span>
                  {loyalty && <span>Hűségidő vége: {day(loyalty.end)}</span>}
                  {loyalty && loyalty.months > 0 && <span className="a-late">Hűségidőből hátravan: {loyalty.months} hónap = {huf(loyalty.amount)}</span>}
                  {due.amount > 0 && <span className="a-late">Esedékes: {huf(due.amount)}{due.months ? ` (${due.months} hónap)` : ''}</span>}
                </p>
                {r.notes && <p className="a-message">{r.notes}</p>}
                <Work rental={r} />
              </>
            )}
            <div className="a-actions">
              <button type="button" disabled={editing !== null} onClick={() => setEditing(r.id)}>Szerkesztés</button>
              {r.status === 'aktív' && (
                <button type="button" onClick={() => {
                  if (window.confirm(`Rögzíted, hogy a(z) ${monthName(next)} havidíj beérkezett?`)) run(() => store.update('rentals', r.id, { paid_until: next }))
                }}>{monthName(next)} fizetve</button>
              )}
              {!r.setup_paid && (
                <button type="button" onClick={() => {
                  if (window.confirm('Rögzíted, hogy a belépő díj beérkezett?')) run(() => store.update('rentals', r.id, { setup_paid: true }))
                }}>Belépő fizetve</button>
              )}
              {!contactId && <button type="button" onClick={() => go(`#ugyfel/${r.contact_id}`)}>Ügyfél adatlapja</button>}
              <button type="button" className="a-danger" onClick={() => {
                if (window.confirm('Törlöd ezt a bérlést a rögzített munkákkal együtt?')) run(() => store.remove('rentals', r.id))
              }}>Törlés</button>
            </div>
          </article>
        )
      })}
    </Panel>
  )
}
