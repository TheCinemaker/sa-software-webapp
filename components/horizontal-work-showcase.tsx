'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Locale } from '@/lib/i18n/config'
import { HOME_COPY } from '@/lib/i18n/home'

export function HorizontalWorkShowcase({ lang }: { lang: Locale }) {
  const work = HOME_COPY[lang].work
  const projects = work.projects
  const count = projects.length

  const runwayRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])

  const [activeIndex, setActiveIndex] = useState(0)
  const [isPinnedMode, setIsPinnedMode] = useState(false)
  const maxTranslateRef = useRef(0)

  useEffect(() => {
    const runway = runwayRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    const progressEl = progressRef.current
    if (!runway || !viewport || !track) return

    const desktopQuery = window.matchMedia('(min-width: 900px)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    // telefonon is a görgetés viszi a kártyákat; fekvő (alacsony) kijelzőn nem férne ki, ott kézzel lapozható
    const isPinned = () => !motionQuery.matches && (desktopQuery.matches || window.innerHeight >= 560)

    const measure = () => {
      const pinned = isPinned()
      setIsPinnedMode(pinned)
      // a stílus ettől függ, ezért még a szélesség mérése előtt kell beállítani
      runway.parentElement?.toggleAttribute('data-pinned', pinned)
      if (pinned) viewport.scrollLeft = 0

      if (!pinned) {
        maxTranslateRef.current = 0
        runway.style.height = ''
        track.style.transform = ''
        return
      }

      const maxTranslate = Math.max(0, track.scrollWidth - viewport.clientWidth)
      maxTranslateRef.current = maxTranslate
      runway.style.height = `${window.innerHeight + maxTranslate}px`
    }

    const updatePinnedScroll = () => {
      raf = 0
      if (!isPinned()) return

      const maxTranslate = maxTranslateRef.current
      const rect = runway.getBoundingClientRect()
      const scrolled = Math.min(Math.max(0, -rect.top), maxTranslate)
      const ratio = maxTranslate > 0 ? scrolled / maxTranslate : 0

      // egész kártyára ugrik, hogy megálláskor sose látsszon két fél csempe
      const step = count > 1 ? maxTranslate / (count - 1) : 0
      const snapped = step > 0 ? Math.round(scrolled / step) * step : 0
      track.style.transform = `translate3d(${-snapped}px, 0, 0)`
      if (progressEl) {
        progressEl.style.transform = `scaleX(${Math.max(0.08, ratio)})`
      }

      const nextIndex = Math.min(
        count - 1,
        Math.max(0, Math.round(ratio * (count - 1))),
      )
      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex))
    }

    // Egy mozdulat = egy kártya. A telefon lendülete és a görgő különben több
    // kártyát is átugrana, ezért a rögzített szakaszon belül mi léptetünk.
    let gestureScroll = false // ujj vagy görgő mozgatja az oldalt (nem link vagy gomb)
    let lastY = window.scrollY
    let touch: { x: number; y: number; own: boolean | null } | null = null
    let wheelAt = 0
    let wheelSize = 0
    let steppedAt = 0

    const zone = () => {
      const max = maxTranslateRef.current
      if (!isPinned() || count < 2 || max <= 0) return null
      const top = runway.getBoundingClientRect().top + window.scrollY
      const step = max / (count - 1)
      const offset = window.scrollY - top
      return { top, step, offset, index: Math.round(offset / step), inside: offset > -2 && offset < max + 2 }
    }
    const goTo = (z: { top: number; step: number }, index: number) => {
      window.scrollTo({ top: Math.ceil(z.top + index * z.step), behavior: 'instant' })
    }
    // az első kártyán felfelé és az utolsón lefelé az oldal megy tovább
    const leaves = (z: { index: number }, dir: number) =>
      (dir < 0 && z.index <= 0) || (dir > 0 && z.index >= count - 1)

    const onWheel = (e: WheelEvent) => {
      gestureScroll = true
      const z = zone()
      if (!z || !z.inside || e.ctrlKey || !e.deltaY) return
      const dir = Math.sign(e.deltaY)
      const now = performance.now()
      const size = Math.abs(e.deltaY)
      // új mozdulat: szünet volt, új lökés jött, vagy egérgörgő kattan tovább
      const fresh = now - wheelAt > 180 || size > wheelSize * 1.5 || size >= 100
      wheelAt = now
      wheelSize = size
      if (now - steppedAt < 900) { e.preventDefault(); return }
      if (leaves(z, dir)) return
      e.preventDefault()
      if (!fresh) return
      steppedAt = now
      goTo(z, z.index + dir)
    }

    const onTouchStart = (e: TouchEvent) => {
      gestureScroll = false
      touch = e.touches.length === 1
        ? { x: e.touches[0].clientX, y: e.touches[0].clientY, own: null }
        : null
    }
    const onTouchMove = (e: TouchEvent) => {
      gestureScroll = true
      const z = zone()
      if (!touch || !z || !z.inside) return
      const dx = touch.x - e.touches[0].clientX
      const dy = touch.y - e.touches[0].clientY
      if (touch.own === null) {
        const d = Math.abs(dx) > Math.abs(dy) ? dx : dy
        if (!d) return
        touch.own = !leaves(z, Math.sign(d))
      }
      if (touch.own && e.cancelable) e.preventDefault()
    }
    const onTouchEnd = (e: TouchEvent) => {
      const t = touch
      touch = null
      const z = zone()
      if (!t?.own || !z) return
      const dx = t.x - e.changedTouches[0].clientX
      const dy = t.y - e.changedTouches[0].clientY
      const d = Math.abs(dx) > Math.abs(dy) ? dx : dy
      if (Math.abs(d) < 30) return
      goTo(z, Math.min(count - 1, Math.max(0, z.index + Math.sign(d))))
    }
    const onClick = () => { gestureScroll = false }

    // ha lendülettel érkezik valaki, az első (alulról az utolsó) kártyánál megáll
    const catchEntry = () => {
      const z = zone()
      const previous = lastY
      lastY = window.scrollY
      if (!z || !gestureScroll) return
      const max = z.step * (count - 1)
      if (previous < z.top && z.offset > z.step * 0.5) goTo(z, 0)
      else if (previous > z.top + max && z.offset < max - z.step * 0.5) goTo(z, count - 1)
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('click', onClick, true)

    const onWindowScroll = () => {
      catchEntry()
      if (!raf) raf = window.requestAnimationFrame(updatePinnedScroll)
    }

    const onMobileScroll = () => {
      if (isPinned()) return
      const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth)
      const ratio = Math.min(1, Math.max(0, viewport.scrollLeft / maxScroll))
      if (progressEl) {
        progressEl.style.transform = `scaleX(${Math.max(0.08, ratio)})`
      }
      const nextIndex = Math.min(
        count - 1,
        Math.max(0, Math.round(ratio * (count - 1))),
      )
      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex))
    }

    const handleResize = () => {
      measure()
      updatePinnedScroll()
    }

    handleResize()

    const ro = new ResizeObserver(handleResize)
    ro.observe(viewport)
    ro.observe(track)

    window.addEventListener('scroll', onWindowScroll, { passive: true })
    window.addEventListener('resize', handleResize)
    viewport.addEventListener('scroll', onMobileScroll, { passive: true })
    desktopQuery.addEventListener('change', handleResize)
    motionQuery.addEventListener('change', handleResize)

    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', onWindowScroll)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('click', onClick, true)
      window.removeEventListener('resize', handleResize)
      viewport.removeEventListener('scroll', onMobileScroll)
      desktopQuery.removeEventListener('change', handleResize)
      motionQuery.removeEventListener('change', handleResize)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [count])

  const jumpToProject = useCallback(
    (index: number) => {
      const clamped = Math.min(count - 1, Math.max(0, index))
      const runway = runwayRef.current
      const viewport = viewportRef.current
      const card = cardRefs.current[clamped]

      if (isPinnedMode && runway) {
        const runwayTop = runway.getBoundingClientRect().top + window.scrollY
        const maxTranslate = maxTranslateRef.current
        const targetOffset = count > 1 ? (clamped / (count - 1)) * maxTranslate : 0
        window.scrollTo({
          top: runwayTop + targetOffset,
          behavior: 'smooth',
        })
        return
      }

      if (viewport && card) {
        viewport.scrollTo({
          left: Math.max(0, card.offsetLeft - 20),
          behavior: 'smooth',
        })
      }
    },
    [count, isPinnedMode],
  )

  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <section id="referenciak" className="hw-section" aria-labelledby="hw-title">
      <div className="hw-runway" ref={runwayRef}>
        <div className="hw-sticky">
          <div className="hw-head wrap">
            <div className="hw-head-copy">
              <p className="ql-kicker">{work.kicker}</p>
              <h2 id="hw-title">
                {work.title} <em>{work.titleAccent}</em>
              </h2>
              <p className="hw-lead">{work.lead}</p>
            </div>

            <div className="hw-controls">
              <div className="hw-counter" aria-live="polite">
                <strong>{pad(activeIndex + 1)}</strong>
                <span>/ {pad(count)}</span>
              </div>

              <div
                className="hw-progress"
                role="progressbar"
                aria-label={work.progressAria}
                aria-valuemin={1}
                aria-valuemax={count}
                aria-valuenow={activeIndex + 1}
              >
                <span ref={progressRef} />
              </div>

              <div className="hw-arrows">
                <button
                  type="button"
                  onClick={() => jumpToProject(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label={work.prevAria}
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => jumpToProject(activeIndex + 1)}
                  disabled={activeIndex === count - 1}
                  aria-label={work.nextAria}
                >
                  →
                </button>
              </div>
            </div>
          </div>

          <div className="hw-viewport" ref={viewportRef}>
            <div className="hw-track" ref={trackRef}>
              {projects.map((project, idx) => (
                <article
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el
                  }}
                  className={idx === activeIndex ? 'hw-card is-active' : 'hw-card'}
                >
                  <div className="hw-card-stage">
                    <div className="hw-browser">
                      <div className="hw-browser-bar">
                        <span className="hw-browser-dots" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="hw-browser-domain">{project.domain}</span>
                        <span className="hw-browser-label">{work.desktopLabel}</span>
                      </div>
                      <div className="hw-browser-screen">
                        <Image
                          src={project.desktop}
                          alt={`${project.name} – ${work.desktopLabel}`}
                          fill
                          sizes="(max-width: 900px) 84vw, 48vw"
                        />
                      </div>
                    </div>

                    {project.mobile && (
                      <div className="hw-mobile-frame" aria-hidden="true">
                        <div className="hw-mobile-screen">
                          <Image
                            src={project.mobile}
                            alt=""
                            fill
                            sizes="(max-width: 900px) 28vw, 14vw"
                          />
                        </div>
                      </div>
                    )}

                    {project.stat && (
                      <div className="hw-stat-pill">
                        <strong>{project.stat.value}</strong>
                        <span>{project.stat.label}</span>
                      </div>
                    )}

                    {project.kioskBadge && (
                      <div className="hw-kiosk-pill">{project.kioskBadge}</div>
                    )}
                  </div>

                  <div className="hw-card-body">
                    <div className="hw-card-meta">
                      <span>
                        {project.number} / {pad(count)}
                      </span>
                      <span>{project.type}</span>
                    </div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <ul className="hw-facts">
                      {project.facts.map((fact) => (
                        <li key={fact}>{fact}</li>
                      ))}
                    </ul>
                    <div className="hw-card-foot">
                      <div className="hw-tags">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <a
                        className="hw-live-link"
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>{work.openLive}</span>
                        <i aria-hidden="true">↗</i>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="hw-foot wrap">
            <div className="hw-dots" role="tablist" aria-label={work.progressAria}>
              {projects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={work.dotAria(project.name)}
                  className={idx === activeIndex ? 'is-active' : ''}
                  onClick={() => jumpToProject(idx)}
                >
                  <span>{project.number}</span>
                  <em>{project.name}</em>
                </button>
              ))}
            </div>
            <span className="hw-hint">{work.scrollHint}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
