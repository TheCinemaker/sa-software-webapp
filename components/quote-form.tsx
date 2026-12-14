'use client'

import Link from 'next/link'
import { useEffect, useState, type FormEvent } from 'react'
import { company } from '@/lib/company'
import { SERVICE_OPTIONS } from '@/lib/crm/types'
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config'
import { localePath } from '@/lib/i18n/routes'
import { UI_COPY } from '@/lib/i18n/ui'
import { CONSENT_KEY, VISITOR_KEY } from '@/lib/privacy'
import { huf, RENTAL } from '@/lib/rental'

function visitorId() {
  try {
    if (!JSON.parse(localStorage.getItem(CONSENT_KEY) ?? 'null')?.tracking) return null
    return localStorage.getItem(VISITOR_KEY)
  } catch {
    return null
  }
}

export function QuoteForm({ lang = DEFAULT_LOCALE }: { lang?: Locale }) {
  const ui = UI_COPY[lang].quote
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<{ text: string; mail: string } | null>(null)
  const [rental, setRental] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (
      params.get('tema') === 'berles' ||
      params.get('topic') === 'rental' ||
      params.get('thema') === 'miete'
    ) {
      setRental(true)
    }
  }, [])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const data = {
      ...Object.fromEntries(form),
      services: form.getAll('services'),
      privacy: form.get('privacy') === 'on',
      marketing: form.get('marketing') === 'on',
      visitorId: visitorId(),
    } as Record<string, unknown>

    const body = `${ui.mailLabels.name}: ${data.name}\n${ui.mailLabels.phone}: ${data.phone}\n${ui.mailLabels.email}: ${data.email}\n${ui.mailLabels.company}: ${data.company ?? ''}\n\n${data.message}`
    const mail = `mailto:${company.email}?subject=${encodeURIComponent(ui.mailSubject)}&body=${encodeURIComponent(body)}`

    setState('sending')
    setError(null)
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) return setState('sent')
      const result = await response.json().catch(() => ({}))
      setError({ text: result.error ?? ui.sendError, mail })
    } catch {
      setError({ text: ui.networkError, mail })
    }
    setState('idle')
  }

  if (state === 'sent') {
    return (
      <div className="form-done" role="status">
        <h2>{ui.doneTitle}</h2>
        <p>{ui.doneText}</p>
      </div>
    )
  }

  const rentalSummaryText = ui.rentalSummary
    .replace('{setup}', huf(RENTAL.setup))
    .replace('{monthly}', huf(RENTAL.monthly))
    .replace('{hourly}', huf(RENTAL.hourly))
    .replace('{months}', String(RENTAL.minMonths))

  return (
    <form className="form" onSubmit={submit}>
      <fieldset>
        <legend>{ui.legend}</legend>
        <div className="chips">
          {SERVICE_OPTIONS.map((o) => (
            <label key={o}>
              <input
                type="checkbox"
                name="services"
                value={o}
                {...(o === RENTAL.service
                  ? { checked: rental, onChange: (e) => setRental(e.target.checked) }
                  : {})}
              />
              <span>{ui.serviceOptionLabels[o] ?? o}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {rental && (
        <div className="rental-fields wide">
          <p>
            {rentalSummaryText}{' '}
            <Link href={localePath(lang, 'rental')} target="_blank">
              {ui.rentalDetails}
            </Link>
          </p>
          <label className="field">
            {ui.domainLabel}
            <input name="domain" maxLength={120} placeholder={ui.domainPlaceholder} />
          </label>
        </div>
      )}

      <label className="field wide">
        {ui.messageLabel}
        <textarea name="message" rows={6} required maxLength={5000} placeholder={ui.messagePlaceholder} />
      </label>

      <label className="field">
        {ui.nameLabel}
        <input name="name" required maxLength={120} autoComplete="name" />
      </label>
      <label className="field">
        {ui.phoneLabel}
        <input name="phone" type="tel" required maxLength={40} autoComplete="tel" />
      </label>
      <label className="field">
        {ui.emailLabel}
        <input name="email" type="email" required maxLength={160} autoComplete="email" />
      </label>

      <details className="form-more wide">
        <summary>{ui.moreSummary}</summary>
        <div>
          <label className="field">
            {ui.cityLabel}
            <input name="city" maxLength={120} autoComplete="address-level2" />
          </label>
          <label className="field">
            {ui.companyLabel}
            <input name="company" maxLength={160} autoComplete="organization" />
          </label>
          <label className="field">
            {ui.taxNumberLabel}
            <input name="taxNumber" maxLength={40} />
          </label>
          <label className="field">
            {ui.deadlineLabel}
            <input name="deadline" maxLength={120} />
          </label>
          <label className="field">
            {ui.budgetLabel}
            <input name="budget" maxLength={120} />
          </label>
        </div>
      </details>

      <label className="honey" aria-hidden="true">
        {ui.honeypotLabel}
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <label className="check wide">
        <input type="checkbox" name="privacy" required />
        <span>
          {ui.privacyPrefix}
          <Link href={`${localePath(lang, 'legal')}#adatkezeles`} target="_blank">
            {ui.privacyLink}
          </Link>
          {ui.privacySuffix}
        </span>
      </label>
      <label className="check wide">
        <input type="checkbox" name="marketing" />
        <span>{ui.marketingLabel}</span>
      </label>

      {error && (
        <p className="form-error wide" role="alert">
          {error.text} <a href={error.mail}>{ui.emailFallback}</a>.
        </p>
      )}

      <button type="submit" className="btn wide" disabled={state === 'sending'}>
        <span>{state === 'sending' ? ui.submitSending : ui.submitIdle}</span>
        <i aria-hidden="true">→</i>
      </button>
    </form>
  )
}
