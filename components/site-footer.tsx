import Link from 'next/link'
import { ConsentSettings } from '@/components/consent'
import { company } from '@/lib/company'
import { services } from '@/lib/services'

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <p className="footer-brand">
          <strong>{company.brand}</strong>
          Szoftverfejlesztés, hálózati infrastruktúra és automatizálás. {company.city}, Vas vármegye.
        </p>
        <nav aria-label="Szolgáltatások">
          {services.map((s) => <Link key={s.slug} href={`/${s.slug}`}>{s.nav}</Link>)}
        </nav>
        <address>
          <a href={company.phoneHref}>{company.phoneDisplay}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <span>{company.zip} {company.city}</span>
        </address>
      </div>
      <div className="wrap footer-legal">
        <p>© 2026 {company.owner} e.v. · Minden jog fenntartva.</p>
        <p><Link href="/impresszum">Impresszum</Link><Link href="/impresszum#adatkezeles">Adatkezelés</Link><ConsentSettings /></p>
      </div>
    </footer>
  )
}
