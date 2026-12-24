import { describe, expect, it } from 'vitest'
import { LIMITE_INICIAL, LOTE, restantes, visiblesTras } from './practice-grid'

describe('visiblesTras', () => {
  it('empieza en el límite inicial', () => {
    expect(visiblesTras(0, 20)).toBe(LIMITE_INICIAL)
  })

  it('crece de lote en lote', () => {
    expect(visiblesTras(1, 20)).toBe(LIMITE_INICIAL + LOTE)
    expect(visiblesTras(3, 20)).toBe(LIMITE_INICIAL + LOTE * 3)
  })

  it('no se pasa del total', () => {
    expect(visiblesTras(99, 7)).toBe(7)
    // Con menos proyectos que el límite inicial se muestran todos.
    expect(visiblesTras(0, 3)).toBe(3)
  })

  it('llega a mostrarlos todos por muchos que haya', () => {
    const total = 31
    let pulsaciones = 0
    while (visiblesTras(pulsaciones, total) < total) pulsaciones += 1
    expect(visiblesTras(pulsaciones, total)).toBe(total)
    // Nunca se queda a uno: el último lote puede ser más corto que `LOTE`.
    expect(restantes(visiblesTras(pulsaciones, total), total)).toBe(0)
  })
})

describe('restantes', () => {
  it('cuenta los que faltan', () => {
    expect(restantes(5, 12)).toBe(7)
  })

  it('es cero cuando ya se ven todos, y nunca negativo', () => {
    expect(restantes(12, 12)).toBe(0)
    expect(restantes(20, 12)).toBe(0)
  })
})
