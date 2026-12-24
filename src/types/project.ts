import type { Database } from './database'

/**
 * Los tipos de la tabla `projects`, derivados de lo que genera la Supabase
 * CLI. Viven aquí y no dentro de una feature porque los usan tanto el sitio
 * público como el panel, y una feature no importa de otra.
 */
type Tabla = Database['public']['Tables']['projects']

export type Project = Tabla['Row']
export type ProjectInsert = Tabla['Insert']
export type ProjectUpdate = Tabla['Update']
