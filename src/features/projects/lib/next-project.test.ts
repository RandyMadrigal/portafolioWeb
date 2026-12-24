import { describe, expect, it } from 'vitest'
import { siguienteProyecto } from './next-project'

const PROJECTS = [
  { slug: 'a', featured: true },
  { slug: 'b', featured: false },
  { slug: 'c', featured: true },
]

describe('siguienteProyecto', () => {
  it('recorre los destacados antes que el resto, no el orden del array', () => {
    expect(siguienteProyecto(PROJECTS, 'a')?.slug).toBe('c')
    expect(siguienteProyecto(PROJECTS, 'c')?.slug).toBe('b')
  })

  it('tras el último vuelve al primero, para no dejar un final sin salida', () => {
    expect(siguienteProyecto(PROJECTS, 'b')?.slug).toBe('a')
  })

  it('con un solo proyecto no hay siguiente', () => {
    expect(siguienteProyecto([{ slug: 'a', featured: true }], 'a')).toBeNull()
  })

  it('con la lista vacía tampoco', () => {
    expect(siguienteProyecto([], 'a')).toBeNull()
  })

  it('un slug que no está en la lista devuelve null, no la primera', () => {
    expect(siguienteProyecto(PROJECTS, 'no-existe')).toBeNull()
  })

  it('da la vuelta entera y vuelve al punto de partida', () => {
    let slug = 'a'
    const recorrido = [slug]
    for (let i = 0; i < PROJECTS.length - 1; i += 1) {
      slug = siguienteProyecto(PROJECTS, slug)?.slug ?? ''
      recorrido.push(slug)
    }
    expect(recorrido).toEqual(['a', 'c', 'b'])
    expect(siguienteProyecto(PROJECTS, slug)?.slug).toBe('a')
  })

  it('sin destacados sigue el orden de la lista', () => {
    const sinDestacados = [
      { slug: 'x', featured: false },
      { slug: 'y', featured: false },
    ]
    expect(siguienteProyecto(sinDestacados, 'x')?.slug).toBe('y')
    expect(siguienteProyecto(sinDestacados, 'y')?.slug).toBe('x')
  })
})
