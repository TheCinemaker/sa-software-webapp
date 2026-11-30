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
          Szoftverfejlesztés, hálózati infrastruktúra és automatizálás.
        </p>
        <nav aria-label="Szolgáltatások">
          {services.map((s) => <Link key={s.slug} href={`/${s.slug}`}>{s.nav}</Link>)}
        </nav>
        <address>
          <Link href="/ajanlatkeres">Ajánlatkérés →</Link>
        </address>
      </div>
      <div className="wrap footer-legal">
        <p>© 2026 {company.brand} · Minden jog fenntartva.</p>
        <p><Link href="/impresszum">Impresszum</Link><Link href="/impresszum#adatkezeles">Adatkezelés</Link><Link href="/impresszum#sutik">Sütikezelés</Link><ConsentSettings /></p>
      </div>
    </footer>
  )
}
