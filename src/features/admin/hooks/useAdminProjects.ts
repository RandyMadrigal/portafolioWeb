import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { ProjectInsert, ProjectUpdate } from '../../../types/project'
import {
  createProject,
  deleteProject,
  fetchAllProjects,
  reorderProjects,
  updateProject,
} from '../services/adminProjectsService'

/**
 * Clave con prefijo compartido: al invalidar ['projects'] caen también la
 * lista pública y los destacados de Inicio, así que un cambio en el panel se
 * ve en el sitio sin recargar nada.
 */
const CLAVE_ADMIN = ['projects', 'admin'] as const

export function useAdminProjects() {
  return useQuery({
    queryKey: CLAVE_ADMIN,
    queryFn: fetchAllProjects,
  })
}

/** Invalida todo lo que cuelga de ['projects'] tras cada cambio. */
function useInvalidarProyectos() {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: ['projects'] })
}

export function useCreateProject() {
  const invalidar = useInvalidarProyectos()
  return useMutation({
    mutationFn: (nuevo: ProjectInsert) => createProject(nuevo),
    onSuccess: invalidar,
  })
}

export function useUpdateProject() {
  const invalidar = useInvalidarProyectos()
  return useMutation({
    mutationFn: ({ id, cambios }: { id: string; cambios: ProjectUpdate }) =>
      updateProject(id, cambios),
    onSuccess: invalidar,
  })
}

export function useDeleteProject() {
  const invalidar = useInvalidarProyectos()
  return useMutation({
    mutationFn: (id: string) => deleteProject(id),
    onSuccess: invalidar,
  })
}

export function useReorderProjects() {
  const invalidar = useInvalidarProyectos()
  return useMutation({
    mutationFn: (ids: string[]) => reorderProjects(ids),
    onSuccess: invalidar,
  })
}
