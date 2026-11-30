'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { company } from '@/lib/company'
import { services } from '@/lib/services'

const primary = ['szoftverfejlesztes', 'webalkalmazasok', 'halozati-megoldasok', 'rolunk']

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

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
      <header className={solid || open ? 'header is-solid' : 'header'}>
        <Link href="/" className="brand" aria-label={`${company.brand} – főoldal`} onClick={() => setOpen(false)}>
          <b>SA</b>
          <span>Software<br />&amp; Network Solutions</span>
        </Link>
        <nav className="header-nav" aria-label="Fő navigáció">
          {services.filter((s) => primary.includes(s.slug)).map((s) => (
            <Link key={s.slug} href={`/${s.slug}`} aria-current={pathname === `/${s.slug}` ? 'page' : undefined}>{s.nav}</Link>
          ))}
        </nav>
        <a className="header-phone" href={company.phoneHref}>{company.phoneDisplay}</a>
        <Link className="header-quote" href="/ajanlatkeres">Ajánlatkérés</Link>
        <button type="button" className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <i aria-hidden="true" /><span>{open ? 'Bezár' : 'Menü'}</span>
        </button>
      </header>

      <div id="menu" className="menu" hidden={!open}>
        <nav aria-label="Teljes menü">
          <Link href="/" onClick={() => setOpen(false)}>Főoldal</Link>
          <Link href="/ajanlatkeres" onClick={() => setOpen(false)}>Ajánlatkérés</Link>
          {services.map((s) => (
            <Link key={s.slug} href={`/${s.slug}`} onClick={() => setOpen(false)}>{s.nav}</Link>
          ))}
        </nav>
        <p>
          <a href={company.phoneHref}>{company.phoneDisplay}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </p>
      </div>
    </>
  )
}
