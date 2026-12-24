import { useQuery } from '@tanstack/react-query'
import { fetchProjectBySlug } from '../services/projectsService'

/** Un proyecto visible por su slug, para la página de detalle. */
export function useProject(slug: string | undefined) {
  return useQuery({
    queryKey: ['projects', 'slug', slug],
    queryFn: () => fetchProjectBySlug(slug ?? ''),
    enabled: Boolean(slug),
  })
}
