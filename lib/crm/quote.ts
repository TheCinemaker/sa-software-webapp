// Az árajánlat számítási szabályai a 2026/2027-es díjkatalógus szerint.
import type { Currency, PriceItem, QuoteData, QuoteLine } from './types'

export const RATES: Record<Currency, { km: number; travelHour: number }> = {
  HUF: { km: 200, travelHour: 10000 },
  EUR: { km: 0.5, travelHour: 40 },
}

// A felárak nem halmozódnak: egy ajánlatban a legmagasabb alkalmazandót kell kiválasztani.
export const SURCHARGES: { id: string; label: string; percent: number }[] = [
  { id: 'normal', label: 'Normál munkanap, 08:00–18:00', percent: 0 },
  { id: 'evening', label: 'Hétköznap 18:00 után', percent: 50 },
  { id: 'saturday', label: 'Szombat', percent: 50 },
  { id: 'sunday', label: 'Vasárnap', percent: 75 },
  { id: 'holiday', label: 'Munkaszüneti nap', percent: 100 },
  { id: 'urgent', label: 'Sürgősségi, 24 órán belüli kezdés', percent: 50 },
]

export const DEFAULT_TAX_NOTE: Record<Currency, string> = {
  HUF: 'Alanyi adómentes: az árak ÁFÁ-t nem tartalmaznak, ÁFA nem kerül felszámításra.',
  EUR: '',
}

export const money = (value: number, currency: Currency) =>
  new Intl.NumberFormat('hu-HU', { style: 'currency', currency, maximumFractionDigits: currency === 'HUF' ? 0 : 2 }).format(value)

const round = (value: number, currency: Currency) => (currency === 'HUF' ? Math.round(value) : Math.round(value * 100) / 100)

export const priceOf = (item: PriceItem, currency: Currency) => (currency === 'HUF' ? item.price_huf : item.price_eur)

/**
 * Pénznemváltás: a tétel megjegyzi az eddigi árát. Az új pénznemben a korábban
 * beállított ár jön vissza, ennek hiányában az árlista ára, különben 0.
 */
export function changeCurrency(lines: QuoteLine[], from: Currency, to: Currency, items: PriceItem[]): QuoteLine[] {
  if (from === to) return lines
  return lines.map((line) => {
    const item = items.find((i) => i.name === line.name && i.unit === line.unit)
    const listed = item ? priceOf(item, to) : null
    return { ...line, saved: { ...line.saved, [from]: line.price }, price: line.saved?.[to] ?? Number(listed ?? 0) }
  })
}

/** Óradíjas tétel: megkezdett 30 perces egységek. */
export const billedQty = (line: Pick<QuoteLine, 'unit' | 'qty'>) =>
  line.unit === 'óra' ? Math.ceil(line.qty * 2 - 1e-9) / 2 : line.qty

export function calculate(data: QuoteData, currency: Currency) {
  const lines = data.lines.map((line) => ({ ...line, billed: billedQty(line) }))

  // Ha az összes óradíjas munka 1 óránál kevesebb, a minimum 1 óra számlázandó.
  const hourly = lines.filter((l) => l.kind === 'labor' && l.unit === 'óra' && l.billed > 0)
  const hours = hourly.reduce((sum, l) => sum + l.billed, 0)
  if (hourly.length && hours < 1) hourly[0].billed += 1 - hours

  const priced = lines.map((l) => ({ ...l, amount: round(l.billed * l.price, currency) }))
  const sum = (kind: QuoteLine['kind']) => round(priced.filter((l) => l.kind === kind).reduce((s, l) => s + l.amount, 0), currency)

  const labor = sum('labor')
  const material = sum('material')
  const other = sum('other')
  const percent = SURCHARGES.find((s) => s.id === data.surcharge)?.percent ?? 0
  const surcharge = round((labor * percent) / 100, currency)
  const travelKm = round(Math.max(0, data.km) * RATES[currency].km, currency)
  const travelTime = round(Math.max(0, data.travelHours) * RATES[currency].travelHour, currency)
  const subtotal = round(labor + surcharge + material + other + travelKm + travelTime, currency)
  // a kedvezmény a teljes részösszegre vonatkozik, 0 és 100% között
  const discount = Math.min(100, Math.max(0, data.discount ?? 0))
  const discountAmount = round((subtotal * discount) / 100, currency)
  const total = round(subtotal - discountAmount, currency)

  return { lines: priced, labor, material, other, percent, surcharge, travelKm, travelTime, subtotal, discount, discountAmount, total }
}

export function nextQuoteNumber(existing: string[], year = new Date().getFullYear()) {
  const prefix = `SA-${year}-`
  const max = existing.reduce((m, n) => (n.startsWith(prefix) ? Math.max(m, Number(n.slice(prefix.length)) || 0) : m), 0)
  return `${prefix}${String(max + 1).padStart(3, '0')}`
}
