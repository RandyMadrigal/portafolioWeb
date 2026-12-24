import { useCallback, useEffect, useMemo } from 'react'
import type { RoughSVG } from 'roughjs/bin/svg'
import { useRoughShape } from '../../hooks/useRoughShape'
import { ROUGH_BASE_OPTIONS, getThemeColor, seedFromId } from '../../lib/rough-config'
import { appendCheck } from '../../lib/rough-shapes'
import { RoughBox } from './RoughBox'

const ICON_STROKE_WIDTH = 2.4
const DEFAULT_DURATION_MS = 4000

/** Palomita verde (éxito) o aspa roja (error), dibujadas a mano. */
function ToastIcon({ variant }: { variant: ToastVariant }) {
  const seed = useMemo(() => seedFromId(`toast-${variant}`), [variant])

  const draw = useCallback(
    (rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => {
      const options = {
        ...ROUGH_BASE_OPTIONS,
        seed,
        stroke: getThemeColor(variant === 'success' ? 'green' : 'red'),
        strokeWidth: ICON_STROKE_WIDTH,
      }

      if (variant === 'success') {
        appendCheck(rc, svg, width, height, options)
        return
      }

      svg.appendChild(rc.line(width * 0.25, height * 0.25, width * 0.75, height * 0.75, options))
      svg.appendChild(rc.line(width * 0.75, height * 0.25, width * 0.25, height * 0.75, options))
    },
    [seed, variant],
  )

  const svgRef = useRoughShape(draw)

  return <svg ref={svgRef} className="h-5 w-5 shrink-0" aria-hidden="true" />
}

type ToastVariant = 'success' | 'error'

interface ToastProps {
  variant?: ToastVariant
  /** El aviso: "Proyecto guardado", "No se pudo eliminar"… */
  message: string
  /** Texto que se destaca al final, como el nombre del proyecto. */
  highlight?: string
  onClose: () => void
  /** Milisegundos antes de desaparecer solo. 0 lo deja fijo. */
  duration?: number
}

/**
 * Aviso de una acción del panel. Es un componente tonto: no decide cuándo
 * aparece. Cada pantalla guarda su propio estado, y los avisos que tienen que
 * sobrevivir a una navegación (guardar y volver a la lista) viajan en el state
 * de React Router, no en un estado global.
 */
export function Toast({
  variant = 'success',
  message,
  highlight,
  onClose,
  duration = DEFAULT_DURATION_MS,
}: ToastProps) {
  useEffect(() => {
    if (duration <= 0) return
    const id = setTimeout(onClose, duration)
    return () => clearTimeout(id)
  }, [duration, onClose])

  return (
    /* <output> ya es role="status" con aria-live="polite": se anuncia sin interrumpir. */
    <output className="fixed top-20 right-5 z-50 block max-w-[calc(100vw-2.5rem)] sm:right-8">
      <RoughBox
        id={`toast-${variant}`}
        className="h-auto w-auto"
        contentClassName="flex items-center gap-3 py-2 pr-3 pl-4"
      >
        <ToastIcon variant={variant} />
        <p className="font-daughter text-base">
          {message}
          {highlight && <span className="font-marker ml-2 text-lg">{highlight}</span>}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar aviso"
          className="font-daughter text-soft hover:text-ink focus-ring flex h-11 w-11 shrink-0 items-center justify-center text-xl"
        >
          ×
        </button>
      </RoughBox>
    </output>
  )
}
