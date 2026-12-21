import { useCallback, useMemo } from 'react'
import type { RoughSVG } from 'roughjs/bin/svg'
import { useRoughShape } from '../../hooks/useRoughShape'
import { ROUGH_BASE_OPTIONS, getThemeColor, seedFromId } from '../../lib/rough-config'

const BOX_STROKE_WIDTH = 2
const CHECK_STROKE_WIDTH = 2.4

interface RoughCheckboxProps {
  /** Id único y estable: de aquí sale la seed para que el trazo no tiemble entre renders. */
  id: string
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function RoughCheckbox({ id, label, checked, onChange }: RoughCheckboxProps) {
  const seed = useMemo(() => seedFromId(id), [id])

  const draw = useCallback(
    (rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => {
      const margin = BOX_STROKE_WIDTH
      svg.appendChild(
        rc.rectangle(margin, margin, width - margin * 2, height - margin * 2, {
          ...ROUGH_BASE_OPTIONS,
          seed,
          stroke: getThemeColor('ink'),
          strokeWidth: BOX_STROKE_WIDTH,
        }),
      )

      if (checked) {
        const checkOptions = {
          ...ROUGH_BASE_OPTIONS,
          seed: seed + 1,
          stroke: getThemeColor('red'),
          strokeWidth: CHECK_STROKE_WIDTH,
        }
        svg.appendChild(
          rc.line(width * 0.2, height * 0.55, width * 0.42, height * 0.78, checkOptions),
        )
        svg.appendChild(
          rc.line(width * 0.42, height * 0.78, width * 0.82, height * 0.22, checkOptions),
        )
      }
    },
    [seed, checked],
  )

  const svgRef = useRoughShape(draw)

  return (
    <label htmlFor={id} className="flex min-h-11 cursor-pointer items-center gap-2">
      <span className="relative h-5 w-5 shrink-0">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="focus-ring absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
        <svg
          ref={svgRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        />
      </span>
      <span className="font-daughter text-base">{label}</span>
    </label>
  )
}
