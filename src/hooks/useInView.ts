import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/reduced-motion'

/**
 * Umbral 0: basta con que una parte del elemento toque la pantalla.
 *
 * No se usa el 20 % que menciona el diseño porque ese porcentaje se mide contra
 * la altura del ELEMENTO, no de la ventana: una sección de 1188 px en una
 * ventana de 702 px baja del 20 % cuando todavía se ven 247 px de ella, se
 * oculta a medio camino y, como al ocultarse se desplaza 16 px, vuelve a cruzar
 * el umbral y entra en un parpadeo infinito.
 */
const VIEW_THRESHOLD = 0
/** Margen negativo abajo: el elemento aparece un poco después de asomar. */
const VIEW_ROOT_MARGIN = '0px 0px -12% 0px'

/**
 * Hook único de aparición/desaparición al hacer scroll ("scroll reveal
 * aparecer y desaparecer según la pantalla"). No crear observers sueltos
 * en cada componente: usar siempre este hook.
 */
interface UseInViewOptions {
  /**
   * Con `true` se queda visible para siempre después de la primera vez.
   *
   * Es lo que quiere el dibujo de las formas: volver a trazar una caja cada
   * vez que pasa por pantalla cansa. Las secciones no lo usan, así que siguen
   * apareciendo y desapareciendo como hasta ahora.
   */
  once?: boolean
}

export function useInView<T extends HTMLElement>({ once = false }: UseInViewOptions = {}) {
  const ref = useRef<T>(null)
  const reducedMotion = prefersReducedMotion()
  const [isInView, setIsInView] = useState(reducedMotion)

  useEffect(() => {
    if (reducedMotion) return

    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const esVisible = entry?.isIntersecting ?? true
        setIsInView(esVisible)
        if (esVisible && once) observer.disconnect()
      },
      { threshold: VIEW_THRESHOLD, rootMargin: VIEW_ROOT_MARGIN },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [reducedMotion, once])

  return { ref, isInView } as const
}
