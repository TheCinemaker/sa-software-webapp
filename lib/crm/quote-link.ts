// CSAK szerveroldalon: az ügyfélnek küldött, titkos ajánlatlink aláírása.
import { createHmac, timingSafeEqual } from 'node:crypto'
import type { Quote } from './types'

export const quoteSecret = () => process.env.QUOTE_LINK_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY

// kulcssorrendtől független szöveges alak
const stable = (value: unknown): string =>
  Array.isArray(value) ? `[${value.map(stable).join(',')}]`
  : value && typeof value === 'object'
    ? `{${Object.entries(value).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => `${JSON.stringify(k)}:${stable(v)}`).join(',')}}`
    : JSON.stringify(value) ?? 'null'

/**
 * Az aláírás az ajánlat tartalmára is vonatkozik: ha elküldés után átírod, a régi link
 * érvényét veszti, így az ügyfél soha nem lát csendben megváltozott ajánlatot.
 * Az állapot (elküldve, elfogadva…) nem tartalom, az változhat.
 */
export function quoteToken(quote: Quote, secret: string) {
  const content = stable([
    quote.id, quote.number, quote.title, quote.currency, quote.valid_until,
    new Date(quote.created_at).getTime(), Number(quote.total), quote.data,
  ])
  return createHmac('sha256', secret).update(`quote-link\n${content}`).digest('base64url')
}

export function validToken(quote: Quote, token: string, secret: string) {
  const expected = Buffer.from(quoteToken(quote, secret))
  const given = Buffer.from(token)
  return given.length === expected.length && timingSafeEqual(given, expected)
}
