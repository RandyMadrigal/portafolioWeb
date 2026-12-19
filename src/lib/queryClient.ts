import { QueryClient } from '@tanstack/react-query'

/**
 * `retry: 2` es temporal: cuando exista el servicio real de Supabase y
 * AppError/mapDbError (ver "Manejo de errores por capas"), esto
 * debe excluir errores de permisos (42501) y de validación (23505/23514).
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 60_000,
    },
  },
})
