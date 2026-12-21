import { useCallback } from 'react'
import type { RoughSVG } from 'roughjs/bin/svg'
import { RoughBox } from '../../../components/ui/RoughBox'
import { useRoughShape } from '../../../hooks/useRoughShape'
import { ROUGH_BASE_OPTIONS, getThemeColor } from '../../../lib/rough-config'

const SKETCH_STROKE_WIDTH = 2.2
const SKETCH_SEED = 42

/** Silueta a mano que ocupa el hueco mientras no hay foto. */
function PersonSketch() {
  const draw = useCallback((rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => {
    const options = {
      ...ROUGH_BASE_OPTIONS,
      seed: SKETCH_SEED,
      stroke: getThemeColor('ink'),
      strokeWidth: SKETCH_STROKE_WIDTH,
    }
    const headRadius = Math.min(width, height) * 0.18

    svg.appendChild(rc.circle(width / 2, height * 0.38, headRadius * 2, options))
    svg.appendChild(
      rc.arc(
        width / 2,
        height * 1.05,
        width * 0.62,
        height * 0.75,
        Math.PI,
        2 * Math.PI,
        false,
        options,
      ),
    )
  }, [])

  const svgRef = useRoughShape(draw)

  return <svg ref={svgRef} className="h-full w-full" aria-hidden="true" />
}

interface PhotoFrameProps {
  /** Ruta de la foto; sin ella se dibuja la silueta de relleno. */
  src?: string
  /** Pie del marco, p. ej. "tu foto aquí". */
  caption: string
  className?: string
}

/** Marco tipo polaroid, con cinta arriba y el pie escrito a mano. */
export function PhotoFrame({ src, caption, className }: PhotoFrameProps) {
  return (
    <div className={`relative -rotate-2 ${className ?? ''}`}>
      {/* Cinta: el único desplazamiento plano que permite el diseño. */}
      <span
        className="bg-hl absolute -top-2 left-1/2 z-20 h-6 w-24 -translate-x-1/2 rotate-2 opacity-80"
        aria-hidden="true"
      />

      <RoughBox
        id="about-photo-frame"
        className="h-auto w-full"
        contentClassName="flex flex-col gap-3 p-4"
      >
        <div className="border-ink aspect-square w-full overflow-hidden border-2">
          {src ? (
            <img
              src={src}
              alt="Randy Madrigal"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <PersonSketch />
          )}
        </div>
        <p className="font-marker text-center text-lg">{caption}</p>
      </RoughBox>
    </div>
  )
}
