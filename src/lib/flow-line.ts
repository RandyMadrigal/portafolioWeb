/** Un punto por el que pasa la línea, en píxeles dentro de su contenedor. */
export interface FlowStop {
  x: number
  y: number
}

export interface FlowLine {
  /** Trazo principal: sale del primer punto, baja por el margen y entra en el último. */
  path: string
  /** Ramas cortas hacia los puntos intermedios. */
  branches: { path: string; y: number }[]
  /** Punta de flecha del final. */
  tip: string
  startY: number
  endY: number
}

const CORNER = 14
const STOP_GAP = 10
const HEAD = 8
const WAVE_LENGTH = 90
const WAVE_AMPLITUDE = 5

function arrowHead(x: number, y: number): string {
  return `M ${x - HEAD} ${y - HEAD * 0.7} L ${x} ${y} L ${x - HEAD} ${y + HEAD * 0.7}`
}

/** Bajada con una onda suave, para que parezca hecha a mano. */
function wavyDown(x: number, fromY: number, toY: number): string {
  const waves = Math.max(1, Math.round((toY - fromY) / WAVE_LENGTH))
  const step = (toY - fromY) / waves

  return Array.from({ length: waves }, (_, index) => {
    const side = index % 2 === 0 ? 1 : -1
    const y = fromY + step * index
    return `Q ${x + side * WAVE_AMPLITUDE} ${y + step / 2} ${x} ${y + step}`
  }).join(' ')
}

/** Hacen falta al menos dos puntos ordenados de arriba abajo. */
export function buildFlowLine(stops: FlowStop[], gutterX: number): FlowLine | null {
  const first = stops.at(0)
  const last = stops.at(-1)
  if (!first || !last || last.y - first.y <= CORNER * 2) return null

  const endX = last.x - STOP_GAP

  return {
    path: [
      `M ${first.x - STOP_GAP} ${first.y}`,
      `L ${gutterX + CORNER} ${first.y}`,
      `Q ${gutterX} ${first.y} ${gutterX} ${first.y + CORNER}`,
      wavyDown(gutterX, first.y + CORNER, last.y - CORNER),
      `Q ${gutterX} ${last.y} ${gutterX + CORNER} ${last.y}`,
      `L ${endX} ${last.y}`,
    ].join(' '),
    branches: stops.slice(1, -1).map(({ x, y }) => ({
      path: `M ${gutterX} ${y} L ${x - STOP_GAP} ${y} ${arrowHead(x - STOP_GAP, y)}`,
      y,
    })),
    tip: arrowHead(endX, last.y),
    startY: first.y,
    endY: last.y,
  }
}

/** Altura de la pantalla por la que va la punta de la línea. */
const READING_POINT = 0.6

interface ScrollPosition {
  /** Píxeles que ya se han bajado. */
  scrolled: number
  /** Lo máximo que se puede bajar en esta página. */
  maxScroll: number
  viewportHeight: number
  /** Distancia del contenedor al principio del documento. */
  containerTop: number
}

/**
 * Altura del contenedor a la que debe llegar la línea. El punto de lectura baja
 * del 60 % al 100 % de la pantalla según se avanza: si se quedara fijo, en una
 * pantalla alta la línea nunca llegaría al final.
 */
export function readingY({
  scrolled,
  maxScroll,
  viewportHeight,
  containerTop,
}: ScrollPosition): number {
  const advance = maxScroll > 0 ? Math.min(scrolled / maxScroll, 1) : 1
  const point = READING_POINT + (1 - READING_POINT) * advance
  return scrolled + viewportHeight * point - containerTop
}

/** Parte dibujada de la línea, de 0 a 1. */
export function flowProgress(y: number, { startY, endY }: FlowLine): number {
  return Math.min(Math.max((y - startY) / (endY - startY), 0), 1)
}
