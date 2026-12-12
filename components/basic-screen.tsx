'use client'

import { useEffect, useRef, useState } from 'react'
import { drawingSteps, HEIGHT, textPath, WIDTH } from './c16-picture'

const PROGRAM = [
  '10 GRAPHIC 1,1',
  '20 COLOR 0,1',
  '30 COLOR 1,7,7',
  '40 COLOR 4,6,7',
  '50 BOX 1,20,20,300,180',
  '60 FOR R=10 TO 80 STEP 10',
  '70 CIRCLE 1,160,100,R',
  '80 NEXT R',
  '90 FOR X=20 TO 300 STEP 20',
  '100 DRAW 1,X,20 TO 320-X,180',
  '110 NEXT X',
  '120 CHAR 1,12,22,"COMMODORE 16"',
  '130 CHAR 1,12,23,"BASIC V3.5"',
  '140 GETKEY A$',
  '150 GRAPHIC 0',
]
const HEADER = [' COMMODORE BASIC V3.5 12277 BYTES FREE', '', 'READY.']
const TYPED = [...PROGRAM, 'RUN']
const KEYSTROKES = TYPED.reduce((sum, line) => sum + line.length + 1, 0)
const ROW = 11
const FOREGROUND = '#8f9bff'
const DRAWING_MS = 6000

type Phase = 'typing' | 'picture' | 'list'

function typedLines(keys: number) {
  const lines: string[] = []
  for (const line of TYPED) {
    if (keys <= 0) break
    lines.push(line.slice(0, keys))
    keys -= line.length + 1
  }
  return lines
}

export function BasicScreen({
  caption = 'Minden itt kezdődött!',
  ariaLabel = 'Commodore 16 BASIC program, amely keretet, koncentrikus köröket, egy ponton átmenő vonalakat és a Commodore 16 feliratot rajzolja ki',
}: {
  caption?: string
  ariaLabel?: string
}) {
  const [phase, setPhase] = useState<Phase>('typing')
  const [keys, setKeys] = useState(0)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (phase !== 'typing') return
    const timer =
      keys < KEYSTROKES
        ? window.setTimeout(() => setKeys(keys + 1), keys ? 22 : 400)
        : window.setTimeout(() => setPhase('picture'), 2000)
    return () => window.clearTimeout(timer)
  }, [phase, keys])

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    if (phase !== 'picture' || !ctx) return
    const steps = drawingSteps()
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ctx.clearRect(0, 0, WIDTH, HEIGHT)
    ctx.fillStyle = FOREGROUND
    let done = 0
    let start: number | undefined
    let frame = 0
    const draw = (now: number) => {
      start ??= now
      const target = still
        ? steps.length
        : Math.min(steps.length, Math.ceil(((now - start) / DRAWING_MS) * steps.length))
      for (; done < target; done++) {
        const [x, y, on] = steps[done]
        if (on) ctx.fillRect(x, y, 1, 1)
        else ctx.clearRect(x, y, 1, 1)
      }
      if (done < steps.length) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [phase])

  const toggle = () => setPhase(phase === 'picture' ? 'list' : 'picture')
  const screen = [...HEADER, ...(phase === 'typing' ? typedLines(keys) : [...TYPED, '', 'READY.'])]

  return (
    <figure className="c16">
      <div className="c16-screen" onClick={toggle}>
        <div className="c16-display" role="img" aria-label={ariaLabel}>
          <canvas
            ref={canvas}
            width={WIDTH}
            height={HEIGHT}
            className={phase === 'picture' ? undefined : 'c16-off'}
          />
          <svg
            viewBox="0 0 400 250"
            className={phase === 'picture' ? 'c16-off' : undefined}
            aria-hidden="true"
          >
            <path d={textPath(screen, ROW)} />
            {phase === 'list' && (
              <rect className="c16-cursor" x="0" y={screen.length * ROW} width="8" height="8" />
            )}
          </svg>
        </div>
      </div>
      <figcaption>
        {caption}
        <button type="button" onClick={toggle}>
          {phase === 'picture' ? 'LIST' : 'RUN'}
        </button>
      </figcaption>
    </figure>
  )
}
