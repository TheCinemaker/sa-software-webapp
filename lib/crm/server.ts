// CSAK szerveroldalon használható: a service role kulcs minden jogosultságot megkerül.
import { createClient } from '@supabase/supabase-js'

export function serviceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
}

/** Szöveges mező tisztítása: vágás, hosszkorlát, üresből null. */
export const clean = (value: unknown, max: number) =>
  typeof value === 'string' && value.trim() ? value.trim().slice(0, max) : null

export const isUuid = (value: unknown): value is string =>
  typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)

/** Más oldalról érkező böngészős kéréseket elutasítjuk. */
export function sameOrigin(request: Request) {
  const origin = request.headers.get('origin')
  if (!origin) return true
  try {
    const host = new URL(origin).host
    return host === request.headers.get('host') || host === request.headers.get('x-forwarded-host')
  } catch {
    return false
  }
}
