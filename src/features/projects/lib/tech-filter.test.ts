import { describe, expect, it } from 'vitest'
import { alternar, contarProyectos, filtrarPorTecnologia, resumenSeleccion } from './tech-filter'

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
