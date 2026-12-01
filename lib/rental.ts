// A bérelhető weboldal díjai és elszámolása. Itt módosítsd: az oldal, az űrlap, az ajánlat és az admin is ebből dolgozik.
import type { Rental } from './crm/types'

export const RENTAL = {
  /** az ajánlatkérő űrlap témája */
  service: 'Bérelhető weboldal',
  setup: 44_900,
  monthly: 25_000,
  hourly: 17_000,
  includedMinutes: 60,
  /** hűségidő hónapokban */
  minMonths: 12,
} as const

export const huf = (value: number) => `${value.toLocaleString('hu-HU')} Ft`

/** "2026-12-15" → hányadik hónap (összehasonlításhoz) */
const monthIndex = (date: string) => Number(date.slice(0, 4)) * 12 + Number(date.slice(5, 7)) - 1

export const monthFromIndex = (index: number) => `${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, '0')}-01`

/** A következő, még ki nem fizetett hónap első napja. */
export function nextUnpaidMonth(rental: Pick<Rental, 'start_date' | 'paid_until'>, today: string) {
  const start = monthIndex(rental.start_date ?? today)
  return monthFromIndex(rental.paid_until ? Math.max(start, monthIndex(rental.paid_until) + 1) : start)
}

/**
 * Esedékes, ki nem fizetett tételek. A havidíj előre jár, tehát a folyó hónap már esedékes.
 * Csak aktív bérlés, vagy a lemondott bérlés lezárásig hátralévő hónapjai számítanak.
 */
export function rentalDue(rental: Rental, today: string) {
  const billed = rental.status === 'aktív' || (rental.status === 'lemondva' && !!rental.end_date)
  if (!billed || !rental.start_date) return { months: 0, amount: 0 }
  const last = Math.min(monthIndex(today), rental.end_date ? monthIndex(rental.end_date) : Infinity)
  const months = rental.start_date > today ? 0 : Math.max(0, last - monthIndex(nextUnpaidMonth(rental, today)) + 1)
  return { months, amount: months * Number(rental.monthly_fee) + (rental.setup_paid ? 0 : Number(rental.setup_fee)) }
}

/** A hűségidő utolsó napja, és lemondásnál a belőle még hátralévő, le nem számlázott hónapok díja. */
export function rentalLoyalty(rental: Pick<Rental, 'status' | 'start_date' | 'end_date' | 'monthly_fee'>) {
  if (!rental.start_date) return null
  const start = new Date(`${rental.start_date}T00:00:00Z`)
  start.setUTCMonth(start.getUTCMonth() + RENTAL.minMonths)
  start.setUTCDate(start.getUTCDate() - 1)
  const lastMonth = monthIndex(rental.start_date) + RENTAL.minMonths - 1
  const months = rental.status === 'lemondva' && rental.end_date
    ? Math.max(0, lastMonth - Math.max(monthIndex(rental.end_date), monthIndex(rental.start_date) - 1))
    : 0
  return { end: start.toISOString().slice(0, 10), months, amount: months * Number(rental.monthly_fee) }
}

/** Egy hónap munkája: a karbantartás a havidíj része, a fejlesztés megkezdett óránként fizetendő. */
export function rentalWork(rental: Pick<Rental, 'work' | 'hourly_fee'>, month: string) {
  const minutes = (kind: string) =>
    rental.work.filter((w) => w.kind === kind && w.date.startsWith(month)).reduce((sum, w) => sum + w.minutes, 0)
  const maintenance = minutes('karbantartás')
  const development = minutes('fejlesztés')
  const hours = Math.ceil(development / 60)
  return { maintenance, over: Math.max(0, maintenance - RENTAL.includedMinutes), development, hours, amount: hours * Number(rental.hourly_fee) }
}
