'use client'

import Image from 'next/image'
import { useEffect, useState, type KeyboardEvent } from 'react'
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config'
import { HOME_COPY } from '@/lib/i18n/home'
import { UI_COPY } from '@/lib/i18n/ui'

export function WorkSwitcher({ lang = DEFAULT_LOCALE }: { lang?: Locale }) {
  const ui = UI_COPY[lang].workSwitcher
  const projects = HOME_COPY[lang].work.projects.filter((p) => p.mobile)

  const [active, setActive] = useState(projects[0]?.id ?? '')
  const [viewMode, setViewMode] = useState<'web' | 'kiosk'>('web')

  useEffect(() => {
    const open = (hash: string) => {
      const id = hash.slice(1)
      if (!projects.some((p) => p.id === id)) return false
      setActive(id)
      setViewMode('web')
      document.getElementById(`panel-${id}`)?.closest('section')?.scrollIntoView()
      return true
    }
    const onClick = (event: MouseEvent) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return
      const link = (event.target as Element).closest('a[href^="#"]')
      const hash = link?.getAttribute('href')
      if (hash && open(hash)) {
        event.preventDefault()
        window.history.replaceState(null, '', hash)
      }
    }
    const onHashChange = () => open(window.location.hash)
    const initial = window.setTimeout(onHashChange, 100)
    document.addEventListener('click', onClick)
    window.addEventListener('hashchange', onHashChange)
    return () => {
      window.clearTimeout(initial)
      document.removeEventListener('click', onClick)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [projects])

  const selectProject = (id: string) => {
    setActive(id)
    setViewMode('web')
  }

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    event.preventDefault()
    const next = projects[(index + step + projects.length) % projects.length]
    selectProject(next.id)
    document.getElementById(`tab-${next.id}`)?.focus()
  }

  return (
    <div className="work">
      <div className="work-tabs" role="tablist" aria-label={ui.tablistAria}>
        {projects.map((p, i) => (
          <button
            key={p.id}
            id={`tab-${p.id}`}
            type="button"
            role="tab"
            aria-selected={active === p.id}
            aria-controls={`panel-${p.id}`}
            tabIndex={active === p.id ? 0 : -1}
            onClick={() => selectProject(p.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <strong>{p.name}</strong>
            <span>{p.type}</span>
          </button>
        ))}
      </div>

      {projects.map((p) => {
        const hasKiosk = Boolean(p.kioskBadge)
        const showKiosk = hasKiosk && viewMode === 'kiosk'
        return (
          <article
            key={p.id}
            id={`panel-${p.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${p.id}`}
            className="work-panel"
            hidden={active !== p.id}
          >
            <div className="work-visual">
              <div className="work-toolbar">
                <span className="work-domain">{p.domain}</span>
                {hasKiosk && (
                  <div className="work-view-toggle" role="group" aria-label={ui.viewGroupAria}>
                    <button
                      type="button"
                      aria-pressed={viewMode === 'web'}
                      onClick={() => setViewMode('web')}
                    >
                      {ui.webViewLabel}
                    </button>
                    <button
                      type="button"
                      aria-pressed={viewMode === 'kiosk'}
                      onClick={() => setViewMode('kiosk')}
                    >
                      {p.kioskBadge ?? ui.kioskLabel}
                    </button>
                  </div>
                )}
              </div>

              {showKiosk ? (
                <div className="work-kiosk-stage">
                  <figure className="shot-frame shot-kiosk">
                    <div className="shot-bar">
                      <span>KIOSK · 1080×1920</span>
                    </div>
                    <Image
                      src="/work/kiosk.webp"
                      alt={`${p.name}: ${ui.kioskLabel}`}
                      width={1080}
                      height={1920}
                      sizes="(max-width: 900px) 70vw, 24vw"
                    />
                  </figure>
                </div>
              ) : (
                <div className="work-gallery">
                  <figure className="shot-frame shot-desktop">
                    <div className="shot-bar">
                      <span>{ui.desktopLabel}</span>
                      <span>{p.domain}</span>
                    </div>
                    <Image
                      src={p.desktop}
                      alt={`${p.name} – ${ui.desktopLabel}`}
                      width={1440}
                      height={900}
                      sizes="(max-width: 900px) 100vw, 48vw"
                    />
                  </figure>
                  {p.mobile && (
                    <figure className="shot-frame shot-mobile">
                      <div className="shot-bar">
                        <span>{ui.mobileLabel}</span>
                      </div>
                      <Image
                        src={p.mobile}
                        alt={`${p.name} – ${ui.mobileLabel}`}
                        width={780}
                        height={1688}
                        sizes="(max-width: 900px) 40vw, 16vw"
                      />
                    </figure>
                  )}
                </div>
              )}
            </div>

            <div className="work-info">
              <p className="work-lead">{p.description}</p>
              <ul>
                {p.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              {p.stat && (
                <p className="work-stat">
                  <strong>{p.stat.value}</strong>
                  <span>{p.stat.label}</span>
                </p>
              )}
              <a className="btn" href={p.url} target="_blank" rel="noreferrer">
                <span>{ui.openLive}</span>
                <i aria-hidden="true">↗</i>
              </a>
            </div>
          </article>
        )
      })}
    </div>
  )
}
