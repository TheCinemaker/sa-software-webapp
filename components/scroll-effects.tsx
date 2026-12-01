'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

// a rögzített fejléc alja: idáig felérve kész a címsor
const HEADER = 90

/** Görgetésre betűről betűre kifehéredő címsor: alul beérve indul, a fejléc alá érve végez. */
export function ScrollHeadline({
  as: Tag = 'h2',
  className = '',
  id,
  children,
}: {
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  id?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      el.style.setProperty('--scroll-p', '1')
      return
    }

    let raf = 0
    const update = () => {
      raf = 0
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const top = rect.top + window.scrollY
      // ami betöltéskor már látszik, a saját helyéről indul
      const start = Math.min(vh, top)
      // az oldal alján lévő címsor nem ér fel a tetejéig: az a görgetés végére készül el
      const end = Math.max(HEADER, top - (document.documentElement.scrollHeight - vh))
      const progress = start > end ? Math.min(1, Math.max(0, (start - rect.top) / (start - end))) : 1
      el.style.setProperty('--scroll-p', progress.toFixed(3))
    }

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <Tag ref={ref} id={id} className={className || undefined}>
      {/* sorközi elem, így a többsoros cím is olvasási sorrendben fehéredik ki */}
      <span className="scroll-lit">{children}</span>
    </Tag>
  )
}

export function Reveal({
  className = '',
  delay = 0,
  children,
}: {
  className?: string
  delay?: number
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${className}`.trim()}
      data-visible={visible ? 'true' : 'false'}
      style={delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  )
}

export type ChapterItem = {
  num: string
  label: string
  title: string
  text: string
  links: [string, string][]
}

export function SystemChapters({ chapters }: { chapters: ChapterItem[] }) {
  const [active, setActive] = useState(0)
  const itemRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const focusY = (window.innerHeight || 800) * 0.42
      let next = 0
      for (let i = 0; i < itemRefs.current.length; i++) {
        const el = itemRefs.current[i]
        if (!el) continue
        if (el.getBoundingClientRect().top <= focusY) next = i
      }
      setActive(next)
    }

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [chapters.length])

  const jumpTo = (index: number) => {
    itemRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <section id="rendszer" className="section chapters-section" aria-labelledby="chapters-heading">
      <div className="wrap chapters-grid">
        <aside className="chapters-aside">
          <div className="chapters-sticky">
            <p className="eyebrow">RENDSZERSZEMLÉLET</p>
            <div className="chapter-numeral" aria-hidden="true">
              {chapters[active]?.num ?? '01'}
            </div>
            <h2 id="chapters-heading" className="chapters-aside-title">
              Négy réteg,<br />egy felelős.
            </h2>
            <ol className="chapters-rail" aria-label="Rendszer rétegei">
              {chapters.map((c, idx) => (
                <li key={c.num}>
                  <button
                    type="button"
                    className={idx === active ? 'is-active' : ''}
                    onClick={() => jumpTo(idx)}
                  >
                    <span className="rail-num">{c.num}</span>
                    <span className="rail-label">{c.label}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <div className="chapters-list">
          {chapters.map((c, idx) => (
            <article
              key={c.num}
              ref={(el) => {
                itemRefs.current[idx] = el
              }}
              className={`chapter-block ${idx === active ? 'is-active' : ''}`}
            >
              <p className="eyebrow">{c.num} · {c.label}</p>
              <ScrollHeadline as="h3">{c.title}</ScrollHeadline>
              <p className="chapter-desc">{c.text}</p>
              <div className="chapter-links">
                {c.links.map(([href, label]) => (
                  <Link key={href} href={href}>
                    <span>{label}</span>
                    <i aria-hidden="true">→</i>
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
