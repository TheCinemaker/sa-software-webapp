import Link from 'next/link'

// Saját szoftverek, még nem végleges állapotban. A státuszt és a demó címét itt módosítsd.
const products: { name: string; audience: string; status: string; demo?: string; text: string; features: string[] }[] = [
  {
    name: 'QR Pincér',
    audience: 'Éttermeknek',
    status: 'Fejlesztés alatt',
    text: 'A vendég az asztalnál beolvassa a kódot, nézi az étlapot és rendel. A pincér látja, melyik asztal mit kér.',
    features: ['Asztalonkénti QR-kód', 'Pincérhívás és fizetési kérés', 'Étlapszerkesztő, elfogyott tételek jelölése'],
  },
  {
    name: 'KőszegEats',
    audience: 'Online ételrendelés',
    status: 'Demó',
    demo: 'https://koszegeats.hu/',
    text: 'Helyi éttermek rendelőfelülete egy címen: a vendég választ, rendel, és követheti, hol tart a rendelése.',
    features: ['Napi és állandó menü, akciók', 'Rendelés élő követése', 'Rendeléskezelő felület az étteremnek'],
  },
  {
    name: 'TheTicket',
    audience: 'Rendezvényszervezőknek',
    status: 'Demó',
    demo: 'https://theticket.hu/',
    text: 'Online jegyértékesítés koncerthez, színházhoz, fesztiválhoz vagy bármilyen eseményhez, QR-kódos beléptetéssel.',
    features: ['Kártyás fizetés (Stripe) vagy helyszíni', 'QR-jegy e-mailben', 'Apple és Google Wallet'],
  },
]

export function Products() {
  return (
    <div className="products">
      {products.map((p) => (
        <article key={p.name}>
          <p className="products-audience">
            {p.audience}
            <span>{p.status}</span>
          </p>
          <h3>{p.name}</h3>
          <p>{p.text}</p>
          <ul>
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="products-links">
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noreferrer">
                <span>Kipróbálom</span>
                <i aria-hidden="true">↗</i>
              </a>
            )}
            <Link href="/ajanlatkeres">
              <span>Érdekel</span>
              <i aria-hidden="true">→</i>
            </Link>
          </div>
        </article>
      ))}
    </div>
  )
}
