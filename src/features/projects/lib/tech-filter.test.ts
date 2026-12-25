import { describe, expect, it } from 'vitest'
import {
  MAX_OPCIONES_FILTRO,
  alternar,
  contarProyectos,
  filtrarPorTecnologia,
  opcionesDeFiltro,
  resumenSeleccion,
} from './tech-filter'

const PROJECTS = [
  { slug: 'a', technologies: ['React', 'Express'] },
  { slug: 'b', technologies: ['HTML'] },
  { slug: 'c', technologies: ['react'] },
]

const slugs = (seleccion: string[]) =>
  filtrarPorTecnologia(PROJECTS, seleccion).map((project) => project.slug)

describe('filtrarPorTecnologia', () => {
  it('sin selección devuelve todos', () => {
    expect(slugs([])).toEqual(['a', 'b', 'c'])
  })

  it('no distingue mayúsculas, porque las etiquetas las escribe admin', () => {
    expect(slugs(['React'])).toEqual(['a', 'c'])
  })

  it('con varias, basta con que el proyecto use una', () => {
    expect(slugs(['HTML', 'Express'])).toEqual(['a', 'b'])
  })

  it('una tecnología que nadie usa no deja ninguno', () => {
    expect(slugs(['Rust'])).toEqual([])
  })

  it('no modifica el array que recibe', () => {
    const original = [...PROJECTS]
    filtrarPorTecnologia(PROJECTS, ['React'])
    expect(PROJECTS).toEqual(original)
  })
})

describe('alternar', () => {
  it('añade la que no estaba y quita la que sí', () => {
    expect(alternar([], 'React')).toEqual(['React'])
    expect(alternar(['React', 'Express'], 'React')).toEqual(['Express'])
  })

  it('devuelve un array nuevo, nunca el mismo', () => {
    const seleccion = ['React']
    expect(alternar(seleccion, 'Express')).not.toBe(seleccion)
  })
})

describe('resumenSeleccion', () => {
  it('resume lo que dice el botón del filtro', () => {
    expect(resumenSeleccion([])).toBe('Todas')
    expect(resumenSeleccion(['React'])).toBe('React')
    expect(resumenSeleccion(['React', 'Express'])).toBe('React y 1 más')
    expect(resumenSeleccion(['React', 'Express', 'MongoDB'])).toBe('React y 2 más')
  })
})

describe('contarProyectos', () => {
  it('usa el singular solo con uno', () => {
    expect(contarProyectos(0)).toBe('0 proyectos')
    expect(contarProyectos(1)).toBe('1 proyecto')
    expect(contarProyectos(2)).toBe('2 proyectos')
  })
})

describe('opcionesDeFiltro', () => {
  const proyecto = (...technologies: string[]) => ({ technologies })

  it('ordena por número de proyectos, de más a menos', () => {
    const opciones = opcionesDeFiltro([
      proyecto('Express'),
      proyecto('React', 'Express'),
      proyecto('React'),
      proyecto('React'),
    ])
    expect(opciones).toEqual(['React', 'Express'])
  })

  it('deja fuera lo que no sirve para filtrar: HTML, CSS y dónde se despliega', () => {
    const opciones = opcionesDeFiltro([proyecto('HTML', 'CSS', 'Vercel', 'Render', 'React')])
    expect(opciones).toEqual(['React'])
  })

  it('corta en el máximo, para que el hueco del esqueleto no dependa de los datos', () => {
    const muchas = Array.from({ length: 20 }, (_, i) => proyecto(`Tec${i}`))
    expect(opcionesDeFiltro(muchas)).toHaveLength(MAX_OPCIONES_FILTRO)
    expect(opcionesDeFiltro(muchas, 3)).toHaveLength(3)
  })

  it('con el mismo número de proyectos, ordena alfabéticamente para no bailar entre renders', () => {
    expect(opcionesDeFiltro([proyecto('Zod', 'Astro', 'Mongo')])).toEqual(['Astro', 'Mongo', 'Zod'])
  })

  it('cuenta una sola vez por proyecto aunque cambie la capitalización', () => {
    const opciones = opcionesDeFiltro([proyecto('React'), proyecto('react'), proyecto('Vite')])
    expect(opciones).toEqual(['React', 'Vite'])
  })

  it('sin proyectos no ofrece nada, en vez de reventar', () => {
    expect(opcionesDeFiltro([])).toEqual([])
  })
})
