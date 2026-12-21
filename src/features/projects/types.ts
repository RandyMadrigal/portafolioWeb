import type { Database } from '../../types/database'

/**
 * La fila de la tabla `projects`, tal como la genera la Supabase CLI.
 * No se redefine a mano: si cambia la migración, se regeneran los tipos y
 * TypeScript señala todo lo que haya que ajustar.
 */
export type Project = Database['public']['Tables']['projects']['Row']
