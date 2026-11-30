import Link from 'next/link'
import { company } from '@/lib/company'

export function SplitButton({ href, children, ghost = false }: { href: string; children: React.ReactNode; ghost?: boolean }) {
  const className = ghost ? 'btn btn-ghost' : 'btn'
  const content = (<><span>{children}</span><i aria-hidden="true">→</i></>)
  return href.startsWith('/')
    ? <Link className={className} href={href}>{content}</Link>
    : <a className={className} href={href}>{content}</a>
}

const ongoing = [
  {
    title: 'Eseményoldal saját jegyrendszerrel',
    text: 'Online jegyvásárlás számlázással, QR-kódos jegy Apple és Google Walletbe, beléptető szkenner a kapuhoz.',
    tags: ['React', 'Supabase', 'Wallet'],
  },
  {
    title: 'Nyolcnyelvű szállodai weboldal',
    text: 'Nyolc nyelv, köztük jobbról balra írt arab, dátumválasztós érdeklődés és alapos keresőoptimalizálás.',
    tags: ['Astro', 'i18n', 'SEO'],
  },
]

export function Ongoing() {
  return (
    <div className="ongoing">
      {ongoing.map((item) => (
        <article key={item.title}>
          <p className="eyebrow"><i className="led led-live" />Fejlesztés alatt</p>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <ul>{item.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </article>
      ))}
    </div>
  )
}

export function ContactBand() {
  return (
    <section id="kapcsolat" className="contact" aria-labelledby="contact-title">
      <div className="contact-grid" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow">&gt; Következő lépés</p>
        <h2 id="contact-title">Mondd el, mi a baj.<br />Megmondjuk a megoldást.</h2>
        <a className="contact-phone" href={company.phoneHref}>{company.phoneDisplay}</a>
        <div className="actions">
          <SplitButton href="/ajanlatkeres">Ajánlatot kérek</SplitButton>
          <SplitButton ghost href={`mailto:${company.email}?subject=${encodeURIComponent('Érdeklődés a weboldalról')}`}>{company.email}</SplitButton>
        </div>
      </div>
    </section>
  )
}
