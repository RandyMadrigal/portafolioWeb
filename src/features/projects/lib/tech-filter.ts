import type { Project } from '../../../types/project'

/** Añade la tecnología a la selección, o la quita si ya estaba. */
export function alternar(seleccion: string[], tech: string): string[] {
  return seleccion.includes(tech) ? seleccion.filter((item) => item !== tech) : [...seleccion, tech]
}

/**
 * Los proyectos que usan alguna de las tecnologías elegidas. Sin ninguna
 * elegida, todos.
 *
 * Se compara en minúsculas porque las tecnologías las escribe admin en el
 * panel y las opciones del filtro están fijas en profile.ts: un proyecto
 * etiquetado "react" no debe quedar fuera del filtro "React".
 */
export function filtrarPorTecnologia<T extends Pick<Project, 'technologies'>>(
  projects: T[],
  seleccion: string[],
): T[] {
  if (seleccion.length === 0) return projects
  const elegidas = seleccion.map((tech) => tech.toLowerCase())
  return projects.filter((project) =>
    project.technologies.some((tech) => elegidas.includes(tech.toLowerCase())),
  )
}

/** Lo que dice el botón del filtro: "Todas", "React" o "React y 2 más". */
export function resumenSeleccion(seleccion: string[]): string {
  const [primera, ...resto] = seleccion
  if (primera === undefined) return 'Todas'
  return resto.length === 0 ? primera : `${primera} y ${resto.length} más`
}

export function contarProyectos(cuantos: number): string {
  return `${cuantos} ${cuantos === 1 ? 'proyecto' : 'proyectos'}`
}
