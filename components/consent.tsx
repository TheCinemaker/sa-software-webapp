'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config'
import { localePath } from '@/lib/i18n/routes'
import { UI_COPY } from '@/lib/i18n/ui'
import { CONSENT_EVENT, CONSENT_KEY, PRIVACY_VERSION, VISITOR_KEY } from '@/lib/privacy'
import { uuid } from '@/lib/uuid'

// Követés csak akkor van, ha van adatbázis (fejlesztéskor a sáv próbaként látszik).
const ENABLED = !!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NODE_ENV === 'development'

const storage = {
  get: (key: string) => {
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  },
  set: (key: string, value: string) => {
    try {
      localStorage.setItem(key, value)
    } catch {}
  },
  drop: (key: string) => {
    try {
      localStorage.removeItem(key)
    } catch {}
  },
}

function readChoice(): boolean | null {
  try {
    const saved = JSON.parse(storage.get(CONSENT_KEY) ?? 'null')
    return saved?.version === PRIVACY_VERSION ? !!saved.tracking : null
  } catch {
    return null
  }
}

const send = (payload: object) =>
  fetch('/api/track', { method: 'POST', body: JSON.stringify(payload), keepalive: true }).catch(() => {})

export function Consent({ lang = DEFAULT_LOCALE }: { lang?: Locale }) {
  const pathname = usePathname()
  const [choice, setChoice] = useState<boolean | null>(null)
  const [open, setOpen] = useState(false)
  const ui = UI_COPY[lang].consent
  const privacyHref = `${localePath(lang, 'legal')}#adatkezeles`

  useEffect(() => {
    const saved = readChoice()
    setChoice(saved)
    setOpen(saved === null)
    const reopen = () => setOpen(true)
    window.addEventListener(CONSENT_EVENT, reopen)
    return () => window.removeEventListener(CONSENT_EVENT, reopen)
  }, [])

  useEffect(() => {
    if (!choice) return
    let visitorId = storage.get(VISITOR_KEY)
    if (!visitorId) {
      visitorId = uuid()
      storage.set(VISITOR_KEY, visitorId)
    }
    const params = new URLSearchParams(window.location.search)
    const campaign = ['utm_source', 'utm_medium', 'utm_campaign']
      .map((k) => params.get(k))
      .filter(Boolean)
      .join(' / ')
    const external =
      document.referrer && !document.referrer.startsWith(window.location.origin) ? document.referrer : ''
    send({ visitorId, kind: 'pageview', path: pathname, referrer: external, campaign })

    // Csak gombok és linkek feliratát rögzítjük, űrlapmezők tartalmát soha.
    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element).closest('a, button, summary')
      if (!target) return
      const href = target.getAttribute('href') ?? ''
      const text = (target.getAttribute('aria-label') || target.textContent || '').replace(/\s+/g, ' ').trim()
      const label = href.startsWith('tel:')
        ? 'telefonhívás'
        : href.startsWith('mailto:')
          ? 'e-mail írás'
          : [text.slice(0, 60), href.slice(0, 55)].filter(Boolean).join(' → ')
      send({ visitorId, kind: 'click', path: pathname, label })
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [choice, pathname])

  const decide = (tracking: boolean) => {
    storage.set(CONSENT_KEY, JSON.stringify({ version: PRIVACY_VERSION, tracking, at: new Date().toISOString() }))
    if (!tracking) {
      const visitorId = storage.get(VISITOR_KEY)
      if (visitorId) send({ visitorId, kind: 'forget' })
      storage.drop(VISITOR_KEY)
    }
    setChoice(tracking)
    setOpen(false)
  }

  if (!ENABLED || !open || pathname.startsWith('/admin')) return null

  return (
    <div className="consent" role="dialog" aria-labelledby="consent-title">
      <div>
        <h2 id="consent-title">{ui.title}</h2>
        <p>
          {ui.body} <Link href={privacyHref}>{ui.details}</Link>
        </p>
      </div>
      <div className="consent-actions">
        <button type="button" onClick={() => decide(false)}>
          {ui.reject}
        </button>
        <button type="button" onClick={() => decide(true)}>
          {ui.accept}
        </button>
      </div>
    </div>
  )
}

export function ConsentSettings({ lang = DEFAULT_LOCALE }: { lang?: Locale }) {
  if (!ENABLED) return null
  return (
    <button
      type="button"
      className="linklike"
      onClick={() => window.dispatchEvent(new Event(CONSENT_EVENT))}
    >
      {UI_COPY[lang].consent.settings}
    </button>
  )
}
