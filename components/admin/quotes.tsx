'use client'

import { useEffect, useRef, useState } from 'react'
import { calculate, changeCurrency, DEFAULT_TAX_NOTE, money, nextQuoteNumber, priceOf, RATES, SURCHARGES } from '@/lib/crm/quote'
import { uuid } from '@/lib/uuid'
import { huf, RENTAL } from '@/lib/rental'
import { QUOTE_STATUSES, type Currency, type Quote, type QuoteData, type QuoteLine } from '@/lib/crm/types'
import { QuoteSend } from './quote-send'
import { QuoteSheet } from './quote-sheet'
import { day, Field, forgetUnsaved, localInput, NumberInput, Panel, Table, useAdmin, useUnsaved } from './ui'

export function Quotes() {
  const { db, go } = useAdmin()
  return (
    <Panel title="Árajánlatok" actions={<button type="button" className="a-primary" onClick={() => go('#ajanlat/uj')}>+ Új árajánlat</button>}>
      <Table empty="Még nincs árajánlat." head={['Szám', 'Dátum', 'Ügyfél', 'Tárgy', 'Összeg', 'Állapot']}
        rows={db.quotes.map((q) => ({ key: q.id, onClick: () => go(`#ajanlat/${q.id}`), cells: [q.number, day(q.created_at), q.data.client.company || q.data.client.name, q.title, money(Number(q.total), q.currency), q.status] }))} />
    </Panel>
  )
}

const num = (value: number) => value.toLocaleString('hu-HU')
function printAs(name: string) {
  const title = document.title
  document.title = name
  window.addEventListener('afterprint', () => (document.title = title), { once: true })
  window.print()
}
const emptyClient = { name: '', company: '', address: '', taxNumber: '', email: '' }
const KINDS: [QuoteLine['kind'], string][] = [['labor', 'munka'], ['material', 'anyag'], ['other', 'egyéb']]

