import type { Metadata } from 'next'
import { QuoteForm } from '@/components/quote-form'
import { company } from '@/lib/company'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Ajánlatkérés: szoftver, hálózat, Wi-Fi | SA',
  description: 'Kérj árajánlatot egyedi szoftverre, webalkalmazásra, hálózatépítésre, Wi-Fi vagy kamerarendszerre. Kőszeg, Vas vármegye, Ausztria.',
  path: '/ajanlatkeres',
  keywords: ['árajánlat szoftverfejlesztés', 'árajánlat hálózatépítés', 'IT ajánlatkérés'],
})

export default function Page() {
  return (
    <main className="quote-page wrap">
      <div className="quote-intro">
        <p className="eyebrow">&gt; Ajánlatkérés</p>
        <h1>Írd le, <em>mire van szükséged.</em></h1>
        <p>Minél konkrétabb a leírás, annál pontosabb ajánlatot tudunk adni. A munka előtt írásos műszaki tartalmat és árajánlatot kapsz.</p>
        <p className="quote-direct">Inkább telefonálnál? <a href={company.phoneHref}>{company.phoneDisplay}</a></p>
      </div>
      <QuoteForm />
    </main>
  )
}
