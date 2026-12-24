import { describe, expect, it } from 'vitest'
import { fijaAlturaDeFila } from './fila-mas-alta'

/** Qué índices marca la regla, para leer el resultado de un vistazo. */
function marcados(total: number, columnas: number, primeraSola = false): number[] {
  return Array.from({ length: total }, (_, i) => i).filter((i) =>
    fijaAlturaDeFila(i, columnas, primeraSola),
  )
}

describe('fijaAlturaDeFila', () => {
  /*
   * Lo que de verdad protege este archivo: con los tres destacados de hoy, la
   * regla tiene que dar exactamente lo que estaba escrito a mano (`index !== 2`,
   * o sea 0 y 1). Si no coincidiera, el cambio alteraría un esqueleto que ya
   * estaba medido a 0 px de salto.
   */
  it('reproduce el reparto que había a mano con tres destacados', () => {
    expect(marcados(3, 2, true)).toEqual([0, 1])
  })

  it('con dos columnas y la primera sola, va marcando filas de dos', () => {
    // Filas: [0] [1,2] [3,4] → marca 0, 1 y 3.
    expect(marcados(5, 2, true)).toEqual([0, 1, 3])
  })

  it('con un número par no hay destacada y las filas son de dos', () => {
    // Filas: [0,1] [2,3] → marca 0 y 2.
    expect(marcados(4, 2)).toEqual([0, 2])
  })

  it('con tres columnas marca una de cada tres', () => {
    expect(marcados(7, 3)).toEqual([0, 3, 6])
  })

  it('con una sola columna cada tarjeta es su propia fila', () => {
    expect(marcados(4, 1)).toEqual([0, 1, 2, 3])
  })

  it('no se rompe con listas vacías ni con cero columnas', () => {
    expect(marcados(0, 2)).toEqual([])
    expect(fijaAlturaDeFila(0, 0)).toBe(true)
  })
})
