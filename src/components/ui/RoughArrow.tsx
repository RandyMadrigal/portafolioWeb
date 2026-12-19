import { useCallback, useMemo } from 'react'
import type { RoughSVG } from 'roughjs/bin/svg'
import { useRoughShape } from '../../hooks/useRoughShape'
import { ROUGH_BASE_OPTIONS, STROKE_WIDTH, getThemeColor, seedFromId } from '../../lib/rough-config'

interface RoughArrowProps {
  /** Id único y estable: de aquí sale la seed para que el trazo no tiemble entre renders. */
  id: string
  /** "down" para los flujos que pasan a verticales por debajo de md (ver reglas responsive). */
  direction?: 'right' | 'down'
  color?: 'red' | 'ink'
  /** Debe fijar ancho y alto (p. ej. "h-10 w-10"): el componente no trae un tamaño por defecto. */
  className: string
}

export function RoughArrow({ id, direction = 'right', color = 'red', className }: RoughArrowProps) {
  const seed = useMemo(() => seedFromId(id), [id])

  const draw = useCallback(
    (rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => {
      const options = {
        ...ROUGH_BASE_OPTIONS,
        seed,
        stroke: getThemeColor(color),
        strokeWidth: STROKE_WIDTH.arrow,
      }
      const margin = STROKE_WIDTH.arrow * 2
      const headSize = Math.min(width, height) * 0.3

      if (direction === 'right') {
        const y = height / 2
        svg.appendChild(rc.line(margin, y, width - margin, y, options))
        svg.appendChild(
          rc.line(width - margin - headSize, y - headSize / 2, width - margin, y, options),
        )
        svg.appendChild(
          rc.line(width - margin - headSize, y + headSize / 2, width - margin, y, options),
        )
      } else {
        const x = width / 2
        svg.appendChild(rc.line(x, margin, x, height - margin, options))
        svg.appendChild(
          rc.line(x - headSize / 2, height - margin - headSize, x, height - margin, options),
        )
        svg.appendChild(
          rc.line(x + headSize / 2, height - margin - headSize, x, height - margin, options),
        )
      }
    },
    [seed, direction, color],
  )

  const svgRef = useRoughShape(draw)

  return <svg ref={svgRef} className={className} aria-hidden="true" />
}
