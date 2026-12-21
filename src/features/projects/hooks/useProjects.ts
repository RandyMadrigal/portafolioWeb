import { useQuery } from '@tanstack/react-query'
import { fetchProjects } from '../services/projectsService'

/** Todos los proyectos visibles, en orden: la lista completa de /proyectos. */
export function useProjects() {
  return useQuery({
    queryKey: ['projects'],
    queryFn: fetchProjects,
  })
}
