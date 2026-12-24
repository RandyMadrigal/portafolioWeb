import { useCallback, useMemo } from 'react'
import type { RoughSVG } from 'roughjs/bin/svg'
import { useRoughShape } from '../../hooks/useRoughShape'
import { ROUGH_BASE_OPTIONS, getThemeColor, seedFromId } from '../../lib/rough-config'

const ICON_STROKE_WIDTH = 2

export type NavIconShape = 'oval' | 'box' | 'face'

/**
 * Los iconos de la barra de abajo son las mismas formas del diagrama: el óvalo
 * es el inicio, la caja un proceso y la cara la persona. Así la barra habla el
 * idioma del sitio en vez de traer iconos de otra familia visual.
 *
 * `roughness` más bajo que el resto del sitio: a 24 px de alto, el temblor
 * normal convierte el óvalo en una mancha.
 */
export function NavIcon({ shape }: { shape: NavIconShape }) {
  const seed = useMemo(() => seedFromId(`nav-${shape}`), [shape])

  const draw = useCallback(
    (rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => {
      const cx = width / 2
      const cy = height / 2
      const m = ICON_STROKE_WIDTH
      const options = {
        ...ROUGH_BASE_OPTIONS,
        roughness: 0.8,
        seed,
        stroke: getThemeColor('ink'),
        strokeWidth: ICON_STROKE_WIDTH,
      }

      if (shape === 'oval') {
        svg.appendChild(rc.ellipse(cx, cy, width - m * 2, height * 0.66, options))
      }
      if (shape === 'box') {
        svg.appendChild(rc.rectangle(m * 2, m * 2, width - m * 4, height - m * 4, options))
      }
      if (shape === 'face') {
        const diametro = height - m * 2
        svg.appendChild(rc.circle(cx, cy, diametro, options))
        svg.appendChild(rc.circle(cx - diametro * 0.18, cy - diametro * 0.12, 1.5, options))
        svg.appendChild(rc.circle(cx + diametro * 0.18, cy - diametro * 0.12, 1.5, options))
        svg.appendChild(
          rc.arc(cx, cy, diametro * 0.55, diametro * 0.55, 0.3, Math.PI - 0.3, false, options),
        )
      }
    },
    [seed, shape],
  )

  const svgRef = useRoughShape(draw)

  return <svg ref={svgRef} className="h-6 w-8" aria-hidden="true" />
}
