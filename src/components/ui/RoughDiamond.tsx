import { useCallback, useMemo, type ReactNode } from 'react'
import type { Point } from 'roughjs/bin/geometry'
import type { RoughSVG } from 'roughjs/bin/svg'
import { useRoughShape } from '../../hooks/useRoughShape'
import { ROUGH_BASE_OPTIONS, STROKE_WIDTH, getThemeColor, seedFromId } from '../../lib/rough-config'

interface RoughDiamondProps {
  /** Id único y estable: de aquí sale la seed para que el trazo no tiemble entre renders. */
  id: string
  /** "compact" = texto más pequeño, para rombos estrechos como los del flujo de un proyecto. */
  size?: 'default' | 'compact'
  children?: ReactNode
  className?: string
}

export function RoughDiamond({ id, size = 'default', children, className }: RoughDiamondProps) {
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
    /*
      flex en el contenedor y flex-1 en el contenido, en vez de h-full: un
      porcentaje de altura no se resuelve contra un padre con height:auto y
      min-height, así que el texto quedaba pegado arriba en vez de centrado.
      Con flex, el hijo se estira hasta la altura real del rombo.
    */
    <div className={`relative flex ${className ?? ''}`}>
      <svg ref={svgRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      {/*
        Zona segura de un rombo: su rectángulo inscrito, que empieza al 25 %
        de cada borde y mide la mitad del ancho y la mitad del alto. Un punto
        cae dentro solo si |x|/(ancho/2) + |y|/(alto/2) <= 1.

        `inset-[25%]` es correcto para cualquier proporción. Un relleno en
        porcentaje no lo es: en CSS el padding vertical se calcula sobre el
        ANCHO, así que en un rombo ancho y bajo se pasa de largo.
      */}
      <div className="absolute inset-[25%] z-10 flex items-center justify-center">
        <span className={`font-marker text-center ${size === 'compact' ? 'text-sm' : 'text-lg'}`}>
          {children}
        </span>
      </div>
    </div>
  )
}
