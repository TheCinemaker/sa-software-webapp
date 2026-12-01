import { Press_Start_2P } from 'next/font/google'
import type { CSSProperties } from 'react'

const pixel = Press_Start_2P({ subsets: ['latin'], weight: '400', display: 'swap' })

// BASIC 3.5 (Commodore 16), osztott grafikus képernyő: fent a rajz, lent a program.
// A koordináták egyeznek az SVG-vel, tehát a program tényleg azt rajzolja, ami látszik.
const lines: [string, number][] = [
  ['10 GRAPHIC 2,1', 0.4],
  ['20 COLOR 1,7,3', 1.1],
  ['30 CIRCLE 1,100,80,56', 1.8],
  ['40 BOX 1,175,28,280,133', 2.7],
  ['RUN', 3.8],
  ['READY.', 6.4],
]

const timing = (delay: number, chars?: number) => ({ '--d': `${delay}s`, ...(chars ? { '--n': chars } : {}) }) as CSSProperties

export function BasicScreen() {
  return (
    <figure className="c16">
      <div className={`c16-screen ${pixel.className}`} role="img" aria-label="Commodore BASIC program, amely egy kört és egy négyzetet rajzol a képernyőre">
        <svg viewBox="0 0 320 160" aria-hidden="true">
          <circle cx="100" cy="80" r="56" pathLength={1} style={timing(4.3)} />
          <rect x="175" y="28" width="105" height="105" pathLength={1} style={timing(5.3)} />
        </svg>
        <div className="c16-code" aria-hidden="true">
          {lines.map(([text, delay]) => (
            <span key={text} style={timing(delay, text.length)}>{text}</span>
          ))}
          <i className="c16-cursor" style={timing(6.8)} />
        </div>
      </div>
      <figcaption>BASIC 3.5 · Commodore 16 · körök, négyzetek, színek</figcaption>
    </figure>
  )
}
