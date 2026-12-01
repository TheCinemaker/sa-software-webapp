'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { company } from '@/lib/company'
import { services } from '@/lib/services'

const primary = ['szoftverfejlesztes', 'webalkalmazasok', 'halozati-megoldasok', 'rolunk']

const link = (slug: string) => ({ href: `/${slug}`, label: services.find((s) => s.slug === slug)!.nav })
const menu = [
  { title: 'Szoftver', links: ['szoftverfejlesztes', 'webalkalmazasok', 'berelheto-weboldal', 'automatizalas'].map(link) },
  { title: 'Infrastruktúra', links: ['halozati-megoldasok', 'wifi-rendszerek', 'kamerarendszerek'].map(link) },
  { title: 'SA Software', links: [{ href: '/', label: 'Főoldal' }, link('rolunk')] },
]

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
          <span>Software</span>
        </Link>
        <nav className="header-nav" aria-label="Fő navigáció">
          {services.filter((s) => primary.includes(s.slug)).map((s) => (
            <Link key={s.slug} href={`/${s.slug}`} aria-current={pathname === `/${s.slug}` ? 'page' : undefined}>{s.nav}</Link>
          ))}
        </nav>
        <Link className="header-quote" href="/ajanlatkeres">Ajánlatkérés</Link>
        <button type="button" className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <i aria-hidden="true" /><span>{open ? 'Bezár' : 'Menü'}</span>
        </button>
      </header>

      <div className="menu-backdrop" hidden={!open} onClick={() => setOpen(false)} />
      <div id="menu" className="menu" hidden={!open}>
        <nav className="menu-grid wrap" aria-label="Teljes menü">
          {menu.map((group) => (
            <div key={group.title} className="menu-group">
              <p>{group.title}</p>
              <ul>
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} aria-current={pathname === l.href ? 'page' : undefined} onClick={() => setOpen(false)}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="menu-foot wrap">
          <Link href="/ajanlatkeres" className="menu-quote" onClick={() => setOpen(false)}>Ajánlatkérés <i aria-hidden="true">→</i></Link>
          <Link href="/impresszum" onClick={() => setOpen(false)}>Impresszum</Link>
        </div>
      </div>
    </>
  )
}
