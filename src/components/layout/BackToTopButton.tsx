import { useCallback, useEffect, useMemo, useState } from 'react'
import type { RoughSVG } from 'roughjs/bin/svg'
import { useRoughShape } from '../../hooks/useRoughShape'
import { prefersReducedMotion } from '../../lib/reduced-motion'
import { ROUGH_BASE_OPTIONS, getThemeColor, seedFromId } from '../../lib/rough-config'

const STROKE_WIDTH = 2.2
/** Aparece cuando ya se bajó más o menos una pantalla. */
const UMBRAL = 600

/**
 * Botón flotante para volver al principio de la página.
 *
 * Va abajo a la izquierda y no a la derecha, que es lo más común, porque la
 * derecha es donde caen la barra de scroll y el interruptor de tema.
 *
 * Solo aparece una vez que hay algo que desandar: puesto desde el principio
 * sería un botón que no hace nada y que tapa contenido.
 */
export function BackToTopButton() {
  const [visible, setVisible] = useState(false)
  const seed = useMemo(() => seedFromId('back-to-top'), [])

  useEffect(() => {
    const actualizar = () => setVisible(window.scrollY > UMBRAL)
    actualizar()
    window.addEventListener('scroll', actualizar, { passive: true })
    return () => window.removeEventListener('scroll', actualizar)
  }, [])

  const draw = useCallback(
    (rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => {
      const stroke = getThemeColor('ink')
      const cx = width / 2
      const cy = height / 2
      const diametro = Math.min(width, height) - STROKE_WIDTH * 3
      const opciones = (desplazamiento: number) => ({
        ...ROUGH_BASE_OPTIONS,
        seed: seed + desplazamiento,
        stroke,
        strokeWidth: STROKE_WIDTH,
      })

      svg.appendChild(rc.circle(cx, cy, diametro, { ...opciones(0), fill: getThemeColor('card') }))

      // Flecha hacia arriba: el palo y las dos puntas, como las del diagrama.
      const alto = diametro * 0.42
      const ala = diametro * 0.18
      svg.appendChild(rc.line(cx, cy + alto / 2, cx, cy - alto / 2, opciones(1)))
      svg.appendChild(rc.line(cx - ala, cy - alto / 2 + ala, cx, cy - alto / 2, opciones(2)))
      svg.appendChild(rc.line(cx + ala, cy - alto / 2 + ala, cx, cy - alto / 2, opciones(3)))
    },
    [seed],
  )

  const svgRef = useRoughShape(draw)

  const subir = () =>
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })

  return (
    <button
      type="button"
      onClick={subir}
      aria-label="Volver al principio de la página"
      // `invisible` y no `hidden`: así la forma conserva su tamaño medido y
      // Rough.js no tiene que redibujarla cada vez que aparece.
      className={`focus-ring fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] left-4 z-40 h-12 w-12 transition-opacity duration-300 md:bottom-5 md:left-5 ${
        visible ? 'opacity-100' : 'invisible opacity-0'
      }`}
    >
      <svg ref={svgRef} className="h-full w-full" aria-hidden="true" />
    </button>
  )
}
