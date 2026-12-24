import { useQuery } from '@tanstack/react-query'
import { fetchFeaturedProjects } from '../services/projectsService'

/**
 * Los destacados que se muestran en Inicio: todos, sin tope.
 *
 * Antes había un límite de 4. Lo decide `featured` desde /admin y nada más:
 * un tope aquí haría que marcar un proyecto como destacado no tuviera efecto
 * visible, sin que nada lo explique.
 */
export function useFeaturedProjects() {
  return useQuery({
    queryKey: ['projects', 'featured'],
    queryFn: fetchFeaturedProjects,
  })
}
