import { useCallback, useMemo } from 'react'
import type { Options } from 'roughjs/bin/core'
import type { RoughSVG } from 'roughjs/bin/svg'
import { useRoughShape } from '../../hooks/useRoughShape'
import { ROUGH_BASE_OPTIONS, STROKE_WIDTH, getThemeColor, seedFromId } from '../../lib/rough-config'

/** Proporción del lado menor que mide la punta. */
const HEAD_RATIO = 0.3
/** Apertura de cada trazo de la punta respecto a la línea, en radianes (unos 29°). */
const HEAD_ANGLE = 0.5

type CurveDirection =
  'curve-down-left' | 'curve-down-right' | 'curve-up' | 'elbow-down-left' | 'elbow-down-right'
type ArrowDirection = 'right' | 'down' | CurveDirection

/** Punta de la flecha y dirección (sin normalizar) con la que llega a ella. */
interface ArrowTip {
  x: number
  y: number
  dirX: number
  dirY: number
}

interface RoughArrowProps {
  /** Id único y estable: de aquí sale la seed para que el trazo no tiemble entre renders. */
  id: string
  /**
   * "down" para los flujos que pasan a verticales por debajo de md (ver reglas responsive).
   * "curve-down-left" baja desde arriba a la derecha hacia la izquierda (retornos y notas);
   * "curve-down-right" es su espejo: baja desde arriba a la izquierda hacia la derecha;
   * "curve-up" sube desde abajo a la derecha hacia la caja de arriba (bucles);
   * "elbow-*" salen en horizontal y bajan, con la punta hacia abajo (diálogos).
   */
  direction?: ArrowDirection
  color?: 'red' | 'ink'
  /** "not-taken" = camino descartado: discontinuo en `soft`, sin punta y atenuado. */
  variant?: 'default' | 'not-taken'
  /** Debe fijar ancho y alto (p. ej. "h-10 w-10"): el componente no trae un tamaño por defecto. */
  className: string
}

/** Dibuja los dos trazos abiertos de la punta, apuntando en la dirección de llegada. */
function appendHead(
  rc: RoughSVG,
  svg: SVGSVGElement,
  tip: ArrowTip,
  size: number,
  options: Options,
) {
  const angle = Math.atan2(tip.dirY, tip.dirX)

  for (const side of [-1, 1]) {
    const back = angle + Math.PI + side * HEAD_ANGLE
    svg.appendChild(
      rc.line(tip.x + Math.cos(back) * size, tip.y + Math.sin(back) * size, tip.x, tip.y, options),
    )
  }
}

interface Point {
  x: number
  y: number
}

/**
 * Cada curva es una Bézier cuadrática dentro del cuadro del svg: de dónde sale,
 * hacia dónde se comba y dónde acaba. La punta se orienta sola con la tangente
 * en el extremo (control → end), así que basta con describir la geometría.
 */
const CURVES: Record<
  CurveDirection,
  (width: number, height: number, margin: number) => { start: Point; control: Point; end: Point }
> = {
  'curve-down-left': (w, h, m) => ({
    start: { x: w - m, y: m },
    control: { x: w / 2, y: h },
    end: { x: m, y: h - m },
  }),
  'curve-down-right': (w, h, m) => ({
    start: { x: m, y: m },
    control: { x: w / 2, y: h },
    end: { x: w - m, y: h - m },
  }),
  'curve-up': (w, h, m) => ({
    start: { x: w * 0.75, y: h - m },
    control: { x: m, y: h / 2 },
    end: { x: w / 2, y: m },
  }),

  /*
   * Codos: salen en horizontal desde una forma y bajan hasta lo que haya
   * debajo. Con el punto de control en la esquina superior, la tangente final
   * queda vertical, así que la punta apunta hacia abajo.
   */
  'elbow-down-left': (w, h, m) => ({
    start: { x: w - m, y: m },
    control: { x: m, y: m },
    end: { x: m, y: h - m },
  }),
  'elbow-down-right': (w, h, m) => ({
    start: { x: m, y: m },
    control: { x: w - m, y: m },
    end: { x: w - m, y: h - m },
  }),
}

/** Dibuja el cuerpo de la flecha y devuelve dónde acaba, para colocar la punta. */
function appendBody(
  rc: RoughSVG,
  svg: SVGSVGElement,
  direction: ArrowDirection,
  width: number,
  height: number,
  margin: number,
  options: Options,
): ArrowTip {
  if (direction === 'right') {
    const y = height / 2
    svg.appendChild(rc.line(margin, y, width - margin, y, options))
    return { x: width - margin, y, dirX: 1, dirY: 0 }
  }

  if (direction === 'down') {
    const x = width / 2
    svg.appendChild(rc.line(x, margin, x, height - margin, options))
    return { x, y: height - margin, dirX: 0, dirY: 1 }
  }

  const { start, control, end } = CURVES[direction](width, height, margin)

  if (direction === 'elbow-down-left' || direction === 'elbow-down-right') {
    // El codo son dos trazos rectos, no una curva: el diseño lo dibuja así,
    // saliendo en horizontal y bajando a plomo hasta el botón.
    svg.appendChild(rc.line(start.x, start.y, control.x, control.y, options))
    svg.appendChild(rc.line(control.x, control.y, end.x, end.y, options))
    return { x: end.x, y: end.y, dirX: 0, dirY: 1 }
  }

  svg.appendChild(
    rc.path(`M ${start.x} ${start.y} Q ${control.x} ${control.y} ${end.x} ${end.y}`, options),
  )

  return { x: end.x, y: end.y, dirX: end.x - control.x, dirY: end.y - control.y }
}

export function RoughArrow({
  id,
  direction = 'right',
  color = 'red',
  variant = 'default',
  className,
}: RoughArrowProps) {
  const seed = useMemo(() => seedFromId(id), [id])

  const draw = useCallback(
    (rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => {
      const isNotTaken = variant === 'not-taken'
      const options: Options = {
        ...ROUGH_BASE_OPTIONS,
        seed,
        stroke: getThemeColor(isNotTaken ? 'soft' : color),
        strokeWidth: isNotTaken ? STROKE_WIDTH.notTaken : STROKE_WIDTH.arrow,
        strokeLineDash: isNotTaken ? [6, 7] : undefined,
      }
      const margin = STROKE_WIDTH.arrow * 2
      const tip = appendBody(rc, svg, direction, width, height, margin, options)

      // El camino no tomado es una línea suelta: no lleva punta porque no se sigue.
      if (!isNotTaken) appendHead(rc, svg, tip, Math.min(width, height) * HEAD_RATIO, options)
    },
    [seed, direction, color, variant],
  )

  const svgRef = useRoughShape(draw)

  return (
    <svg
      ref={svgRef}
      className={`${variant === 'not-taken' ? 'opacity-45' : ''} ${className}`}
      aria-hidden="true"
    />
  )
}
