'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { SystemScene } from './scene/system-scene'

const stations = ['Rendszer', 'Kábel', 'Jel', 'Kód', 'Automatizálás']

export function Journey({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    let scene: SystemScene | undefined
    let disposed = false
    let visible = true
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const chapters = Array.from(root.querySelectorAll<HTMLElement>('[data-chapter]'))

    // A görgetési pozícióból 0..4 közötti állomásérték lesz.
    const progress = () => {
      const y = -root.getBoundingClientRect().top
      let value = 0
      for (let i = 0; i < chapters.length - 1; i++) {
        const from = chapters[i].offsetTop
        const to = chapters[i + 1].offsetTop
        if (y >= from) value = i + Math.min(1, (y - from) / Math.max(1, to - from))
      }
      return value
    }
    const onScroll = () => {
      const value = progress()
      scene?.setProgress(value)
      setActive(Math.round(value))
      if (reducedMotion) scene?.resize()
    }
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') scene?.setPointer(event.clientX / window.innerWidth - 0.5, event.clientY / window.innerHeight - 0.5)
    }
    const run = () => scene?.setRunning(visible && !document.hidden && !reducedMotion)
    const resize = () => scene?.resize()

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      run()
    })
    observer.observe(root)

    import('./scene/system-scene')
      .then(({ createSystemScene }) => {
        if (disposed) return
        scene = createSystemScene(canvas, { reducedMotion, onReady: () => setReady(true) })
        onScroll()
        run()
      })
      .catch((error) => console.warn('A 3D jelenet nem indult el, marad az állókép.', error))

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.addEventListener('visibilitychange', run)
    return () => {
      disposed = true
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', run)
      scene?.dispose()
    }
  }, [])

  const goTo = (index: number) => {
    const chapter = rootRef.current?.querySelectorAll<HTMLElement>('[data-chapter]')[index]
    chapter?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div ref={rootRef} className="journey">
      <div className={ready ? 'stage is-ready' : 'stage'} aria-hidden="true">
        <div className="stage-poster" />
        <canvas ref={canvasRef} />
        <div className="stage-shade" />
        <ol className="rail">
          {stations.map((name, i) => (
            <li key={name}>
              <button type="button" tabIndex={-1} className={i === active ? 'is-active' : ''} onClick={() => goTo(i)}>
                <span>{name}</span><i />
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="chapters">{children}</div>
    </div>
  )
}
