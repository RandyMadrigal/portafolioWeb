import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

/**
 * Al cambiar de página sube arriba del todo y, si la dirección lleva un ancla
 * (`/#contacto`), baja hasta ella. React Router no hace ninguna de las dos
 * cosas: sin esto, al pulsar "Sobre mí" en el pie la página nueva se abre ya
 * desplazada hacia abajo, en la misma posición en la que estabas.
 *
 * Con el botón "atrás" (`POP`) y sin ancla no toca nada, para que el navegador
 * pueda devolverte a donde estabas.
 */
export function useScrollOnNavigate() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
      return
    }

    // `instant` explícito: el sitio tiene `scroll-behavior: smooth`, y sin
    // esto cambiar de página animaría la subida en vez de empezar arriba.
    if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key, navigationType])
}
