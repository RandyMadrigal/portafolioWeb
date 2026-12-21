import { createClient } from '@supabase/supabase-js'
import type { Database } from '../types/database'
import { ENV } from './env'

/**
 * El único sitio del proyecto que crea el cliente de Supabase. Ningún
 * componente ni página lo importa: el acceso a datos pasa por los services/
 * de cada feature y se expone con hooks de TanStack Query.
 */
export const supabase = createClient<Database>(
  ENV.VITE_SUPABASE_URL,
  ENV.VITE_SUPABASE_PUBLISHABLE_KEY,
)
