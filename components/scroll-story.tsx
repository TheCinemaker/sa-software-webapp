'use client'

import { useEffect, useRef, useState } from 'react'

const words = 'A kódtól a kábelig. Minden réteg összehangolva.'.split(' ')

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
      const next = Math.min(1, Math.max(0, -rect.top / Math.max(distance, 1)))
      setProgress(next)
      frame = 0
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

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
        <div className="story-ambient" style={{ opacity: 0.12 + progress * 0.35 }} aria-hidden="true" />
        <p className="story-kicker">EGY PARTNER · TELJES RENDSZER</p>
        <h2 className="story-title" aria-label={words.join(' ')}>
          {words.map((word, index) => (
            <span key={`${word}-${index}`} className={index <= activeWord ? 'is-lit' : ''}>{word}{' '}</span>
          ))}
        </h2>
        <div className="story-scenes" aria-live="polite">
          <div className={scene === 0 ? 'story-scene is-active' : 'story-scene'}>
            <span>01 / SOFTWARE</span><strong>Az üzleti logika.</strong>
          </div>
          <div className={scene === 1 ? 'story-scene is-active' : 'story-scene'}>
            <span>02 / INFRASTRUCTURE</span><strong>A stabil fizikai alap.</strong>
          </div>
          <div className={scene === 2 ? 'story-scene is-active' : 'story-scene'}>
            <span>03 / OPERATIONS</span><strong>Folyamatos felügyelet.</strong>
          </div>
        </div>
        <div className="story-progress" aria-hidden="true"><i style={{ transform: `scaleX(${progress})` }} /></div>
        <p className="story-index">0{scene + 1}</p>
      </div>
    </section>
  )
}
