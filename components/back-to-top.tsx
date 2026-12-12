'use client'

import { useEffect, useState } from 'react'
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config'
import { UI_COPY } from '@/lib/i18n/ui'

export function BackToTop({ lang = DEFAULT_LOCALE }: { lang?: Locale }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(false)
  const ui = UI_COPY[lang].backToTop

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
      setVisible(window.scrollY > window.innerHeight * 0.8)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="progress" aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />
      <button
        type="button"
        className={visible ? 'to-top is-visible' : 'to-top'}
        aria-label={ui.ariaLabel}
        tabIndex={visible ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>
    </>
  )
}
