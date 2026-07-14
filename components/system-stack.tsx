'use client'

import { useEffect, useRef, useState } from 'react'
import { Cable, Camera, CloudCog, Code2, Radio } from 'lucide-react'

const layers = [
  { label: 'SOFTWARE', title: 'Az intelligencia', text: 'Egyedi rendszerek és automatizációk.', icon: Code2 },
  { label: 'NETWORK', title: 'Az idegrendszer', text: 'Optika, réz és professzionális Wi-Fi.', icon: Cable },
  { label: 'SECURITY', title: 'A védelem', text: 'Kamerák és kontrollált hozzáférés.', icon: Camera },
  { label: 'OPERATIONS', title: 'A folytonosság', text: 'Távoli felügyelet, mindig elérhetően.', icon: CloudCog },
]

export function SystemStack() {
  const sectionRef = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    let frame = 0
    const update = () => {
      const rect = section.getBoundingClientRect()
      const distance = section.offsetHeight - window.innerHeight
      setProgress(Math.min(1, Math.max(0, -rect.top / Math.max(distance, 1))))
      frame = 0
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const active = Math.min(3, Math.floor(progress * 4))
  const assembly = Math.min(1, progress * 1.22)

  return (
    <section ref={sectionRef} className="system-stack" aria-label="A teljes rendszer rétegei">
      <div className="stack-sticky">
        <div className="stack-copy">
          <p className="section-kicker">EGY ÖKOSZISZTÉMA</p>
          <h2>Nem eszközöket.<br /><span>Rendszert építünk.</span></h2>
          <div className="stack-descriptions" aria-live="polite">
            {layers.map((layer, index) => (
              <div key={layer.label} className={index === active ? 'stack-description is-active' : 'stack-description'}>
                <span>0{index + 1} / {layer.label}</span>
                <strong>{layer.title}</strong>
                <p>{layer.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="stack-stage" aria-hidden="true">
          <div className="stack-halo" style={{ opacity: .12 + assembly * .38, transform: `scale(${.72 + assembly * .28})` }} />
          {layers.map((layer, index) => {
            const Icon = layer.icon
            const revealAt = index * .16
            const local = Math.min(1, Math.max(0, (progress - revealAt) / .22))
            const spread = (index - 1.5) * (7.2 - assembly * 5.2)
            return (
              <div
                key={layer.label}
                className={index <= active ? 'stack-layer is-active' : 'stack-layer'}
                style={{
                  opacity: local,
                  transform: `translate3d(0, ${spread}rem, ${index * 2}px) scale(${.94 + local * .06})`,
                }}
              >
                <span>0{index + 1}</span><Icon /><strong>{layer.label}</strong>
              </div>
            )
          })}
          <div className="stack-core" style={{ opacity: Math.max(0, (progress - .72) * 4) }}><Radio /><span>SA CORE</span></div>
          <div className="stack-scan" style={{ transform: `translateY(${progress * 26 - 5}rem)` }} />
        </div>
        <p className="stack-caption">SCROLL TO ASSEMBLE <span>{String(Math.round(progress * 100)).padStart(3, '0')}%</span></p>
      </div>
    </section>
  )
}
