import { company } from '@/lib/company'
import { notifyNewRequest } from '@/lib/crm/notify'
import { clean, isUuid, sameOrigin, serviceClient } from '@/lib/crm/server'
import { PRIVACY_VERSION } from '@/lib/privacy'
import { RENTAL } from '@/lib/rental'

const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status })

export async function POST(request: Request) {
  if (!sameOrigin(request)) return reply(403, 'Tiltott kérés.')

  let body: Record<string, unknown>
  try {
    const raw = await request.text()
    if (raw.length > 20_000) return reply(413, 'Túl hosszú üzenet.')
    body = JSON.parse(raw)
  } catch {
    return reply(400, 'Hibás kérés.')
  }

  // rejtett mező: ember nem tölti ki, a robot igen
  if (clean(body.website, 200)) return reply(200)

  const name = clean(body.name, 120)
  const email = clean(body.email, 160)?.toLowerCase()
  const phone = clean(body.phone, 40)
  const message = clean(body.message, 5000)
  if (!name || !email || !phone || !message) return reply(400, 'A név, az e-mail, a telefonszám és a leírás kötelező.')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(400, 'Az e-mail-cím formátuma hibás.')
  if (phone.replace(/\D/g, '').length < 6) return reply(400, 'A telefonszám túl rövid.')
  if (body.privacy !== true) return reply(400, 'Az adatkezelési tájékoztató elfogadása szükséges.')

  const db = serviceClient()
  if (!db) return reply(503, 'Az űrlap fogadása még nincs beállítva.')

  const details = {
    company: clean(body.company, 160),
    tax_number: clean(body.taxNumber, 40),
    city: clean(body.city, 120),
  }
  const marketing = body.marketing === true
  const services = Array.isArray(body.services) ? body.services.slice(0, 12).map((s) => clean(s, 80)).filter((s): s is string => !!s) : []

  // a kért domain a leírás végére kerül, az adminban onnan vehető át
  const domain = services.includes(RENTAL.service) ? clean(body.domain, 120) : null
  const description = domain ? `${message}\n\nKért domain: ${domain}` : message

  try {
    // Ismert e-mail-címnél a meglévő ügyfélhez kötjük; az ő adatait nem írjuk felül.
    const found = await db.from('contacts').select('id').eq('email', email).limit(1)
    if (found.error) throw found.error
    let contactId: string | undefined = found.data[0]?.id
    if (!contactId) {
      const created = await db.from('contacts').insert({ name, email, phone, ...details, source: 'weboldal űrlap' }).select('id').single()
      if (created.error) throw created.error
      contactId = created.data.id
    }

    const saved = await db.from('quote_requests').insert({
      contact_id: contactId, name, email, phone, ...details, services, message: description,
      deadline: clean(body.deadline, 120), budget: clean(body.budget, 120),
      privacy_accepted_at: new Date().toISOString(), privacy_version: PRIVACY_VERSION, marketing_consent: marketing,
    })
    if (saved.error) throw saved.error

    // Csak akkor érkezik látogatóazonosító, ha a látogató hozzájárult a követéshez.
    if (isUuid(body.visitorId)) {
      await db.from('visitors').update({ contact_id: contactId }).eq('id', body.visitorId).is('contact_id', null)
    }
    await notifyNewRequest({ services, to: company.inbox, adminUrl: `${company.url}/admin#keresek` })
    return reply(200)
  } catch (error) {
    console.error('Ajánlatkérés mentése sikertelen:', error)
    return reply(500, 'Nem sikerült elküldeni. Kérlek, próbáld újra.')
  }
}
