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
  /** "tag" = óvalo pequeño de etiqueta de tecnología: trazo más fino y texto en Daughter. */
  size?: 'default' | 'tag'
  children?: ReactNode
  className?: string
}

const TAG_STROKE_WIDTH = 1.8

export function RoughOval({
  id,
  variant = 'default',
  size = 'default',
  children,
  className,
}: RoughOvalProps) {
  const seed = useMemo(() => seedFromId(id), [id])
  const strokeWidth = size === 'tag' ? TAG_STROKE_WIDTH : STROKE_WIDTH.oval

  const draw = useCallback(
    (rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => {
      const margin = strokeWidth
      const node = rc.ellipse(width / 2, height / 2, width - margin * 2, height - margin * 2, {
        ...ROUGH_BASE_OPTIONS,
        seed,
        stroke: getThemeColor('ink'),
        strokeWidth,
        fill: getThemeColor(variant === 'end' ? 'hl' : 'card'),
      })
      svg.appendChild(node)
    },
    [seed, variant, strokeWidth],
  )

  const svgRef = useRoughShape(draw)
  const textStyle: CSSProperties | undefined =
    variant === 'end' ? { color: HL_TEXT_COLOR } : undefined
  const contentClassName = size === 'tag' ? 'font-daughter text-base' : 'font-marker text-lg'

  return (
    <div className={`relative ${className ?? ''}`}>
      <svg ref={svgRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <div
        className={`relative z-10 flex h-full items-center justify-center text-center ${size === 'tag' ? 'px-4' : 'p-4'} ${contentClassName}`}
        style={textStyle}
      >
        {children}
      </div>
    </div>
  )
}