export function QuoteEditor({ id, contactId }: { id?: string; contactId?: string }) {
  const { db, store, run, go } = useAdmin()
  const existing = db.quotes.find((q) => q.id === id)
  const clientOf = (cid?: string | null) => {
    const c = db.contacts.find((x) => x.id === cid)
    return c ? { name: c.name, company: c.company ?? '', address: [c.city, c.address].filter(Boolean).join(', '), taxNumber: c.tax_number ?? '', email: c.email ?? '' } : emptyClient
  }
  const originalDate = localInput(existing?.created_at ?? new Date().toISOString()).slice(0, 10)

  const [head, setHead] = useState(() => ({
    contact_id: existing?.contact_id ?? contactId ?? '',
    title: existing?.title ?? '',
    currency: (existing?.currency ?? 'HUF') as Currency,
    status: existing?.status ?? 'vázlat',
    valid_until: existing?.valid_until ?? new Date(Date.now() + 30 * 86_400_000).toISOString().slice(0, 10),
    date: originalDate,
  }))
  const [data, setData] = useState<QuoteData>(() => existing?.data ?? {
    lines: [], discount: 0, surcharge: 'normal', km: 0, travelHours: 0, taxNote: DEFAULT_TAX_NOTE.HUF, notes: '', client: clientOf(contactId),
  })
  const [query, setQuery] = useState('')
  const [dirty, setDirty] = useState(false)
  useUnsaved(dirty)
  const [sending, setSending] = useState(false)

  const { currency } = head
  const result = calculate(data, currency)
  const change = (patch: Partial<QuoteData>) => { setData((d) => ({ ...d, ...patch })); setDirty(true) }
  const changeHead = (patch: Partial<typeof head>) => { setHead((h) => ({ ...h, ...patch })); setDirty(true) }
  const setLine = (key: string, patch: Partial<QuoteLine>) => change({ lines: data.lines.map((l) => (l.key === key ? { ...l, ...patch } : l)) })
  const addLine = (line: Omit<QuoteLine, 'key'>) => change({ lines: [...data.lines, { ...line, key: uuid() }] })
  const moveLine = (index: number, step: number) => {
    const lines = [...data.lines]
    const [line] = lines.splice(index, 1)
    lines.splice(index + step, 0, line)
    change({ lines })
  }

  // a bérlés két díja tételként, a feltételek a megjegyzésbe
  const addRental = () => {
    const terms = `A havidíj havi 1 óra karbantartást tartalmaz. Fejlesztés és átalakítás: ${huf(RENTAL.hourly)} minden megkezdett órára. Hűségidő: legalább ${RENTAL.minMonths} hónap. A weboldal és a domain az ajánlatadó tulajdona, a megrendelő a használatukat bérli.`
    const line = (name: string, unit: string, price: number) => ({ key: uuid(), kind: 'other' as const, name, unit, qty: 1, price })
    change({
      lines: [...data.lines,
        line(`${RENTAL.service}: belépő díj (domain regisztrációval)`, 'egyszer', RENTAL.setup),
        line(`${RENTAL.service}: havidíj (első hónap)`, 'hónap', RENTAL.monthly)],
      notes: data.notes.includes(terms) ? data.notes : [data.notes, terms].filter(Boolean).join('\n'),
    })
    if (!head.title) changeHead({ title: RENTAL.service })
  }

  const switchCurrency = (next: Currency) => {
    const lines = changeCurrency(data.lines, currency, next, db.price_items)
    change({ lines, taxNote: data.taxNote === DEFAULT_TAX_NOTE[currency] ? DEFAULT_TAX_NOTE[next] : data.taxNote })
    changeHead({ currency: next })
  }

  const matches = query.length > 1 ? db.price_items.filter((i) => i.active && `${i.name} ${i.section}`.toLowerCase().includes(query.toLowerCase())).slice(0, 12) : []
  const unpriced = data.lines.filter((l) => !l.price).length

  const save = async () => {
    const { date, ...columns } = head
    const row: Partial<Quote> = {
      ...columns, contact_id: head.contact_id || null, valid_until: head.valid_until || null,
      title: head.title || 'Árajánlat', data, total: result.total,
    }
    // a keltezés csak akkor változik, ha átírtad
    if (date && date !== originalDate) row.created_at = new Date(`${date}T12:00:00`).toISOString()
    let newId = ''
    const ok = await run(async () => {
      if (existing) await store.update('quotes', existing.id, row)
      else newId = (await store.insert('quotes', { ...row, number: nextQuoteNumber(db.quotes.map((q) => q.number)) })).id
    })
    if (!ok) return false
    setDirty(false)
    forgetUnsaved()
    if (newId) go(`#ajanlat/${newId}`)
    return true
  }

  // Ctrl+S ment
  const saveRef = useRef(save)
  saveRef.current = save
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault()
        saveRef.current()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // a nyomtatott ajánlat mindig megegyezik a mentettel
  const print = async () => {
    if (dirty && !(await save())) return
    window.setTimeout(() => printAs([existing?.number, data.client.company || data.client.name].filter(Boolean).join(' - ')), 100)
  }

  // a levélben mindig a mentett ajánlat megy el
  const openSend = async () => {
    if (dirty && !(await save())) return
    setSending(true)
    window.scrollTo(0, 0)
  }

  if (id && !existing) return <p className="a-empty">Ez az ajánlat nem található.</p>

  return (
    <div className="a-quote">
      <div className="a-noprint">
        <div className="a-bar">
          <p><strong>{existing ? existing.number : 'Új árajánlat'}</strong><span>{money(result.total, currency)}</span>{dirty ? <em>nincs mentve</em> : existing && <small>mentve ✓</small>}</p>
          <div className="a-actions">
            <button type="button" className="a-primary" onClick={save} disabled={!!existing && !dirty}>Mentés</button>
            <button type="button" onClick={print} disabled={!existing}>Nyomtatás / PDF</button>
            <button type="button" onClick={openSend} disabled={!existing || sending}>Küldés e-mailben</button>
            {existing && <button type="button" className="a-danger" onClick={async () => {
              if (!window.confirm(`Törlöd: ${existing.number}?`)) return
              forgetUnsaved()
              if (await run(() => store.remove('quotes', existing.id))) go('#ajanlatok')
            }}>Törlés</button>}
          </div>
        </div>

        {sending && existing && !dirty && (
          // elküldés után a szerver „elküldve” állapotba teszi a vázlatot, ezt itt is átvesszük
          <QuoteSend quote={existing} close={() => setSending(false)}
            sent={() => setHead((h) => (h.status === 'vázlat' ? { ...h, status: 'elküldve' } : h))} />
        )}

        <Panel title="Adatok" actions={head.contact_id ? <button type="button" onClick={() => {
          if (window.confirm('A megrendelő mezőit felülírja az ügyfél adatlapjának mostani tartalma. Folytatod?')) change({ client: clientOf(head.contact_id) })
        }}>Adatok frissítése az adatlapról</button> : undefined}>
          <div className="a-form">
            <Field label="Tárgy" wide><input value={head.title} onChange={(e) => changeHead({ title: e.target.value })} placeholder="pl. Wi-Fi rendszer kiépítése" /></Field>
            <Field label="Ügyfél">
              <select value={head.contact_id} onChange={(e) => {
                changeHead({ contact_id: e.target.value })
                // "kézzel megadva" választásakor a már beírt adatok megmaradnak
                if (e.target.value) change({ client: clientOf(e.target.value) })
              }}>
                <option value="">– kézzel megadva –</option>
                {db.contacts.map((c) => <option key={c.id} value={c.id}>{c.name}{c.company ? ` (${c.company})` : ''}</option>)}
              </select>
            </Field>
            <Field label="Piac / pénznem"><select value={currency} onChange={(e) => switchCurrency(e.target.value as Currency)}><option value="HUF">Magyarország (HUF)</option><option value="EUR">Ausztria (EUR)</option></select></Field>
            <Field label="Állapot"><select value={head.status} onChange={(e) => changeHead({ status: e.target.value })}>{QUOTE_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></Field>
            <Field label="Kelt"><input type="date" value={head.date} onChange={(e) => changeHead({ date: e.target.value })} /></Field>
            <Field label="Érvényes"><input type="date" value={head.valid_until} onChange={(e) => changeHead({ valid_until: e.target.value })} /></Field>
            {(['name', 'company', 'address', 'taxNumber', 'email'] as const).map((key) => (
              <Field key={key} label={{ name: 'Megrendelő neve', company: 'Cég', address: 'Cím', taxNumber: 'Adószám / UID', email: 'E-mail' }[key]}>
                <input value={data.client[key]} onChange={(e) => change({ client: { ...data.client, [key]: e.target.value } })} />
              </Field>
            ))}
          </div>
        </Panel>

        <Panel title="Tételek">
          <div className="a-search">
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Keress az árlistában: pl. Cat6, switch, óra…" aria-label="Keresés az árlistában" />
            {matches.length > 0 && (
              <ul>
                {matches.map((i) => {
                  const price = priceOf(i, currency)
                  return (
                    <li key={i.id}>
                      <button type="button" onClick={() => { addLine({ kind: 'labor', name: i.name, unit: i.unit, qty: 1, price: Number(price ?? 0) }); setQuery('') }}>
                        <span>{i.name}<small>{i.section}</small></span>
                        <b>{price === null ? 'egyedi' : `${money(Number(price), currency)}${i.is_from ? '-tól' : ''} / ${i.unit}`}</b>
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
          <div className="a-actions">
            <button type="button" onClick={() => addLine({ kind: 'labor', name: '', unit: 'óra', qty: 1, price: 0 })}>+ Egyedi munkadíj</button>
            <button type="button" onClick={() => addLine({ kind: 'material', name: '', unit: 'db', qty: 1, price: 0 })}>+ Anyag, eszköz</button>
            <button type="button" onClick={() => addLine({ kind: 'other', name: 'Parkolás, útdíj', unit: 'tétel', qty: 1, price: 0 })}>+ Egyéb költség</button>
            {currency === 'HUF' && <button type="button" onClick={addRental}>+ Weboldalbérlés</button>}
          </div>
          {data.lines.length > 0 && (
            <div className="a-scroll">
              <table className="a-lines">
                <thead><tr><th>Típus</th><th>Megnevezés</th><th>Menny.</th><th>Egység</th><th>Egységár</th><th>Összeg</th><th>Sorrend, törlés</th></tr></thead>
                <tbody>
                  {result.lines.map((l, index) => (
                    <tr key={l.key}>
                      <td>
                        <select className="a-kind" aria-label="Típus" value={l.kind} onChange={(e) => setLine(l.key, { kind: e.target.value as QuoteLine['kind'] })}>
                          {KINDS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                        </select>
                      </td>
                      <td><input className="a-name" aria-label="Megnevezés" value={l.name} onChange={(e) => setLine(l.key, { name: e.target.value })} /></td>
                      <td><NumberInput className="a-num" label="Mennyiség" value={l.qty} onChange={(qty) => setLine(l.key, { qty })} />{l.billed !== l.qty && <small>számlázva: {num(l.billed)}</small>}</td>
                      <td><input className="a-unit" aria-label="Egység" value={l.unit} onChange={(e) => setLine(l.key, { unit: e.target.value })} /></td>
                      <td><NumberInput className="a-num" label="Egységár" value={l.price} onChange={(price) => setLine(l.key, { price })} /></td>
                      <td>{money(l.amount, currency)}</td>
                      <td>
                        <div className="a-rowtools">
                          <button type="button" aria-label="Feljebb" disabled={index === 0} onClick={() => moveLine(index, -1)}>↑</button>
                          <button type="button" aria-label="Lejjebb" disabled={index === result.lines.length - 1} onClick={() => moveLine(index, 1)}>↓</button>
                          <button type="button" className="a-danger" aria-label="Tétel törlése" onClick={() => change({ lines: data.lines.filter((x) => x.key !== l.key) })}>×</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {unpriced > 0 && <p className="a-late">{unpriced} tételnek 0 az egységára: az ajánlaton „díjmentes” jelenik meg.</p>}
          <div className="a-form">
            <Field label="Időszaki felár (a legmagasabb alkalmazandó)">
              <select value={data.surcharge} onChange={(e) => change({ surcharge: e.target.value })}>
                {SURCHARGES.map((s) => <option key={s.id} value={s.id}>{s.label} (+{s.percent}%)</option>)}
              </select>
            </Field>
            <Field label={`Kiszállás, oda-vissza km (${money(RATES[currency].km, currency)}/km)`}><NumberInput value={data.km} onChange={(km) => change({ km })} /></Field>
            <Field label={`Utazási idő, óra (${money(RATES[currency].travelHour, currency)}/óra)`}><NumberInput value={data.travelHours} onChange={(travelHours) => change({ travelHours })} /></Field>
            <Field label="Kedvezmény a teljes összegre (%)"><NumberInput max={100} value={data.discount ?? 0} onChange={(discount) => change({ discount })} /></Field>
            <Field label="Adózási megjegyzés" wide>
              <input value={data.taxNote} onChange={(e) => change({ taxNote: e.target.value })} placeholder="Határon átnyúló ügyletnél egyeztesd a könyvelővel" />
            </Field>
            <Field label="Megjegyzés, feltételek (előleg, mérföldkövek)" wide><textarea rows={3} value={data.notes} onChange={(e) => change({ notes: e.target.value })} /></Field>
          </div>
          {!data.taxNote && <p className="a-late">Hiányzik az adózási megjegyzés.</p>}
          <p className="a-total">Végösszeg: <strong>{money(result.total, currency)}</strong></p>
        </Panel>
      </div>

      {/* nyomtatható ajánlat */}
      <QuoteSheet number={existing?.number ?? 'mentés előtt'} date={head.date || originalDate}
        validUntil={head.valid_until} title={head.title} currency={currency} data={data} />
    </div>
  )
}
