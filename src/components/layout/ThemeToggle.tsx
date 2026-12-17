import { useCallback, useMemo } from 'react'
import type { RoughSVG } from 'roughjs/bin/svg'
import { useTheme } from '../../hooks/useTheme'
import { useRoughShape } from '../../hooks/useRoughShape'
import { ROUGH_BASE_OPTIONS, getThemeColor, seedFromId } from '../../lib/rough-config'

const TOGGLE_STROKE_WIDTH = 2.2

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const seed = useMemo(() => seedFromId('theme-toggle'), [])

  const draw = useCallback(
    (rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => {
      const stroke = getThemeColor('ink')
      const centerX = width / 2
      const centerY = height / 2
      const diameter = Math.min(width, height) - TOGGLE_STROKE_WIDTH * 3

      svg.appendChild(
        rc.circle(centerX, centerY, diameter, {
          ...ROUGH_BASE_OPTIONS,
          seed,
          stroke,
          strokeWidth: TOGGLE_STROKE_WIDTH,
          fill: getThemeColor('card'),
        }),
      )

      if (theme === 'dark') {
        const sunDiameter = diameter * 0.45
        svg.appendChild(
          rc.circle(centerX, centerY, sunDiameter, {
            ...ROUGH_BASE_OPTIONS,
            seed: seed + 1,
            stroke,
            strokeWidth: TOGGLE_STROKE_WIDTH,
            fill: stroke,
          }),
        )

        const rayInner = sunDiameter / 2 + 3
        const rayOuter = diameter / 2 - 2
        for (let ray = 0; ray < 8; ray += 1) {
          const angle = (Math.PI / 4) * ray
          svg.appendChild(
            rc.line(
              centerX + rayInner * Math.cos(angle),
              centerY + rayInner * Math.sin(angle),
              centerX + rayOuter * Math.cos(angle),
              centerY + rayOuter * Math.sin(angle),
              {
                ...ROUGH_BASE_OPTIONS,
                seed: seed + 2 + ray,
                stroke,
                strokeWidth: TOGGLE_STROKE_WIDTH,
              },
            ),
          )
        }
      } else {
        const moonDiameter = diameter * 0.6
        const offset = diameter * 0.15

        svg.appendChild(
          rc.circle(centerX + offset, centerY - offset, moonDiameter, {
            ...ROUGH_BASE_OPTIONS,
            seed: seed + 1,
            stroke,
            strokeWidth: TOGGLE_STROKE_WIDTH,
            fill: stroke,
          }),
        )
        svg.appendChild(
          rc.circle(centerX + offset * 1.8, centerY - offset * 1.8, moonDiameter * 0.85, {
            ...ROUGH_BASE_OPTIONS,
            seed: seed + 2,
            stroke: getThemeColor('card'),
            strokeWidth: TOGGLE_STROKE_WIDTH,
            fill: getThemeColor('card'),
          }),
        )
      }
    },
    [seed, theme],
  )

  const svgRef = useRoughShape(draw)

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      className="relative h-11.5 w-11.5 shrink-0 rounded-full outline-none focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-red focus-visible:outline-offset-4"
    >
      <svg ref={svgRef} className="h-full w-full" aria-hidden="true" />
    </button>
  )
}
