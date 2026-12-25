import { esFiltrable } from '../../../lib/technologies'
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
 * panel: un proyecto etiquetado "react" no debe quedar fuera del filtro
 * "React". Las opciones salen hoy de los propios proyectos (ver
 * [opcionesDeFiltro]), pero la comparación laxa se queda: cuesta nada y cubre
 * una fila que entre sin normalizar.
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

/**
 * Las tecnologías que se ofrecen como filtro, sacadas de los propios
 * proyectos: las [MAX_OPCIONES_FILTRO] más usadas.
 *
 * Antes eran cuatro escritas a mano en profile.ts, de las 23 que usan los
 * proyectos: Vite (7 proyectos), Tailwind (6) y JavaScript (6) no se podían
 * filtrar, pero MongoDB (2) sí. Y la lista no se enteraba de un stack nuevo
 * hasta que alguien se acordara de editarla.
 *
 * El número es fijo, no un umbral de frecuencia, por dos razones: el hueco que
 * reserva el esqueleto no puede depender de los datos, y una columna de
 * casillas de alto variable descuadra el rombo que tiene al lado.
 *
 * Empate de frecuencia: manda el alfabético. Es arbitrario, pero es estable,
 * que es lo que importa para que las casillas no bailen entre renders.
 */
export const MAX_OPCIONES_FILTRO = 8

export function opcionesDeFiltro<T extends Pick<Project, 'technologies'>>(
  projects: T[],
  max = MAX_OPCIONES_FILTRO,
): string[] {
  const cuenta = new Map<string, { nombre: string; total: number }>()

  for (const project of projects) {
    for (const tech of project.technologies) {
      if (!esFiltrable(tech)) continue
      const clave = tech.toLowerCase()
      const previo = cuenta.get(clave)
      if (previo) previo.total += 1
      else cuenta.set(clave, { nombre: tech, total: 1 })
    }
  }

  return [...cuenta.values()]
    .sort((a, b) => b.total - a.total || a.nombre.localeCompare(b.nombre))
    .slice(0, max)
    .map((entrada) => entrada.nombre)
}
