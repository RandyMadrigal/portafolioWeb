import { useCallback, useMemo, type ReactNode } from 'react'
import type { Point } from 'roughjs/bin/geometry'
import type { RoughSVG } from 'roughjs/bin/svg'
import { useRoughShape } from '../../hooks/useRoughShape'
import { ROUGH_BASE_OPTIONS, STROKE_WIDTH, getThemeColor, seedFromId } from '../../lib/rough-config'

interface RoughDiamondProps {
  /** Id único y estable: de aquí sale la seed para que el trazo no tiemble entre renders. */
  id: string
  children?: ReactNode
  className?: string
}

export function RoughDiamond({ id, children, className }: RoughDiamondProps) {
  const seed = useMemo(() => seedFromId(id), [id])

  const draw = useCallback(
    (rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => {
      const margin = STROKE_WIDTH.diamond
      const left = margin
      const top = margin
      const right = width - margin
      const bottom = height - margin
      const centerX = width / 2
      const centerY = height / 2

      const points: Point[] = [
        [centerX, top],
        [right, centerY],
        [centerX, bottom],
        [left, centerY],
      ]

      const node = rc.polygon(points, {
        ...ROUGH_BASE_OPTIONS,
        seed,
        stroke: getThemeColor('ink'),
        strokeWidth: STROKE_WIDTH.diamond,
        fill: getThemeColor('card'),
      })
      svg.appendChild(node)
    },
    [seed],
  )

  const svgRef = useRoughShape(draw)

  return (
    <div className={`relative ${className ?? ''}`}>
      <svg ref={svgRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="font-marker relative z-10 flex h-full items-center justify-center p-6 text-center text-lg">
        {children}
      </div>
    </div>
  )
}
