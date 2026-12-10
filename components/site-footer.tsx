import Link from 'next/link'
import { ConsentSettings } from '@/components/consent'
import { company } from '@/lib/company'
import { services } from '@/lib/services'

export function SiteFooter() {
  return (
    <footer className="footer sa-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <strong>SA.</strong>
          <p>{company.name}</p>
          <span>Software Engineering · Network Infrastructure · System Integration</span>
        </div>
        <nav aria-label="Szolgáltatások">{services.filter((s) => s.slug !== 'rolunk').map((s) => <Link key={s.slug} href={`/${s.slug}`}>{s.nav}</Link>)}</nav>
        <address><Link href="/ajanlatkeres">Projekt egyeztetése ↗</Link><span>{company.city}, Magyarország</span></address>
      </div>
      <div className="wrap footer-legal"><p>© 2026 {company.name} · Minden jog fenntartva.</p><p><Link href="/impresszum">Impresszum</Link><Link href="/impresszum#adatkezeles">Adatkezelés</Link><Link href="/impresszum#sutik">Sütikezelés</Link><ConsentSettings /></p></div>
    </footer>
  )
}
