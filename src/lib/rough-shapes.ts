import type { Options } from 'roughjs/bin/core'
import type { RoughSVG } from 'roughjs/bin/svg'

/**
 * Formas dibujadas que usa más de un componente. Cada una recibe el svg y sus
 * medidas y añade sus trazos: quien llama decide color, grosor y seed.
 */

/** Palomita a mano, en dos trazos, dentro del cuadro que se le pase. */
export function appendCheck(
  rc: RoughSVG,
  svg: SVGSVGElement,
  width: number,
  height: number,
  options: Options,
) {
  svg.appendChild(rc.line(width * 0.2, height * 0.55, width * 0.42, height * 0.78, options))
  svg.appendChild(rc.line(width * 0.42, height * 0.78, width * 0.82, height * 0.22, options))
}
