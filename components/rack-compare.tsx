'use client'

import Image from 'next/image'
import { useState, type CSSProperties } from 'react'

/** Előtte–utána csúszka: a két fotó azonos nézetre van vágva. */
export function RackCompare() {
  const [position, setPosition] = useState(50)

  return (
    <figure className="compare" style={{ '--pos': `${position}%` } as CSSProperties}>
      <Image src="/terep/rack-utana.jpg" alt="Utána: rendezett, kötegelt kábelezésű rackszekrény" width={413} height={690} sizes="(max-width: 960px) 92vw, 27rem" />
      <div className="compare-before">
        <Image src="/terep/rack-elotte.jpg" alt="Előtte: kusza, lelógó patch kábelekkel teli rackszekrény" width={413} height={690} sizes="(max-width: 960px) 92vw, 27rem" />
      </div>
      <span className="compare-tag compare-tag-before" aria-hidden="true">Előtte</span>
      <span className="compare-tag compare-tag-after" aria-hidden="true">Utána</span>
      <i className="compare-line" aria-hidden="true"><b>‹ ›</b></i>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Előtte és utána kép összehasonlítása"
        aria-valuetext={`${position} százalék az előtte képből`}
      />
    </figure>
  )
}
