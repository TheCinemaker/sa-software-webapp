'use client'

import { useEffect, useRef, useState } from 'react'

const words = 'A kódtól a kábelig. Minden réteg összehangolva.'.split(' ')
const scenes = [
  ['01 / SOFTWARE', 'Az üzleti logika.'],
  ['02 / INFRASTRUCTURE', 'A stabil fizikai alap.'],
  ['03 / OPERATIONS', 'Folyamatos felügyelet.'],
]

export function ScrollStory() {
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

  const activeWord = Math.floor(progress * (words.length + 2))
  const scene = Math.min(2, Math.floor(progress * 3))

  return (
    <section ref={sectionRef} className="scroll-story" aria-label="Integrált technológiai megoldások">
      <div className="story-sticky">
        <div className="story-ambient" style={{ opacity: 0.1 + progress * 0.4 }} aria-hidden="true" />
        <div className="story-topology" style={{ transform: `translate3d(${progress * 3}rem, ${(progress - .5) * -2}rem, 0) scale(${.9 + progress * .1})` }} aria-hidden="true">
          <i className="topology-orbit orbit-one" /><i className="topology-orbit orbit-two" />
          {[0, 1, 2, 3, 4].map((node) => <span key={node} className={`topology-node topology-node-${node + 1}`} />)}
          <b className="topology-core">SA</b>
        </div>
        <div className="story-copy">
          <p className="story-kicker">EGY PARTNER · TELJES RENDSZER</p>
          <h2 className="story-title" aria-label={words.join(' ')}>
            {words.map((word, index) => (
              <span key={`${word}-${index}`} className={index <= activeWord ? 'is-lit' : ''}>{word}{' '}</span>
            ))}
          </h2>
          <div className="story-scenes" aria-live="polite">
            {scenes.map(([label, title], index) => (
              <div key={label} className={scene === index ? 'story-scene is-active' : 'story-scene'}>
                <span>{label}</span><strong>{title}</strong>
              </div>
            ))}
          </div>
        </div>
        <div className="story-progress" aria-hidden="true"><i style={{ transform: `scaleX(${progress})` }} /></div>
        <p className="story-index">0{scene + 1}</p>
      </div>
    </section>
  )
}
