import { QueryClient } from '@tanstack/react-query'
import { esReintentable } from './errors'

const MAX_REINTENTOS = 2

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      /**
       * Solo se reintentan los fallos de red o de servidor. Los de permisos
       * (RLS), validación o "no existe" no cambian por insistir: reintentarlos
       * solo retrasa el mensaje de error que la persona necesita ver.
       */
      retry: (intentos, error) => intentos < MAX_REINTENTOS && esReintentable(error),
      staleTime: 60_000,
    },
  },
})
