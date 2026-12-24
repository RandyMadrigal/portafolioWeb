import type { Project } from '../../../types/project'

export interface Contadores {
  visibles: number
  ocultos: number
  destacados: number
}

export function contar(proyectos: Project[]): Contadores {
  return {
    visibles: proyectos.filter((p) => p.visible).length,
    ocultos: proyectos.filter((p) => !p.visible).length,
    destacados: proyectos.filter((p) => p.featured).length,
  }
}

export type Direccion = 'arriba' | 'abajo'

/**
 * Orden nuevo de TODOS los ids tras mover un proyecto una posición dentro de
 * los visibles. Devuelve null si ya está en el extremo.
 *
 * Mueve dentro de los visibles pero devuelve la lista completa porque el RPC
 * la exige entera, y `sort_order` es global: intercambiar las dos posiciones
 * en la lista total deja a los ocultos en su sitio y cambia solo lo que se ve.
 */
export function moverEntreVisibles(
  proyectos: Project[],
  id: string,
  direccion: Direccion,
): string[] | null {
  const visibles = proyectos.filter((proyecto) => proyecto.visible)
  const desde = visibles.findIndex((proyecto) => proyecto.id === id)
  if (desde === -1) return null

  const hasta = direccion === 'arriba' ? desde - 1 : desde + 1
  const vecino = visibles[hasta]
  if (!vecino) return null

  const ids = proyectos.map((proyecto) => proyecto.id)
  const posicionA = ids.indexOf(id)
  const posicionB = ids.indexOf(vecino.id)
  ids[posicionA] = vecino.id
  ids[posicionB] = id

  return ids
}
