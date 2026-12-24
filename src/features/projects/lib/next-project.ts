import type { Project } from '../../../types/project'

/**
 * El proyecto que sigue, en el mismo orden en que se ven en /proyectos:
 * primero los destacados y después el resto. Tras el último vuelve al primero,
 * para que nunca haya un final sin salida.
 *
 * Devuelve null si no hay otro al que ir.
 */
export function siguienteProyecto<T extends Pick<Project, 'slug' | 'featured'>>(
  projects: T[],
  slug: string,
): T | null {
  const orden = [
    ...projects.filter((project) => project.featured),
    ...projects.filter((project) => !project.featured),
  ]
  const actual = orden.findIndex((project) => project.slug === slug)
  if (actual === -1 || orden.length < 2) return null
  return orden[(actual + 1) % orden.length] ?? null
}
