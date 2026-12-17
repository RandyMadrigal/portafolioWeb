import { useCallback, useMemo, type CSSProperties, type ReactNode } from 'react'
import type { RoughSVG } from 'roughjs/bin/svg'
import { useRoughShape } from '../../hooks/useRoughShape'
import {
  HL_TEXT_COLOR,
  ROUGH_BASE_OPTIONS,
  STROKE_WIDTH,
  getThemeColor,
  seedFromId,
} from '../../lib/rough-config'

interface RoughOvalProps {
  /** Id único y estable: de aquí sale la seed para que el trazo no tiemble entre renders. */
  id: string
  /** "end" = óvalo de fin, relleno con el resaltador `hl`. */
  variant?: 'default' | 'end'
  children?: ReactNode
  className?: string
}

export function RoughOval({ id, variant = 'default', children, className }: RoughOvalProps) {
  const seed = useMemo(() => seedFromId(id), [id])

  const draw = useCallback(
    (rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => {
      const margin = STROKE_WIDTH.oval
      const node = rc.ellipse(width / 2, height / 2, width - margin * 2, height - margin * 2, {
        ...ROUGH_BASE_OPTIONS,
        seed,
        stroke: getThemeColor('ink'),
        strokeWidth: STROKE_WIDTH.oval,
        fill: getThemeColor(variant === 'end' ? 'hl' : 'card'),
      })
      svg.appendChild(node)
    },
    [seed, variant],
  )

  const svgRef = useRoughShape(draw)
  const textStyle: CSSProperties | undefined =
    variant === 'end' ? { color: HL_TEXT_COLOR } : undefined

  return (
    <div className={`relative ${className ?? ''}`}>
      <svg ref={svgRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <div
        className="font-marker relative z-10 flex h-full items-center justify-center p-4 text-center text-lg"
        style={textStyle}
      >
        {children}
      </div>
    </div>
  )
}
