'use client'

import { useState } from 'react'

// Sematikus alaprajz: ugyanaz a ház előtte és utána.
const rooms = [
  { x: 20, y: 20, w: 220, h: 150, name: 'NAPPALI' },
  { x: 240, y: 20, w: 180, h: 150, name: 'KONYHA' },
  { x: 420, y: 20, w: 200, h: 150, name: 'DOLGOZÓ' },
  { x: 20, y: 170, w: 180, h: 150, name: 'HÁLÓ' },
  { x: 200, y: 170, w: 220, h: 150, name: 'GYEREKSZOBA' },
  { x: 420, y: 170, w: 200, h: 150, name: 'TERASZ' },
]

const before = {
  router: { x: 70, y: 90 },
  nodes: [
    { x: 300, y: 110, name: 'Otthon_EXT' },
    { x: 530, y: 80, name: 'Otthon_EXT_EXT' },
    { x: 140, y: 250, name: 'TP_5G_plus' },
    { x: 470, y: 260, name: 'Otthon2' },
  ],
  links: 'M70 90 Q190 40 300 110 T530 80 M70 90 Q60 200 140 250 M300 110 Q420 150 470 260',
}

const after = {
  hub: { x: 70, y: 90 },
  nodes: [
    { x: 150, y: 100 },
    { x: 510, y: 100 },
    { x: 310, y: 250 },
  ],
  links: 'M70 90 H150 M70 90 V45 H510 V100 M70 90 V200 H310 V250',
}

export function NetworkCompare() {
  const [done, setDone] = useState(true)

  return (
    <div className="plan">
      <div className="plan-toggle" role="group" aria-label="Állapot váltása">
        <button type="button" aria-pressed={!done} onClick={() => setDone(false)}>Előtte</button>
        <button type="button" aria-pressed={done} onClick={() => setDone(true)}>Utána</button>
      </div>

      <svg viewBox="0 0 640 340" role="img" aria-label={done ? 'Utána: központilag kezelt TP-Link Omada hozzáférési pontok, egy hálózatnév' : 'Előtte: egymásra láncolt jelerősítők, több hálózatnév'}>
        {rooms.map((r) => (
          <g key={r.name}>
            <rect className="plan-room" x={r.x} y={r.y} width={r.w} height={r.h} />
            <text className="plan-room-name" x={r.x + 10} y={r.y + r.h - 10}>{r.name}</text>
          </g>
        ))}

        {done ? (
          <g className="plan-after">
            <path className="plan-link" d={after.links} />
            {after.nodes.map((n) => (
              <g key={`${n.x}-${n.y}`} transform={`translate(${n.x} ${n.y})`}>
                <rect className="plan-cover" x="-70" y="-62" width="140" height="124" />
                <rect className="plan-node" x="-11" y="-11" width="22" height="22" />
                <text className="plan-label" y="30">Otthon</text>
              </g>
            ))}
            <g transform={`translate(${after.hub.x} ${after.hub.y})`}>
              <rect className="plan-hub" x="-28" y="-13" width="56" height="26" />
              <text className="plan-hub-text" y="4">OMADA</text>
            </g>
          </g>
        ) : (
          <g className="plan-before">
            <path className="plan-link" d={before.links} />
            {before.nodes.map((n) => (
              <g key={n.name} transform={`translate(${n.x} ${n.y})`}>
                <path className="plan-node" d="M0 -13 L13 11 L-13 11 Z" />
                <text className="plan-label" y="28">{n.name}</text>
              </g>
            ))}
            <g transform={`translate(${before.router.x} ${before.router.y})`}>
              <rect className="plan-hub" x="-28" y="-13" width="56" height="26" />
              <text className="plan-hub-text" y="4">ROUTER</text>
            </g>
          </g>
        )}
      </svg>

      <p className="plan-status" aria-live="polite">
        <i className={done ? 'led led-ok' : 'led led-bad'} />
        {done ? 'Egy hálózatnév, egy központi felület, minden pont egyben kezelve.' : 'Láncba fűzött jelerősítők, több hálózatnév, senki sem látja át.'}
      </p>
      <p className="plan-note">Sematikus ábra.</p>
    </div>
  )
}
