// A basic-screen.tsx képernyője: a betűk és a program rajza képpontonként.

export const WIDTH = 320
export const HEIGHT = 200

/** [x, y, világít-e] */
export type Step = [number, number, boolean]

// a Commodore karakter-ROM 8×8-as jelei, soronként egy bájt (csak a képernyőn szereplő jelek)
const GLYPHS: Record<string, string> = {
  ' ': '0000000000000000',
  '.': '0000000000181800',
  ',': '0000000000181830',
  '"': '6666660000000000',
  '$': '183E603C067C1800',
  '-': '0000007E00000000',
  '=': '00007E007E000000',
  '0': '3C666E7666663C00',
  '1': '1818381818187E00',
  '2': '3C66060C30607E00',
  '3': '3C66061C06663C00',
  '4': '060E1E667F060600',
  '5': '7E607C0606663C00',
  '6': '3C66607C66663C00',
  '7': '7E660C1818181800',
  '8': '3C66663C66663C00',
  '9': '3C66663E06663C00',
  A: '183C667E66666600',
  B: '7C66667C66667C00',
  C: '3C66606060663C00',
  D: '786C6666666C7800',
  E: '7E60607860607E00',
  F: '7E60607860606000',
  G: '3C66606E66663C00',
  H: '6666667E66666600',
  I: '3C18181818183C00',
  K: '666C7870786C6600',
  L: '6060606060607E00',
  M: '63777F6B63636300',
  N: '66767E7E6E666600',
  O: '3C66666666663C00',
  P: '7C66667C60606000',
  R: '7C66667C786C6600',
  S: '3C66603C06663C00',
  T: '7E18181818181800',
  U: '6666666666663C00',
  V: '66666666663C1800',
  W: '6363636B7F776300',
  X: '66663C183C666600',
  Y: '6666663C18181800',
}

const bytes = (letter: string) => Array.from({ length: 8 }, (_, row) => parseInt(GLYPHS[letter].slice(row * 2, row * 2 + 2), 16))

/** Szöveges képernyő SVG-útvonalként, karakterenként 8 egység. A függőleges vonalak fél képponttal vékonyabbak az eredetinél. */
export function textPath(lines: string[], rowHeight: number) {
  let path = ''
  lines.forEach((text, row) => {
    ;[...text].forEach((letter, column) => {
      bytes(letter).forEach((bits, dy) => {
        // az egymás melletti világító képpontok egy téglalapba kerülnek
        for (const run of bits.toString(2).padStart(8, '0').matchAll(/1+/g)) {
          const width = run[0].length - 0.5
          path += `M${column * 8 + run.index} ${row * rowHeight + dy}h${width}v1h-${width}z`
        }
      })
    })
  })
  return path
}

export function drawingSteps(): Step[] {
  const steps: Step[] = []

  // DRAW: szakasz Bresenham-algoritmussal
  const line = (x: number, y: number, x2: number, y2: number) => {
    const dx = Math.abs(x2 - x)
    const dy = -Math.abs(y2 - y)
    const sx = x < x2 ? 1 : -1
    const sy = y < y2 ? 1 : -1
    let error = dx + dy
    for (;;) {
      steps.push([x, y, true])
      if (x === x2 && y === y2) return
      const twice = 2 * error
      if (twice >= dy) { error += dy; x += sx }
      if (twice <= dx) { error += dx; y += sy }
    }
  }

  const box = (x1: number, y1: number, x2: number, y2: number) => {
    line(x1, y1, x2, y1)
    line(x2, y1, x2, y2)
    line(x2, y2, x1, y2)
    line(x1, y2, x1, y1)
  }

  // CIRCLE: a BASIC 3.5 kétfokonként húzott szakaszokból rakja össze, felülről, az óramutató szerint
  const circle = (cx: number, cy: number, r: number) => {
    const point = (degrees: number) => {
      const a = (degrees * Math.PI) / 180
      return [Math.round(cx + r * Math.sin(a)), Math.round(cy - r * Math.cos(a))]
    }
    for (let d = 0; d < 360; d += 2) {
      const [x1, y1] = point(d)
      const [x2, y2] = point(d + 2)
      line(x1, y1, x2, y2)
    }
  }

  // CHAR: a teljes 8×8-as karakterhelyet felülírja, a háttérpontokat is
  const char = (column: number, row: number, text: string) => {
    ;[...text].forEach((letter, i) => {
      bytes(letter).forEach((bits, dy) => {
        for (let dx = 0; dx < 8; dx++) steps.push([(column + i) * 8 + dx, row * 8 + dy, Boolean(bits & (0x80 >> dx))])
      })
    })
  }

  box(20, 20, 300, 180)
  for (let r = 10; r <= 80; r += 10) circle(160, 100, r)
  for (let x = 20; x <= 300; x += 20) line(x, 20, 320 - x, 180)
  char(12, 22, 'COMMODORE 16')
  char(12, 23, 'BASIC V3.5')

  return steps
}
