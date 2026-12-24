import { useEffect } from 'react'

/**
 * Avisa antes de cerrar o recargar la pestaña cuando quedan cambios sin
 * guardar. El navegador enseña su propio aviso; el texto no se puede cambiar
 * desde hace años, así que no se intenta.
 *
 * Solo cubre salir del sitio: cerrar la pestaña, recargar o escribir otra
 * dirección. **No cubre pulsar un enlace del panel**, porque React Router
 * cambia de página sin recargar y `beforeunload` ni se entera. Para eso haría
 * falta bloquear el router, que es bastante más código.
 *
 * El listener se pone y se quita según `hayCambios`, en vez de estar siempre
 * puesto y decidir dentro: así una pestaña sin cambios no tiene nada colgado,
 * y el navegador puede guardar la página en su caché de ida y vuelta.
 */
export function useAvisoDeSalida(hayCambios: boolean) {
  useEffect(() => {
    if (!hayCambios) return

    const avisar = (evento: BeforeUnloadEvent) => {
      evento.preventDefault()
      // Obsoleto, pero es lo único que entienden los Safari viejos.
      // `preventDefault` por sí solo basta en los navegadores de ahora.
      evento.returnValue = ''
    }

    window.addEventListener('beforeunload', avisar)
    return () => window.removeEventListener('beforeunload', avisar)
  }, [hayCambios])
}
