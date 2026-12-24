import { describe, expect, it } from 'vitest'
import type { Project } from '../../../types/project'
import { contar, moverEntreVisibles } from './reordenar'

/**
 * El caso delicado es mover con proyectos ocultos intercalados: las flechas
 * solo existen entre los visibles, pero el RPC exige la lista COMPLETA de
 * ids. Un fallo aquí no revienta nada, solo deja el orden del sitio mal, y
 * eso se descubre semanas después.
 */

function proyecto(id: string, visible: boolean, featured = false): Project {
  return {
    id,
    name: id,
    slug: id,
    summary: null,
    description: 'x',
    repo: 'x',
    demo: null,
    technologies: ['React'],
    image_path: null,
    flow: null,
    pseudocode: null,
    demo_mode: 'enlace',
    featured,
    visible,
    sort_order: 0,
    created_at: '',
    updated_at: '',
  }
}

describe('moverEntreVisibles', () => {
  const soloVisibles = [proyecto('a', true), proyecto('b', true), proyecto('c', true)]

  it('intercambia con el de arriba', () => {
    expect(moverEntreVisibles(soloVisibles, 'b', 'arriba')).toEqual(['b', 'a', 'c'])
  })

  it('intercambia con el de abajo', () => {
    expect(moverEntreVisibles(soloVisibles, 'b', 'abajo')).toEqual(['a', 'c', 'b'])
  })

  it('devuelve null en los extremos, que es cuando la flecha va deshabilitada', () => {
    expect(moverEntreVisibles(soloVisibles, 'a', 'arriba')).toBeNull()
    expect(moverEntreVisibles(soloVisibles, 'c', 'abajo')).toBeNull()
  })

  it('devuelve null si el proyecto no está entre los visibles', () => {
    const lista = [proyecto('a', true), proyecto('oculto', false)]
    expect(moverEntreVisibles(lista, 'oculto', 'arriba')).toBeNull()
    expect(moverEntreVisibles(lista, 'inexistente', 'abajo')).toBeNull()
  })

  describe('con ocultos intercalados', () => {
    // visibles: a, c, e · ocultos: b, d
    const mezclada = [
      proyecto('a', true),
      proyecto('b', false),
      proyecto('c', true),
      proyecto('d', false),
      proyecto('e', true),
    ]

    it('salta por encima del oculto y lo deja en su sitio', () => {
      // c sube: cambia con a, que es su vecino VISIBLE, no con b.
      expect(moverEntreVisibles(mezclada, 'c', 'arriba')).toEqual(['c', 'b', 'a', 'd', 'e'])
    })

    it('baja saltando el oculto siguiente', () => {
      expect(moverEntreVisibles(mezclada, 'c', 'abajo')).toEqual(['a', 'b', 'e', 'd', 'c'])
    })

    it('el orden resultante de los visibles es el esperado', () => {
      const ids = moverEntreVisibles(mezclada, 'e', 'arriba') ?? []
      const porId = new Map(mezclada.map((p) => [p.id, p]))
      const visiblesEnOrden = ids.filter((id) => porId.get(id)?.visible)
      expect(visiblesEnOrden).toEqual(['a', 'e', 'c'])
    })

    it('nunca pierde ni duplica ids, que es lo que el RPC rechaza', () => {
      for (const id of ['a', 'c', 'e']) {
        for (const direccion of ['arriba', 'abajo'] as const) {
          const ids = moverEntreVisibles(mezclada, id, direccion)
          if (!ids) continue
          expect(ids).toHaveLength(mezclada.length)
          expect(new Set(ids).size).toBe(mezclada.length)
        }
      }
    })
  })

  it('no modifica la lista que recibe', () => {
    const original = [proyecto('a', true), proyecto('b', true)]
    const copia = original.map((p) => p.id)
    moverEntreVisibles(original, 'b', 'arriba')
    expect(original.map((p) => p.id)).toEqual(copia)
  })
})

describe('contar', () => {
  it('cuenta visibles, ocultos y destacados', () => {
    const lista = [
      proyecto('a', true, true),
      proyecto('b', true, false),
      proyecto('c', false, true),
    ]
    expect(contar(lista)).toEqual({ visibles: 2, ocultos: 1, destacados: 2 })
  })

  it('con la lista vacía devuelve ceros', () => {
    expect(contar([])).toEqual({ visibles: 0, ocultos: 0, destacados: 0 })
  })
})
