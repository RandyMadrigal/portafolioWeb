import { useCallback, useMemo } from 'react'
import type { RoughSVG } from 'roughjs/bin/svg'
import { useRoughShape } from '../../hooks/useRoughShape'
import { ROUGH_BASE_OPTIONS, getThemeColor, seedFromId } from '../../lib/rough-config'

const LINE_STROKE_WIDTH = 2.4

export function HamburgerIcon() {
  const seed = useMemo(() => seedFromId('hamburger-icon'), [])

  const draw = useCallback(
    (rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => {
      const stroke = getThemeColor('ink')
      const margin = width * 0.15
      const gap = height / 4

      for (let line = 1; line <= 3; line += 1) {
        const y = gap * line
        svg.appendChild(
          rc.line(margin, y, width - margin, y, {
            ...ROUGH_BASE_OPTIONS,
            seed: seed + line,
            stroke,
            strokeWidth: LINE_STROKE_WIDTH,
          }),
        )
      }
    },
    [seed],
  )

  const svgRef = useRoughShape(draw)

  return <svg ref={svgRef} className="h-full w-full" aria-hidden="true" />
}
