import { useEffect, useRef, useState } from 'react'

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
export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [isInView, setIsInView] = useState(prefersReducedMotion)

  useEffect(() => {
    if (prefersReducedMotion) return

    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry?.isIntersecting ?? true),
      { threshold: VIEW_THRESHOLD, rootMargin: VIEW_ROOT_MARGIN },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [prefersReducedMotion])

  return { ref, isInView } as const
}
