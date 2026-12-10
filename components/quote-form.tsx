'use client'

import Link from 'next/link'
import { useEffect, useState, type FormEvent } from 'react'
import { company } from '@/lib/company'
import { SERVICE_OPTIONS } from '@/lib/crm/types'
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

export function QuoteForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<{ text: string; mail: string } | null>(null)
  const [rental, setRental] = useState(false)

  // a bérlés oldaláról érkezve a téma már ki van választva
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('tema') === 'berles') setRental(true)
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
    // ha a küldés nem sikerül, a beírt szöveg e-mailben is elküldhető
    const body = `Név: ${data.name}\nTelefon: ${data.phone}\nE-mail: ${data.email}\nCég: ${data.company ?? ''}\n\n${data.message}`
    const mail = `mailto:${company.email}?subject=${encodeURIComponent('Ajánlatkérés')}&body=${encodeURIComponent(body)}`

    setState('sending')
    setError(null)
    try {
      const response = await fetch('/api/quote', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })
      if (response.ok) return setState('sent')
      const result = await response.json().catch(() => ({}))
      setError({ text: result.error ?? 'Nem sikerült elküldeni.', mail })
    } catch {
      setError({ text: 'Nincs kapcsolat a szerverrel.', mail })
    }
    setState('idle')
  }

  if (state === 'sent') {
    return (
      <div className="form-done" role="status">
        <h2>Megkaptuk.</h2>
        <p>Az ajánlatkérésed rögzítettük, a megadott elérhetőségen jelentkezünk.</p>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={submit}>
      <fieldset>
        <legend>Miben segíthetünk?</legend>
        <div className="chips">
          {SERVICE_OPTIONS.map((o) => (
            <label key={o}>
              <input type="checkbox" name="services" value={o} {...(o === RENTAL.service ? { checked: rental, onChange: (e) => setRental(e.target.checked) } : {})} />
              <span>{o}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {rental && (
        <div className="rental-fields wide">
          <p>Bérelhető weboldal: {huf(RENTAL.setup)} belépő díj, havi {huf(RENTAL.monthly)}, fejlesztés {huf(RENTAL.hourly)} / megkezdett óra, {RENTAL.minMonths} hónap hűségidő. <Link href="/berelheto-weboldal" target="_blank">Részletek</Link></p>
          <label className="field">Milyen domain címet szeretnél?<input name="domain" maxLength={120} placeholder="pl. cegnev.hu" /></label>
        </div>
      )}

      <label className="field wide">Mi a feladat vagy a probléma? *
        <textarea name="message" rows={6} required maxLength={5000} />
      </label>

      <label className="field">Név *<input name="name" required maxLength={120} autoComplete="name" /></label>
      <label className="field">Telefonszám *<input name="phone" type="tel" required maxLength={40} autoComplete="tel" /></label>
      <label className="field">E-mail *<input name="email" type="email" required maxLength={160} autoComplete="email" /></label>
      <details className="form-more wide">
        <summary>Cégadatok, határidő, keret (nem kötelező)</summary>
        <div>
          <label className="field">Település<input name="city" maxLength={120} autoComplete="address-level2" /></label>
          <label className="field">Cégnév<input name="company" maxLength={160} autoComplete="organization" /></label>
          <label className="field">Adószám (cég esetén)<input name="taxNumber" maxLength={40} /></label>
          <label className="field">Mikorra kellene?<input name="deadline" maxLength={120} /></label>
          <label className="field">Tervezett keret<input name="budget" maxLength={120} /></label>
        </div>
      </details>

      <label className="honey" aria-hidden="true">Weboldal<input name="website" tabIndex={-1} autoComplete="off" /></label>

      <label className="check wide"><input type="checkbox" name="privacy" required />
        <span>Elolvastam az <Link href="/impresszum#adatkezeles" target="_blank">adatkezelési tájékoztatót</Link>, és kérem, hogy az ajánlatadáshoz kezeljétek az adataimat. *</span>
      </label>
      <label className="check wide"><input type="checkbox" name="marketing" />
        <span>Szívesen kapok később ajánlatot, újdonságot e-mailben. (Nem kötelező, bármikor visszavonható.)</span>
      </label>

      {error && (
        <p className="form-error wide" role="alert">
          {error.text} <a href={error.mail}>Küldd el e-mailben</a>.
        </p>
      )}

      <button type="submit" className="btn wide" disabled={state === 'sending'}>
        <span>{state === 'sending' ? 'Küldés…' : 'Ajánlatot kérek'}</span><i aria-hidden="true">→</i>
      </button>
    </form>
  )
}
