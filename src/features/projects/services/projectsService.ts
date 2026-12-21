import { mapDbError } from '../../../lib/errors'
import { supabase } from '../../../lib/supabase'
import type { Project } from '../types'

/**
 * Único punto de acceso a la tabla `projects`. Revisa el error que devuelve
 * Supabase y lanza un AppError con un mensaje claro: nunca devuelve null en
 * silencio ni deja pasar el error crudo.
 *
 * El filtro por `visible` es redundante con RLS para un visitante anónimo,
 * pero se deja explícito: con sesión de admin la misma consulta traería también
 * los ocultos, y estas funciones son las del sitio público.
 */
function consultaPublica() {
  return supabase.from('projects').select('*').eq('visible', true).order('sort_order')
}

export async function fetchProjects(): Promise<Project[]> {
  const { data, error } = await consultaPublica()
  if (error) throw mapDbError(error)
  return data
}

export async function fetchFeaturedProjects(limit: number): Promise<Project[]> {
  const { data, error } = await consultaPublica().eq('featured', true).limit(limit)
  if (error) throw mapDbError(error)
  return data
}

export async function fetchProjectBySlug(slug: string): Promise<Project> {
  const { data, error } = await consultaPublica().eq('slug', slug).maybeSingle()
  if (error) throw mapDbError(error)
  if (!data) throw mapDbError({ code: 'PGRST116' })
  return data
}
