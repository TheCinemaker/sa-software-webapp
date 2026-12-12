'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { company } from '@/lib/company'
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, type Locale } from '@/lib/i18n/config'
import { localePath, switchLocalePath, type ServiceId } from '@/lib/i18n/routes'
import { UI_COPY } from '@/lib/i18n/ui'
import { getServices } from '@/lib/services'

const primaryIds: ServiceId[] = ['software', 'webapps', 'network', 'electrical', 'automation']

function LanguageSwitcher({
  lang,
  pathname,
  ariaLabel,
  onSelect,
}: {
  lang: Locale
  pathname: string
  ariaLabel: string
  onSelect?: () => void
}) {
  return (
    <div className="lang-switch" role="group" aria-label={ariaLabel}>
      {LOCALES.map((target) => {
        const active = target === lang
        return (
          <Link
            key={target}
            href={switchLocalePath(pathname, target)}
            hrefLang={target}
            lang={target}
            aria-current={active ? 'true' : undefined}
            className={active ? 'is-active' : undefined}
            onClick={onSelect}
          >
            {LOCALE_META[target].code}
          </Link>
        )
      })}
    </div>
  )
}

export function SiteHeader({ lang = DEFAULT_LOCALE }: { lang?: Locale }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  const ui = UI_COPY[lang].header
  const services = getServices(lang)
  const homeHref = localePath(lang, 'home')
  const quoteHref = localePath(lang, 'quote')
  const legalHref = localePath(lang, 'legal')

  const linkFor = (id: ServiceId) => {
    const item = services.find((s) => s.id === id)!
    return { href: localePath(lang, id), label: item.nav }
  }

  const menu = [
    {
      title: ui.menuGroups.software,
      links: (['software', 'webapps', 'rental', 'automation'] as ServiceId[]).map(linkFor),
    },
    {
      title: ui.menuGroups.infrastructure,
      links: (['network', 'wifi', 'cameras', 'electrical'] as ServiceId[]).map(linkFor),
    },
    {
      title: ui.menuGroups.company,
      links: [{ href: homeHref, label: ui.homeLabel }, linkFor('about')],
    },
  ]

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header className={solid || open ? 'header is-solid sa-header' : 'header sa-header'}>
        <Link
          href={homeHref}
          className="brand sa-brand"
          aria-label={`${company.name} – ${ui.homeAria}`}
          onClick={() => setOpen(false)}
        >
          <b>SA</b>
          <span>
            <strong>{ui.brandLine1}</strong>
            <strong>{ui.brandLine2}</strong>
          </span>
        </Link>

        <nav className="header-nav" aria-label={ui.navAria}>
          {primaryIds.map((id) => {
            const href = localePath(lang, id)
            const s = services.find((item) => item.id === id)!
            return (
              <Link
                key={id}
                href={href}
                aria-current={pathname === href ? 'page' : undefined}
              >
                {s.nav}
              </Link>
            )
          })}
        </nav>

        <div className="header-right">
          <LanguageSwitcher lang={lang} pathname={pathname} ariaLabel={ui.langSwitcherAria} />
          <Link className="header-quote" href={quoteHref}>
            {ui.quoteCta} <span>↗</span>
          </Link>
          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            <i aria-hidden="true" />
            <span>{open ? ui.menuClose : ui.menuOpen}</span>
          </button>
        </div>
      </header>

      <div className="menu-backdrop" hidden={!open} onClick={() => setOpen(false)} />
      <div id="menu" className="menu" hidden={!open}>
        <nav className="menu-grid wrap" aria-label={ui.fullMenuAria}>
          {menu.map((group) => (
            <div key={group.title} className="menu-group">
              <p>{group.title}</p>
              <ul>
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={pathname === l.href ? 'page' : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="menu-foot wrap">
          <Link href={quoteHref} className="menu-quote" onClick={() => setOpen(false)}>
            {ui.quoteCta} <i aria-hidden="true">→</i>
          </Link>
          <div className="menu-foot-right">
            <LanguageSwitcher
              lang={lang}
              pathname={pathname}
              ariaLabel={ui.langSwitcherAria}
              onSelect={() => setOpen(false)}
            />
            <Link href={legalHref} onClick={() => setOpen(false)}>
              {ui.imprintLabel}
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
