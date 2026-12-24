import { useEffect, useState, type ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import { drawShapes } from '../../lib/draw-shapes'
import { prefersReducedMotion } from '../../lib/reduced-motion'

/** Fotogramas que se espera a que Rough.js tenga listas las formas. */
const MAX_ATTEMPTS = 30

interface DrawOnViewProps {
  children: ReactNode
  className?: string
}

/**
 * Dibuja las formas que contiene la primera vez que entran en pantalla.
 * Después no vuelve a animarlas, aunque cambie el tema o el tamaño.
 *
 * No anides uno dentro de otro: las formas de dentro se animarían dos veces.
 *
 * El texto no espera a que termine el trazo. Aparece con el fundido de 300 ms
 * en cuanto arranca la animación, así que en un bloque con varias formas se
 * lee antes de que la última caja esté cerrada. Es a propósito: el texto va en
 * HTML encima del SVG y esconderlo hasta el final retrasaría la lectura.
 */
export function DrawOnView({ children, className }: DrawOnViewProps) {
  const { ref, isInView } = useInView<HTMLDivElement>({ once: true })
  const [isShown, setIsShown] = useState(prefersReducedMotion)

  useEffect(() => {
    const el = ref.current
    if (!el || !isInView || isShown) return

    let frame = 0
    let attempts = 0

    const start = () => {
      attempts += 1
      // Las formas se dibujan cuando ya se conoce su tamaño, un instante
      // después de montarse. Si no llegan, el contenido se muestra igual.
      if (!drawShapes(el) && attempts < MAX_ATTEMPTS) {
        frame = requestAnimationFrame(start)
        return
      }
      setIsShown(true)
    }

    frame = requestAnimationFrame(start)
    return () => cancelAnimationFrame(frame)
  }, [isInView, isShown, ref])

  return (
    <div
      ref={ref}
      className={`transition-opacity duration-300 focus-within:opacity-100 ${
        isShown ? 'opacity-100' : 'opacity-0'
      } ${className ?? ''}`}
    >
      {children}
    </div>
  )
}
