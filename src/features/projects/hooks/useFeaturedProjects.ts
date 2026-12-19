import { useQuery } from '@tanstack/react-query'
import { FEATURED_PROJECTS_FIXTURE } from '../data/featuredProjectsFixture'
import type { Project } from '../types'

const FEATURED_PROJECTS_LIMIT = 4

/**
 * TEMPORAL: usa FEATURED_PROJECTS_FIXTURE porque Supabase todavía no existe.
 * Cuando esté listo, esta queryFn se reemplaza por una llamada al servicio
 * real en features/projects/services/ (lanza AppError en vez de resolver
 * directo); la forma del hook (useQuery con esta queryKey) no cambia.
 */
function fetchFeaturedProjects(): Promise<Project[]> {
  const featured = FEATURED_PROJECTS_FIXTURE.filter(
    (project) => project.featured && project.visible,
  )
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, FEATURED_PROJECTS_LIMIT)

  return Promise.resolve(featured)
}

export function useFeaturedProjects() {
  return useQuery({
    queryKey: ['featured-projects'],
    queryFn: fetchFeaturedProjects,
  })
}
