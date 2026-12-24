const DRAW_DURATION_MS = 700
/** Retraso entre una forma y la siguiente, para que se dibujen en orden. */
const STAGGER_MS = 80
/** Tope del retraso total: con muchas formas, el paso entre ellas se acorta. */
const MAX_TOTAL_DELAY_MS = 600

/**
 * Rough.js junta varios trazos en un solo `path`, y el patrón de guiones
 * empieza de nuevo en cada uno. Por eso se mide el más largo y no la suma:
 * con la suma, el dibujo acabaría mucho antes que la animación.
 *
 * Devuelve 0 si la medida no sirve. `getTotalLength()` sobre un elemento que
 * no está en el documento funciona en Chrome, pero no se puede dar por hecho
 * en otros navegadores; quien llama cae entonces al fundido, que no depende
 * de ninguna medida.
 */
function longestStroke(path: SVGPathElement): number {
  const strokes = (path.getAttribute('d') ?? '').split(/(?=M)/)
  const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path')

  const longitudes = strokes.map((stroke) => {
    probe.setAttribute('d', stroke)
    try {
      return probe.getTotalLength()
    } catch {
      return 0
    }
  })

  const mayor = Math.max(0, ...longitudes)
  return Number.isFinite(mayor) ? mayor : 0
}

function animatePath(path: SVGPathElement, delay: number) {
  const timing: KeyframeAnimationOptions = {
    duration: DRAW_DURATION_MS,
    delay,
    easing: 'ease-out',
    fill: 'backwards',
  }
  const esRelleno = path.getAttribute('stroke') === 'none'
  const esDiscontinua = path.hasAttribute('stroke-dasharray')
  const length = esRelleno || esDiscontinua ? 0 : longestStroke(path)

  /*
   * Los rellenos y las líneas discontinuas aparecen con un fundido: animar los
   * guiones de una línea que ya es discontinua borraría su patrón. Y si la
   * medida del trazo falla, el fundido es también la salida: más vale una
   * forma que aparece que una que no se dibuja nunca.
   */
  if (length <= 0) {
    path.animate([{ opacity: 0 }, { opacity: 1 }], timing)
    return
  }

  path.animate(
    [
      { strokeDasharray: `${length}`, strokeDashoffset: length },
      { strokeDasharray: `${length}`, strokeDashoffset: 0 },
    ],
    timing,
  )
}

/**
 * Dibuja, una tras otra, las formas de Rough.js que hay dentro de `container`.
 * Devuelve `false` si alguna todavía no tiene sus trazos.
 */
export function drawShapes(container: HTMLElement): boolean {
  const shapes = [...container.querySelectorAll('svg')].filter(
    (svg) => svg.getBoundingClientRect().width > 0,
  )
  if (shapes.some((svg) => !svg.querySelector('path'))) return false

  const step = Math.min(STAGGER_MS, MAX_TOTAL_DELAY_MS / Math.max(shapes.length, 1))
  shapes.forEach((svg, index) => {
    svg.querySelectorAll('path').forEach((path) => animatePath(path, index * step))
  })
  return true
}
