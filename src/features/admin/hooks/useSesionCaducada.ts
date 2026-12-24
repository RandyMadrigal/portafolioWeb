import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { hayQueVolverAEntrar } from '../lib/volver-a-entrar'
import { signOut } from '../services/authService'

/**
 * Si una consulta o una mutación del panel falla por falta de sesión o de
 * permisos, cierra sesión. Qué errores cuentan lo decide `hayQueVolverAEntrar`.
 *
 * No redirige por su cuenta a propósito: al cerrar sesión, `useSession` se
 * entera por `onAuthStateChange` y `ProtectedRoute` manda al login con el
 * `?next=` de la ruta actual. Esa ruta ya existe y ya funciona; duplicarla aquí
 * daría dos sitios que decidir a dónde va el usuario, y acabarían discrepando.
 *
 * Hace falta porque el otro camino no cubre este caso: Supabase avisa cuando él
 * mismo detecta que la sesión murió, pero si el token caduca entre dos
 * peticiones, el primero en enterarse es el error de la petición, y antes de
 * esto nadie lo escuchaba. El panel se quedaba mostrando errores.
 */
export function useSesionCaducada() {
  const queryClient = useQueryClient()

  useEffect(() => {
    const revisar = (error: unknown) => {
      if (!hayQueVolverAEntrar(error)) return

      signOut().catch((fallo: unknown) => {
        // La sesión local se borra igual, así que el redirect sucede de todos
        // modos; esto solo deja constancia de que el servidor no respondió.
        console.error('No se pudo cerrar la sesión caducada en el servidor', fallo)
      })
    }

    const dejarConsultas = queryClient
      .getQueryCache()
      .subscribe((evento) => revisar(evento.query.state.error))

    const dejarMutaciones = queryClient
      .getMutationCache()
      .subscribe((evento) => revisar(evento.mutation?.state.error))

    return () => {
      dejarConsultas()
      dejarMutaciones()
    }
  }, [queryClient])
}
