import Link from 'next/link'
import { ConsentSettings } from '@/components/consent'
import { company } from '@/lib/company'
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, type Locale } from '@/lib/i18n/config'
import { localePath } from '@/lib/i18n/routes'
import { UI_COPY } from '@/lib/i18n/ui'
import { getServices } from '@/lib/services'

export function SiteFooter({ lang = DEFAULT_LOCALE }: { lang?: Locale }) {
  const ui = UI_COPY[lang].footer
  const services = getServices(lang)
  const legalHref = localePath(lang, 'legal')
  const quoteHref = localePath(lang, 'quote')

  return (
    <footer className="footer sa-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <strong>SA.</strong>
          <p>{company.name}</p>
          <span>{ui.tagline}</span>
          <div className="footer-langs" aria-label={UI_COPY[lang].header.langSwitcherAria}>
            {LOCALES.map((target) => (
              <Link
                key={target}
                href={localePath(target, 'home')}
                hrefLang={target}
                className={target === lang ? 'is-active' : undefined}
              >
                {LOCALE_META[target].label}
              </Link>
            ))}
          </div>
        </div>

        <nav aria-label={ui.servicesAria}>
          {services
            .filter((s) => s.id !== 'about')
            .map((s) => (
              <Link key={s.id} href={localePath(lang, s.id)}>
                {s.nav}
              </Link>
            ))}
        </nav>

        <address>
          <Link href={quoteHref}>{ui.quoteCta}</Link>
          <span>{ui.location}</span>
        </address>
      </div>

      <div className="wrap footer-legal">
        <p>
          {`© 2026 ${company.name} · ${ui.copyrightSuffix}`}
        </p>
        <p>
          <Link href={legalHref}>{ui.imprint}</Link>
          <Link href={`${legalHref}#adatkezeles`}>{ui.privacy}</Link>
          <Link href={`${legalHref}#sutik`}>{ui.cookies}</Link>
          <ConsentSettings lang={lang} />
        </p>
      </div>
    </footer>
  )
}
