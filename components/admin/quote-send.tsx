'use client'

import { useState, type FormEvent } from 'react'
import { company } from '@/lib/company'
import { day } from '@/lib/crm/format'
import type { Quote } from '@/lib/crm/types'
import { Field, Panel, useAdmin } from './ui'

/** A mentett ajánlat elküldése e-mailben; a levélbe az ajánlat titkos linkje kerül. */
export function QuoteSend({ quote, close, sent }: { quote: Quote; close: () => void; sent: () => void }) {
  const { store, run } = useAdmin()
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState<{ to: string; link: string } | null>(null)
  const client = quote.data.client
  const greeting = client.name ? `Kedves ${client.name}!` : 'Tisztelt Partnerünk!'
  const message = [
    greeting,
    '',
    `Küldöm az egyeztetett árajánlatot: ${quote.title}.`,
    quote.valid_until ? `Az ajánlat eddig érvényes: ${day(quote.valid_until)}` : '',
    '',
    'Ha kérdés van, erre a levélre válaszolhatsz.',
    '',
    'Üdvözlettel:',
    company.owner,
  ].filter((line, i, all) => line || all[i - 1]).join('\n')

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>
    setBusy(true)
    await run(async () => {
      const { data } = await store.client.auth.getSession()
      const response = await fetch('/api/admin/send-quote', {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${data.session?.access_token ?? ''}` },
        body: JSON.stringify({ ...form, quoteId: quote.id }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || 'A levél nem ment el.')
      setDone({ to: form.to, link: result.link })
      sent()
    })
    setBusy(false)
  }

  return (
    <Panel title="Küldés e-mailben" actions={<button type="button" onClick={close}>Bezárás</button>}>
      {done ? (
        <p className="a-empty">Elküldve ✓ ide: {done.to} · <a href={done.link} target="_blank" rel="noreferrer">Így látja az ügyfél</a></p>
      ) : (
        <form className="a-form" onSubmit={submit}>
          <Field label="Címzett"><input name="to" type="email" required defaultValue={client.email} /></Field>
          <Field label="Tárgy" wide><input name="subject" required defaultValue={`Árajánlat ${quote.number} – ${quote.title}`} /></Field>
          <Field label="Üzenet" wide><textarea name="message" rows={10} required defaultValue={message} /></Field>
          <p className="a-meta a-wide">A levél aljára gomb kerül az ajánlat linkjével, ott PDF-ben is menthető. Ha elküldés után módosítod az ajánlatot, a régi link érvényét veszti: küldd el újra.</p>
          <div className="a-actions a-wide">
            <button type="submit" className="a-primary" disabled={busy}>{busy ? 'Küldés…' : 'Elküldöm'}</button>
          </div>
        </form>
      )}
    </Panel>
  )
}
