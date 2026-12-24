import { describe, expect, it } from 'vitest'
import { buildFlowLine, flowProgress, readingY } from './flow-line'

const STOPS = [
  { x: 200, y: 40 },
  { x: 0, y: 700 },
  { x: 0, y: 2000 },
  { x: 380, y: 2500 },
]

describe('buildFlowLine', () => {
  it('une el primer punto con el último y abre una rama por cada intermedio', () => {
    const line = buildFlowLine(STOPS, -36)
    expect(line?.path.startsWith('M 190 40')).toBe(true)
    expect(line?.path.endsWith('L 370 2500')).toBe(true)
    expect(line?.branches.map((branch) => branch.y)).toEqual([700, 2000])
  })

  it('no dibuja nada con menos de dos puntos', () => {
    expect(buildFlowLine([], -36)).toBeNull()
    expect(buildFlowLine(STOPS.slice(0, 1), -36)).toBeNull()
  })

  it('no dibuja nada si los dos puntos están casi a la misma altura', () => {
    // Por debajo de dos esquinas no cabe ni la curva de entrada: el trazo
    // saldría al revés.
    expect(
      buildFlowLine(
        [
          { x: 200, y: 100 },
          { x: 200, y: 120 },
        ],
        -36,
      ),
    ).toBeNull()
  })
})

describe('avance de la línea', () => {
  const line = buildFlowLine(STOPS, -36)!

  it('se queda entre 0 y 1', () => {
    expect(flowProgress(-500, line)).toBe(0)
    expect(flowProgress(9999, line)).toBe(1)
  })

  it.each([600, 900, 2000])('llega al final de la página con %i px de alto', (viewportHeight) => {
    const maxScroll = 3000 - viewportHeight
    const y = readingY({ scrolled: maxScroll, maxScroll, viewportHeight, containerTop: 118 })
    expect(flowProgress(y, line)).toBe(1)
  })

  it('no ha empezado al abrir la página', () => {
    const y = readingY({ scrolled: 0, maxScroll: 2400, viewportHeight: 600, containerTop: 118 })
    expect(flowProgress(y, line)).toBeLessThan(0.2)
  })
})
