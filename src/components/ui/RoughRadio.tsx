import { useCallback, useMemo } from 'react'
import type { RoughSVG } from 'roughjs/bin/svg'
import { useRoughShape } from '../../hooks/useRoughShape'
import { ROUGH_BASE_OPTIONS, getThemeColor, seedFromId } from '../../lib/rough-config'

const CIRCULO_STROKE = 2
const PUNTO_RATIO = 0.45

interface RoughRadioProps {
  /** Id único y estable: de aquí sale la seed para que el trazo no tiemble. */
  id: string
  /** Mismo valor en todas las opciones del grupo. */
  name: string
  label: string
  checked: boolean
  onChange: () => void
}

/** Opción única dentro de un grupo, con el círculo dibujado a mano. */
export function RoughRadio({ id, name, label, checked, onChange }: RoughRadioProps) {
  const seed = useMemo(() => seedFromId(id), [id])

  const draw = useCallback(
    (rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => {
      const diametro = Math.min(width, height) - CIRCULO_STROKE * 2

      svg.appendChild(
        rc.circle(width / 2, height / 2, diametro, {
          ...ROUGH_BASE_OPTIONS,
          seed,
          stroke: getThemeColor('ink'),
          strokeWidth: CIRCULO_STROKE,
        }),
      )

      if (checked) {
        svg.appendChild(
          rc.circle(width / 2, height / 2, diametro * PUNTO_RATIO, {
            ...ROUGH_BASE_OPTIONS,
            seed: seed + 1,
            stroke: getThemeColor('red'),
            fill: getThemeColor('red'),
          }),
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
          type="radio"
          name={name}
          checked={checked}
          onChange={onChange}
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
