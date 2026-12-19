import { useEffect, useRef, useState } from 'react'

const VIEW_THRESHOLD = 0.2
const VIEW_ROOT_MARGIN = '0px 0px -10% 0px'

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
