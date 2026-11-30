import Link from 'next/link'
import { ScrollHeadline } from '@/components/scroll-effects'

export function SplitButton({ href, children, ghost = false }: { href: string; children: React.ReactNode; ghost?: boolean }) {
  const className = ghost ? 'btn btn-ghost' : 'btn'
  const content = (
    <>
      <span>{children}</span>
      <i aria-hidden="true">→</i>
    </>
  )
  return href.startsWith('/')
    ? <Link className={className} href={href}>{content}</Link>
    : <a className={className} href={href}>{content}</a>
}

// Futó munkák, az ügyfél megnevezése nélkül. Ha egy oldal élesedett, add meg az url mezőt.
const ongoing: { title: string; status: string; progress?: number; url?: string; text: string; done: string[]; next?: string; tags: string[] }[] = [
  {
    title: 'Rendezvény jegyoldala, a kapuig',
    status: 'Hamarosan élesedik',
    text: 'Egy zenés esemény teljes jegyrendszere: vásárlástól a beléptetésig, saját kezelőfelülettel.',
    done: [
      'Online kártyás fizetés és automatikus számla',
      'QR-kódos jegy Apple és Google Walletbe',
      'Beléptető szkenner, amely internet nélkül is működik',
    ],
    tags: ['React', 'Supabase', 'Barion', 'Számlázz.hu'],
  },
  {
    title: 'Butikhotel nyolcnyelvű weboldala',
    status: 'Kb. 70% kész',
    progress: 70,
    text: 'Közvetlen megkeresésekre épített szállodai oldal, saját arculattal és képekkel.',
    done: [
      'Nyolc nyelv, a jobbról balra írt arab is',
      'Foglalási érdeklődés saját dátumválasztóval',
      'Alapos keresőoptimalizálás',
    ],
    next: 'Még készül: foglalási rendszer és admin felület.',
    tags: ['Astro', 'Többnyelvű', 'SEO'],
  },
]

export function Ongoing() {
  return (
    <div className="ongoing">
      {ongoing.map((item) => (
        <article key={item.title}>
          <p className="eyebrow eyebrow-accent">{item.status}</p>
          {item.progress !== undefined && (
            <div className="ongoing-progress" role="img" aria-label={`Készültség: körülbelül ${item.progress} százalék`}>
              <i style={{ width: `${item.progress}%` }} />
            </div>
          )}
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <ul className="ongoing-done">
            {item.done.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          {item.next && <p className="ongoing-next">{item.next}</p>}
          {item.url && (
            <a className="ongoing-link" href={item.url} target="_blank" rel="noreferrer">
              Megnézem élőben ↗
            </a>
          )}
          <ul className="ongoing-tags">
            {item.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}

export function ContactBand() {
  return (
    <section id="kapcsolat" className="contact" aria-labelledby="contact-title">
      <div className="contact-glow" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow">KÖVETKEZŐ LÉPÉS</p>
        <ScrollHeadline as="h2" id="contact-title">
          Mondd el, mi a baj. Megmondjuk a megoldást.
        </ScrollHeadline>
        <div className="actions">
          <SplitButton href="/ajanlatkeres">Ajánlatot kérek</SplitButton>
        </div>
      </div>
    </section>
  )
}
