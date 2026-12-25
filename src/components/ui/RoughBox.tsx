import { useCallback, useMemo, type ReactNode } from 'react'
import type { RoughSVG } from 'roughjs/bin/svg'
import { useRoughShape } from '../../hooks/useRoughShape'
import { ROUGH_BASE_OPTIONS, STROKE_WIDTH, getThemeColor, seedFromId } from '../../lib/rough-config'
import { roundedRectPath } from '../../lib/svg-paths'

type BoxVariant = 'default' | 'not-taken' | 'group' | 'invalid'

const BOX_CORNER_RADIUS = 8

const VARIANT_CONFIG: Record<
  BoxVariant,
  { strokeToken: string; dashed: boolean; filled: boolean }
> = {
  default: { strokeToken: 'ink', dashed: false, filled: true },
  'not-taken': { strokeToken: 'soft', dashed: true, filled: false },
  group: { strokeToken: 'soft', dashed: true, filled: false },
  /** Campo de formulario con error: el trazo se dibuja en rojo. */
  invalid: { strokeToken: 'red', dashed: false, filled: true },
}

interface RoughBoxProps {
  /** Id único y estable: de aquí sale la seed para que el trazo no tiemble entre renders. */
  id: string
  variant?: BoxVariant
  children?: ReactNode
  className?: string
  /** Clases del contenedor del contenido; por defecto centra el texto (p. ej. un panel de lista no debería centrar). */
  contentClassName?: string
}

export function RoughBox({
  id,
  variant = 'default',
  children,
  className,
  contentClassName,
}: RoughBoxProps) {
  const seed = useMemo(() => seedFromId(id), [id])
  const config = VARIANT_CONFIG[variant]

  const draw = useCallback(
    (rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => {
      const margin = STROKE_WIDTH.box
      const d = roundedRectPath(
        margin,
        margin,
        width - margin * 2,
        height - margin * 2,
        BOX_CORNER_RADIUS,
      )

      const node = rc.path(d, {
        ...ROUGH_BASE_OPTIONS,
        seed,
        stroke: getThemeColor(config.strokeToken),
        strokeWidth: STROKE_WIDTH.box,
        fill: config.filled ? getThemeColor('card') : undefined,
        strokeLineDash: config.dashed ? [6, 7] : undefined,
      })
      svg.appendChild(node)
    },
    [seed, config],
  )

  const svgRef = useRoughShape(draw)

  return (
    <div className={`relative ${className ?? ''}`}>
      {/*
        La opacidad va SOLO en el trazo, nunca en el contenedor: envolviendo
        también al texto, el enlace "mira los proyectos de todas formas"
        quedaba en 3.82 de contraste (medido), por debajo del 4.5 que pide la
        WCAG. El camino descartado se ve apagado por su trazo tenue y su línea
        discontinua, que es lo que significa; el texto no tiene por qué pagar.
      */}
      <svg
        ref={svgRef}
        className={`absolute inset-0 h-full w-full ${variant === 'not-taken' ? 'opacity-45' : ''}`}
        aria-hidden="true"
      />
      <div
        className={`font-daughter relative z-10 ${contentClassName ?? 'flex h-full items-center justify-center p-4 text-center'}`}
      >
        {children}
      </div>
    </div>
  )
}
