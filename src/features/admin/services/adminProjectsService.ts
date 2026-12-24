import { mapDbError } from '../../../lib/errors'
import { supabase } from '../../../lib/supabase'
import type { Project, ProjectInsert, ProjectUpdate } from '../../../types/project'
import { deleteProjectImage } from './storageService'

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

/**
 * Borra el proyecto y, después, su imagen del bucket.
 *
 * Ese orden a propósito: si fallara al revés, quedaría un proyecto apuntando a
 * una imagen que ya no existe. Así, en el peor caso queda un archivo suelto.
 *
 * El fallo al borrar la imagen no se lanza: el proyecto ya está borrado, que es
 * lo que pidió el usuario, y un error ahí diría que no se borró. Se registra
 * para poder limpiarlo a mano.
 */
export async function deleteProject(id: string): Promise<void> {
  const { data: proyecto } = await supabase
    .from('projects')
    .select('image_path')
    .eq('id', id)
    .maybeSingle()

  const { error } = await supabase.from('projects').delete().eq('id', id)
  if (error) throw mapDbError(error)

  if (proyecto?.image_path) {
    try {
      await deleteProjectImage(proyecto.image_path)
    } catch (fallo) {
      console.error(
        `Se borró el proyecto pero quedó su imagen en el bucket: ${proyecto.image_path}`,
        fallo,
      )
    }
  }
}

/**
 * Reordena en una sola operación atómica. Recibe TODOS los ids en el orden
 * deseado; la función de Postgres valida que no falte ni sobre ninguno.
 */
export async function reorderProjects(ids: string[]): Promise<void> {
  const { error } = await supabase.rpc('reordenar_proyectos', { ids })
  if (error) throw mapDbError(error)
}
