import { clean, isUuid, sameOrigin, serviceClient } from '@/lib/crm/server'
import { PRIVACY_VERSION } from '@/lib/privacy'

const done = (status = 204) => new Response(null, { status })

function agent(ua: string) {
  const browser = /Edg\//.test(ua) ? 'Edge' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'egyéb'
  const device = /iPad|Tablet/.test(ua) ? 'táblagép' : /Mobi|Android|iPhone/.test(ua) ? 'telefon' : 'számítógép'
  return { browser, device }
}

// A kliens csak sütihozzájárulás után hívja. IP-címet nem mentünk.
export async function POST(request: Request) {
  if (!sameOrigin(request)) return done(403)
  let body: Record<string, unknown>
  try {
    const raw = await request.text()
    if (raw.length > 4000) return done(413)
    body = JSON.parse(raw)
  } catch {
    return done(400)
  }
  const id = body.visitorId
  if (!isUuid(id)) return done(400)
  const db = serviceClient()
  if (!db) return done()

  // hozzájárulás visszavonása: a látogató minden követési adata törlődik
  if (body.kind === 'forget') {
    await db.from('visitors').delete().eq('id', id)
    return done()
  }

  if (body.kind !== 'pageview' && body.kind !== 'click') return done(400)
  const path = clean(body.path, 200)
  if (!path?.startsWith('/') || path.startsWith('/admin')) return done(400)
  const ua = request.headers.get('user-agent') ?? ''
  if (/bot|crawl|spider|headless/i.test(ua)) return done()

  const existing = await db.from('visitors').select('id').eq('id', id).maybeSingle()
  const now = new Date().toISOString()
  const saved = existing.data
    ? await db.from('visitors').update({ last_seen: now }).eq('id', id)
    : await db.from('visitors').insert({
        id, last_seen: now, consent_version: PRIVACY_VERSION,
        referrer: clean(body.referrer, 300), campaign: clean(body.campaign, 200),
        country: clean(request.headers.get('x-country'), 2), ...agent(ua),
      })
  if (saved.error) return done(500)
  await db.from('events').insert({ visitor_id: id, kind: body.kind, path, label: clean(body.label, 120) })
  return done()
}
