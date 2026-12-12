export type Currency = 'HUF' | 'EUR'

export type Contact = {
  id: string; created_at: string; name: string; email: string | null; phone: string | null; company: string | null
  tax_number: string | null; address: string | null; city: string | null; country: string | null
  status: string; source: string | null; notes: string | null
}
export type QuoteRequest = {
  id: string; created_at: string; contact_id: string; name: string; email: string; phone: string; company: string | null
  tax_number: string | null; city: string | null; services: string[]; message: string; deadline: string | null
  budget: string | null; status: string; privacy_accepted_at: string; privacy_version: string; marketing_consent: boolean
}
export type Project = {
  id: string; created_at: string; contact_id: string | null; title: string; status: string; value: number | null
  currency: Currency; start_date: string | null; due_date: string | null; done_date: string | null; notes: string | null
  website_url: string | null; order_details: string | null
}
export type Activity = { id: string; created_at: string; contact_id: string; kind: string; body: string }
export type Invoice = { id: string; created_at: string; contact_id: string; project_id: string | null; invoice_number: string; title: string; amount: number; currency: Currency; issued_at: string | null; due_at: string | null; paid_amount: number; paid_at: string | null; status: string; invoice_url: string | null; notes: string | null }
export type PriceItem = {
  id: string; sort: number; section: string; name: string; unit: string
  price_huf: number | null; price_eur: number | null; is_from: boolean; active: boolean
}
export type QuoteLine = {
  key: string; kind: 'labor' | 'material' | 'other'; name: string; unit: string; qty: number; price: number
  /** a másik pénznemben korábban beállított ár, hogy váltáskor ne vesszen el */
  saved?: Partial<Record<Currency, number>>
}
export type QuoteData = {
  lines: QuoteLine[]; discount?: number; surcharge: string; km: number; travelHours: number; taxNote: string; notes: string
  client: { name: string; company: string; address: string; taxNumber: string; email: string }
}
export type Quote = {
  id: string; created_at: string; number: string; contact_id: string | null; title: string; currency: Currency
  status: string; valid_until: string | null; data: QuoteData; total: number
}
export type RentalWork = { key: string; date: string; kind: 'karbantartás' | 'fejlesztés'; minutes: number; text: string }
export type Rental = {
  id: string; created_at: string; contact_id: string; domain: string | null; status: string; start_date: string | null; end_date: string | null
  setup_fee: number; setup_paid: boolean; monthly_fee: number; hourly_fee: number
  /** az utolsó kifizetett hónap első napja */
  paid_until: string | null; notes: string | null; work: RentalWork[]
}
export type Visitor = {
  id: string; created_at: string; last_seen: string; contact_id: string | null; consent_version: string
  referrer: string | null; campaign: string | null; device: string | null; browser: string | null; country: string | null
}
export type TrackEvent = { id: number; created_at: string; visitor_id: string; kind: string; path: string; label: string | null }

export type Tables = {
  contacts: Contact; quote_requests: QuoteRequest; projects: Project; activities: Activity
  price_items: PriceItem; quotes: Quote; visitors: Visitor; events: TrackEvent; rentals: Rental; invoices: Invoice
}
export type Database = { [K in keyof Tables]: Tables[K][] } & {
  /** táblák, amelyeket még nem hoztak létre az adatbázisban */
  missing?: (keyof Tables)[]
}

export const REQUEST_STATUSES = ['új', 'feldolgozás alatt', 'ajánlat elküldve', 'lezárt']
export const CONTACT_STATUSES = ['érdeklődő', 'ügyfél', 'partner', 'inaktív']
export const PROJECT_STATUSES = ['érdeklődés', 'ajánlat', 'elfogadva', 'folyamatban', 'kész', 'elveszett']
export const QUOTE_STATUSES = ['vázlat', 'elküldve', 'elfogadva', 'elutasítva']
export const RENTAL_STATUSES = ['előkészítés', 'aktív', 'szünetel', 'lemondva']
export const ACTIVITY_KINDS = ['jegyzet', 'telefon', 'e-mail', 'találkozó', 'teendő']
// az ajánlatkérő űrlap választható témái
export const SERVICE_OPTIONS = ['Bérelhető weboldal', 'Weboldal / landing', 'Webalkalmazás', 'Integráció', 'Automatizálás', 'Hálózat, kábelezés', 'Wi-Fi', 'Kamerarendszer', 'Villanyszerelés, világítás', 'Hibakeresés', 'Üzemeltetés', 'Még nem tudom']
