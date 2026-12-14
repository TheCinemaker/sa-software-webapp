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

    const onWindowScroll = () => {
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
