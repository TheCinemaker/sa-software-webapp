import { company } from '@/lib/company'
import { quoteSecret, quoteToken } from '@/lib/crm/quote-link'
import { quoteMail } from '@/lib/crm/quote-mail'
import { clean, isUuid, sameOrigin, serviceClient } from '@/lib/crm/server'
import type { Quote } from '@/lib/crm/types'

const fail = (status: number, error: string) => Response.json({ error }, { status })

/** Árajánlat elküldése e-mailben. Csak bejelentkezett admin hívhatja. */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail(403, 'Tiltott kérés.')

  const db = serviceClient()
  const secret = quoteSecret()
  if (!db || !secret) return fail(503, 'Az adatbázis nincs beállítva a szerveren.')

  // a bejelentkezést a Supabase igazolja, a jogosultságot az admins tábla
  const session = request.headers.get('authorization')?.replace(/^Bearer /, '')
  if (!session) return fail(401, 'Jelentkezz be újra.')
  const { data: auth, error: authError } = await db.auth.getUser(session)
  if (authError || !auth.user) return fail(401, 'Jelentkezz be újra.')
  const admin = await db.from('admins').select('user_id').eq('user_id', auth.user.id).maybeSingle()
  if (!admin.data) return fail(403, 'Ehhez nincs jogosultságod.')

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return fail(400, 'Hibás kérés.')
  }
  const to = clean(body.to, 160)
  const subject = clean(body.subject, 200)
  const message = clean(body.message, 5000)
  if (!isUuid(body.quoteId)) return fail(400, 'Hiányzik az ajánlat.')
  if (!to || !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(to)) return fail(400, 'A címzett e-mail-címe hibás.')
  if (!subject || !message) return fail(400, 'A tárgy és az üzenet kötelező.')

  const found = await db.from('quotes').select('*').eq('id', body.quoteId).maybeSingle()
  if (found.error || !found.data) return fail(404, 'Ez az ajánlat nem található.')
  const quote = found.data as Quote

  const key = process.env.RESEND_API_KEY
  if (!key) return fail(503, 'Az e-mail-küldés nincs beállítva (RESEND_API_KEY hiányzik).')

  const link = `${company.url}/ajanlat/${quote.id}/${quoteToken(quote, secret)}`
  const signature = `${company.name}\n${company.email}\n${company.url}`
  let response: Response
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: process.env.QUOTE_FROM || `${company.name} <office@sasoft.hu>`,
        to,
        reply_to: company.email,
        subject,
        ...quoteMail({ message, link, number: quote.number, signature }),
      }),
      signal: AbortSignal.timeout(8000),
    })
  } catch (error) {
    console.error('Árajánlat küldése sikertelen:', error)
    return fail(502, 'A levélküldő szolgáltatás nem érhető el. Próbáld újra.')
  }
  if (!response.ok) {
    const detail = await response.json().then((r) => r.message as string).catch(() => '')
    console.error('Árajánlat küldése elutasítva:', response.status, detail)
    return fail(502, `A levél nem ment el. A Resend válasza: ${detail || response.status}`)
  }

  // a levél már elment: a naplózás hibája nem jelentheti azt, hogy küldd újra
  if (quote.status === 'vázlat') await db.from('quotes').update({ status: 'elküldve' }).eq('id', quote.id)
  if (quote.contact_id) {
    await db.from('activities').insert({ contact_id: quote.contact_id, kind: 'e-mail', body: `Árajánlat elküldve (${quote.number}) ide: ${to}` })
  }
  return Response.json({ ok: true, link })
}
