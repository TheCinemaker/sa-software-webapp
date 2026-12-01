import type { Metadata } from 'next'
import { QuoteSheet } from '@/components/admin/quote-sheet'
import { PrintButton } from '@/components/print-button'
import { company } from '@/lib/company'
import { quoteSecret, validToken } from '@/lib/crm/quote-link'
import { isUuid, serviceClient } from '@/lib/crm/server'
import type { Quote } from '@/lib/crm/types'
import './share.css'

// minden megnyitás a friss adatbázis-állapotot nézi; keresőbe nem kerülhet
export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: `Árajánlat | ${company.brand}`,
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
}

async function load(id: string, token: string) {
  const db = serviceClient()
  const secret = quoteSecret()
  if (!db || !secret || !isUuid(id)) return null
  const { data } = await db.from('quotes').select('*').eq('id', id).maybeSingle()
  const quote = data as Quote | null
  return quote && validToken(quote, token, secret) ? quote : null
}

export default async function SharedQuote({ params }: { params: Promise<{ id: string; token: string }> }) {
  const { id, token } = await params
  const quote = await load(id, token)

  if (!quote) {
    return (
      <main className="share-page share-missing">
        <h1>Ez az ajánlat így már nem érhető el.</h1>
        <p>Módosult vagy visszavontuk. Kérj friss linket: <a href={`mailto:${company.email}`}>{company.email}</a></p>
      </main>
    )
  }

  return (
    <main className="share-page">
      <div className="share-bar">
        <p>{company.name}</p>
        <PrintButton fileName={[quote.number, quote.data.client.company || quote.data.client.name].filter(Boolean).join(' - ')} />
      </div>
      <QuoteSheet number={quote.number} date={quote.created_at} validUntil={quote.valid_until ?? ''}
        title={quote.title} currency={quote.currency} data={quote.data} />
    </main>
  )
}
