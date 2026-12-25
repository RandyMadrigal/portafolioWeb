import { useCallback, useMemo } from 'react'
import type { RoughSVG } from 'roughjs/bin/svg'
import { useRoughShape } from '../../hooks/useRoughShape'
import { ROUGH_BASE_OPTIONS, getThemeColor, seedFromId } from '../../lib/rough-config'

const STROKE = 2

export type DrawnIconShape = 'mail' | 'doc'

/**
 * Iconos dibujados a mano para lo que no es una marca.
 *
 * El correo y el CV no tienen logotipo, así que se dibujan con el mismo trazo
 * que el resto del sitio en vez de traer una familia de iconos ajena. Las
 * marcas sí van con su logo: ver [GithubIcon] y [WhatsappIcon].
 *
 * Se mantienen a dos o tres trazos por forma: a 28 px, cualquier detalle más
 * se convierte en una mancha.
 */
export function DrawnIcon({ shape, className }: { shape: DrawnIconShape; className?: string }) {
  const seed = useMemo(() => seedFromId(`drawn-${shape}`), [shape])

  const draw = useCallback(
    (rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => {
      if (width === 0 || height === 0) return

      const options = {
        ...ROUGH_BASE_OPTIONS,
        roughness: 0.8,
        seed,
        stroke: getThemeColor('ink'),
        strokeWidth: STROKE,
      }

      if (shape === 'mail') {
        // Un sobre: la caja y la solapa en V.
        const m = STROKE
        const w = width - m * 2
        const h = height * 0.72
        const top = (height - h) / 2
        svg.appendChild(rc.rectangle(m, top, w, h, options))
        svg.appendChild(
          rc.linearPath(
            [
              [m, top],
              [m + w / 2, top + h * 0.6],
              [m + w, top],
            ],
            options,
          ),
        )
      }

      if (shape === 'doc') {
        // Una hoja con tres renglones: el CV.
        const w = width * 0.62
        const h = height - STROKE * 2
        const x = (width - w) / 2
        const y = STROKE
        svg.appendChild(rc.rectangle(x, y, w, h, options))
        for (let i = 1; i <= 3; i++) {
          const ly = y + (h / 4) * i
          svg.appendChild(rc.line(x + w * 0.2, ly, x + w * 0.8, ly, options))
        }
      }
    },
    [seed, shape],
  )

  const svgRef = useRoughShape(draw)

  return <svg ref={svgRef} className={`h-7 w-7 ${className ?? ''}`} aria-hidden="true" />
}
