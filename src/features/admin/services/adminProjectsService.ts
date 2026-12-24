import { mapDbError } from '../../../lib/errors'
import { supabase } from '../../../lib/supabase'
import type { Project, ProjectInsert, ProjectUpdate } from '../../../types/project'

/**
 * Acceso a `projects` desde el panel.
 *
 * Se separa del servicio público por una diferencia que importa: aquí NO se
 * filtra por `visible`, porque el panel tiene que ver y gestionar también los
 * ocultos. Quien decide si eso está permitido es RLS, no este archivo: con
 * sesión de admin devuelve todo, y sin ella devuelve solo los visibles.
 */

export async function fetchAllProjects(): Promise<Project[]> {
  const { data, error } = await supabase.from('projects').select('*').order('sort_order')
  if (error) throw mapDbError(error)
  return data
}

export async function fetchProjectById(id: string): Promise<Project> {
  const { data, error } = await supabase.from('projects').select('*').eq('id', id).maybeSingle()
  if (error) throw mapDbError(error)
  if (!data) throw mapDbError({ code: 'PGRST116' })
  return data
}

export async function createProject(nuevo: ProjectInsert): Promise<Project> {
  const { data, error } = await supabase.from('projects').insert(nuevo).select().single()
  if (error) throw mapDbError(error)
  return data
}

export async function updateProject(id: string, cambios: ProjectUpdate): Promise<Project> {
  const { data, error } = await supabase
    .from('projects')
    .update(cambios)
    .eq('id', id)
    .select()
    .single()
  if (error) throw mapDbError(error)
  return data
}

export async function deleteProject(id: string): Promise<void> {
  const { error } = await supabase.from('projects').delete().eq('id', id)
  if (error) throw mapDbError(error)
}

/**
 * Reordena en una sola operación atómica. Recibe TODOS los ids en el orden
 * deseado; la función de Postgres valida que no falte ni sobre ninguno.
 */
export async function reorderProjects(ids: string[]): Promise<void> {
  const { error } = await supabase.rpc('reordenar_proyectos', { ids })
  if (error) throw mapDbError(error)
}
