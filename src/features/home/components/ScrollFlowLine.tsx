import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  buildFlowLine,
  flowProgress,
  readingY,
  type FlowLine,
  type FlowStop,
} from '../../../lib/flow-line'
import { prefersReducedMotion } from '../../../lib/reduced-motion'

/** La línea baja por el margen izquierdo, que desde lg mide 70 px. */
const GUTTER_X = -36
const STOP_SELECTOR = '[data-flow-stop]'
/**
 * Por debajo de `lg` no hay margen por donde pasar, así que la línea ni se
 * dibuja ni se calcula: sin esto, un móvil pagaría el observer y un listener
 * de scroll por algo que nunca va a ver.
 */
const ANCHO_MINIMO = '(min-width: 1024px)'

/**
 * Posición de un elemento dentro del contenedor. Usa offsetTop y no
 * getBoundingClientRect porque las secciones se desplazan 16 px al aparecer, y
 * esa medida incluiría el desplazamiento.
 */
function stopWithin(container: HTMLElement, el: HTMLElement): FlowStop {
  let x = 0
  let y = el.offsetHeight / 2
  let node: HTMLElement | null = el

  while (node && node !== container) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return { x, y }
}

/**
 * Línea que une las secciones y se va trazando al bajar. Pasa por los elementos
 * marcados con `data-flow-stop`, en el orden en que aparecen en la página.
 */
export function ScrollFlowLine({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const [line, setLine] = useState<FlowLine | null>(null)
  /** Cuántas ramas y puntas se ven; solo cambia al pasar por una parada. */
  const [reached, setReached] = useState(0)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const anchoSuficiente = window.matchMedia(ANCHO_MINIMO)

    const measure = () => {
      if (!anchoSuficiente.matches) {
        setLine(null)
        return
      }
      const stops = [...container.querySelectorAll<HTMLElement>(STOP_SELECTOR)]
      setLine(
        buildFlowLine(
          stops.map((el) => stopWithin(container, el)),
          GUTTER_X,
        ),
      )
    }

    /*
     * Una medida directa antes de observar. El observer avisa al empezar a
     * observar, pero ese aviso puede llegar tarde o perderse si el navegador
     * corta el bucle de ResizeObserver; sin esta llamada, la línea se queda
     * sin medir y no se dibuja nunca.
     */
    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(container)
    anchoSuficiente.addEventListener('change', measure)
    return () => {
      observer.disconnect()
      anchoSuficiente.removeEventListener('change', measure)
    }
  }, [])

  useEffect(() => {
    if (!line) return

    // Fuera del bucle: el valor no cambia mientras se hace scroll y matchMedia
    // no es gratis como para llamarlo en cada fotograma.
    const sinMovimiento = prefersReducedMotion()

    const update = () => {
      const container = containerRef.current
      const path = pathRef.current
      if (!container || !path) return

      const y = sinMovimiento
        ? Infinity
        : readingY({
            scrolled: window.scrollY,
            maxScroll: document.documentElement.scrollHeight - window.innerHeight,
            viewportHeight: window.innerHeight,
            containerTop: container.getBoundingClientRect().top + window.scrollY,
          })

      path.style.strokeDashoffset = String(1 - flowProgress(y, line))
      setReached(
        [...line.branches.map((branch) => branch.y), line.endY].filter((s) => s <= y).length,
      )
    }

    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [line])

  return (
    <div ref={containerRef} className="relative flex flex-col gap-16">
      {line && (
        <svg
          className="stroke-red pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block"
          fill="none"
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path
            ref={pathRef}
            d={line.path}
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1}
          />
          {[...line.branches.map((branch) => branch.path), line.tip].map((d, index) => (
            <path
              key={index}
              d={d}
              className={`transition-opacity duration-300 ${index < reached ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </svg>
      )}
      {children}
    </div>
  )
}
