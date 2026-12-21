import { useQuery } from '@tanstack/react-query'
import { fetchFeaturedProjects } from '../services/projectsService'

const FEATURED_PROJECTS_LIMIT = 4

/** Los destacados que se muestran en Inicio. */
export function useFeaturedProjects() {
  return useQuery({
    queryKey: ['projects', 'featured', FEATURED_PROJECTS_LIMIT],
    queryFn: () => fetchFeaturedProjects(FEATURED_PROJECTS_LIMIT),
  })
}
