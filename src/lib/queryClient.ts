import { QueryClient } from '@tanstack/react-query'
import { esReintentable } from './errors'

/*
 * Un solo reintento, y corto. Con dos y el retardo que trae TanStack por
 * defecto, el mensaje de error tardaba **24,2 segundos** en aparecer
 * (cronometrado con las peticiones fallando): todo ese rato el visitante ve
 * un esqueleto y concluye que el sitio no funciona.
 *
 * Un reintento sigue cubriendo el caso que importa, el fallo de red puntual,
 * sin convertir una caída en una espera eterna.
 */
const MAX_REINTENTOS = 1
const RETARDO_REINTENTO_MS = 800

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      /**
       * Solo se reintentan los fallos de red o de servidor. Los de permisos
       * (RLS), validación o "no existe" no cambian por insistir: reintentarlos
       * solo retrasa el mensaje de error que la persona necesita ver.
       */
      retry: (intentos, error) => intentos < MAX_REINTENTOS && esReintentable(error),
      retryDelay: RETARDO_REINTENTO_MS,
      staleTime: 60_000,
    },
  },
})
