'use client'

import Image from 'next/image'
import { useState, type CSSProperties } from 'react'
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config'
import { UI_COPY } from '@/lib/i18n/ui'

/** Előtte–utána csúszka: a két fotó azonos nézetre van vágva. */
export function RackCompare({ lang = DEFAULT_LOCALE }: { lang?: Locale }) {
  const [position, setPosition] = useState(50)
  const ui = UI_COPY[lang].rackCompare

  return (
    <figure className="compare" style={{ '--pos': `${position}%` } as CSSProperties}>
      <Image
        src="/terep/rack-utana.webp"
        alt={ui.afterAlt}
        width={413}
        height={690}
        sizes="(max-width: 960px) 92vw, 27rem"
      />
      <div className="compare-before">
        <Image
          src="/terep/rack-elotte.webp"
          alt={ui.beforeAlt}
          width={413}
          height={690}
          sizes="(max-width: 960px) 92vw, 27rem"
        />
      </div>
      <span className="compare-tag compare-tag-before" aria-hidden="true">
        {ui.before}
      </span>
      <span className="compare-tag compare-tag-after" aria-hidden="true">
        {ui.after}
      </span>
      <i className="compare-line" aria-hidden="true">
        <b>‹ ›</b>
      </i>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={ui.ariaLabel}
        aria-valuetext={ui.ariaValueText(position)}
      />
    </figure>
  )
}
