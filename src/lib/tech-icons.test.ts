import { describe, expect, it } from 'vitest'
import { CONTRASTE_MINIMO, contraste, iconoDeTecnologia, TECNOLOGIAS_CON_LOGO } from './tech-icons'

describe('contraste', () => {
  it('da 21 entre blanco y negro, y 1 entre un color y sí mismo', () => {
    expect(contraste('ffffff', '000000')).toBeCloseTo(21, 1)
    expect(contraste('47a248', '47a248')).toBeCloseTo(1, 5)
  })

  it('es simétrico: da igual el orden', () => {
    expect(contraste('1f2a44', 'ffffff')).toBeCloseTo(contraste('ffffff', '1f2a44'), 10)
  })
})

describe('iconoDeTecnologia', () => {
  /*
   * La prueba que justifica todo esto. Antes el color del texto salía de un
   * umbral de luminancia, que no predice el contraste: cinco de las trece
   * etiquetas visibles en Inicio bajaban de 4.5, y Tailwind se quedaba en 2.43.
   *
   * Recorre el mapa entero y no una lista escrita a mano, para que un logo
   * añadido mañana entre solo. Si alguno no llega, falla aquí y no en la web.
   */
  it('TODAS las tecnologías con logo llegan al contraste mínimo', () => {
    const malas = TECNOLOGIAS_CON_LOGO.map((nombre) => {
      const icono = iconoDeTecnologia(nombre)
      if (!icono) return { nombre, razon: 0 }
      return {
        nombre,
        razon: Number(contraste(icono.color.slice(1), icono.textColor.slice(1)).toFixed(2)),
      }
    }).filter((t) => t.razon < CONTRASTE_MINIMO)

    expect(malas).toEqual([])
  })

  it('hay logos de sobra para que la prueba signifique algo', () => {
    expect(TECNOLOGIAS_CON_LOGO.length).toBeGreaterThan(15)
  })

  it('devuelve null para una tecnología sin logo', () => {
    expect(iconoDeTecnologia('Cobol')).toBeNull()
  })

  it('da los colores en formato #rrggbb', () => {
    const icono = iconoDeTecnologia('React')
    expect(icono?.color).toMatch(/^#[0-9a-f]{6}$/)
    expect(icono?.textColor).toMatch(/^#[0-9a-f]{6}$/)
  })

  /*
   * Las marcas negras no usan su color real: desaparecerían sobre la tarjeta
   * oscura. Que el neutro siga llegando al mínimo lo cubre la prueba de arriba.
   */
  it('las marcas negras usan el gris neutro, no el negro', () => {
    expect(iconoDeTecnologia('Vercel')?.color).toBe('#3d4759')
  })
})
