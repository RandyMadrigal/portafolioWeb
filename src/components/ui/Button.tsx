import { useCallback, useMemo, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { RoughSVG } from 'roughjs/bin/svg'
import { useRoughShape } from '../../hooks/useRoughShape'
import {
  HL_TEXT_COLOR,
  ROUGH_BASE_OPTIONS,
  STROKE_WIDTH,
  getThemeColor,
  seedFromId,
} from '../../lib/rough-config'
import { roundedRectPath } from '../../lib/svg-paths'

const BUTTON_CORNER_RADIUS = 8
/** Offset de seed al pasar el mouse: el trazo se redibuja distinto ("temblor" breve). */
const HOVER_SEED_OFFSET = 1000

interface ButtonProps {
  /** Id único y estable: de aquí sale la seed para que el trazo no tiemble entre renders. */
  id: string
  variant?: 'primary' | 'secondary'
  children: ReactNode
  /** Si se da, el botón navega con React Router en vez de disparar onClick. */
  to?: string
  /** Si se da, el botón es un enlace externo que abre en otra pestaña. */
  href?: string
  onClick?: () => void
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type']
  /** Solo para el botón de verdad: evita el doble envío mientras se guarda. */
  disabled?: boolean
  /**
   * Nombre accesible, obligatorio cuando el contenido es solo un icono: sin
   * esto, un lector de pantalla anuncia el enlace sin decir a dónde lleva.
   */
  ariaLabel?: string
  /**
   * En móvil se encoge para compartir la fila con otro botón. El contenedor
   * tiene que ser un `flex` sin salto de línea por debajo de `sm`.
   *
   * El relleno baja a 10 px por lado, no a 12: medido a 360 px, «Ver
   * proyectos» y «Escríbeme» necesitan 273 px para no partirse y el
   * contenedor da 271. Dos píxeles bastaban para que el primero cayera a dos
   * renglones y la fila midiera 80 px en vez de 52.
   */
  shareRow?: boolean
  className?: string
}

export function Button({
  id,
  variant = 'primary',
  children,
  to,
  href,
  onClick,
  type = 'button',
  disabled = false,
  ariaLabel,
  shareRow = false,
  className,
}: ButtonProps) {
  const [isHovered, setIsHovered] = useState(false)
  const baseSeed = useMemo(() => seedFromId(id), [id])
  const seed = isHovered ? baseSeed + HOVER_SEED_OFFSET : baseSeed

  const draw = useCallback(
    (rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => {
      const margin = STROKE_WIDTH.box
      const d = roundedRectPath(
        margin,
        margin,
        width - margin * 2,
        height - margin * 2,
        BUTTON_CORNER_RADIUS,
      )
      const node = rc.path(d, {
        ...ROUGH_BASE_OPTIONS,
        seed,
        stroke: getThemeColor('ink'),
        strokeWidth: STROKE_WIDTH.box,
        fill: variant === 'primary' ? getThemeColor('hl') : undefined,
      })
      svg.appendChild(node)
    },
    [seed, variant],
  )

  const svgRef = useRoughShape(draw)

  const sharedClassName = `font-daughter focus-ring relative inline-flex min-h-11 items-center justify-center px-6.5 py-3 text-[21px] transition-[filter] hover:brightness-95 ${disabled ? 'cursor-not-allowed opacity-60' : ''} ${shareRow ? 'max-sm:flex-auto max-sm:px-2.5 max-sm:text-lg' : ''} ${className ?? ''}`
  const sharedStyle = variant === 'primary' ? { color: HL_TEXT_COLOR } : undefined
  const sharedProps = { className: sharedClassName, style: sharedStyle, 'aria-label': ariaLabel }
  const sharedHandlers = {
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
  }
  const content = (
    <>
      <svg ref={svgRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <span className="relative z-10">{children}</span>
    </>
  )

  if (to) {
    return (
      <Link to={to} {...sharedProps} {...sharedHandlers}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" {...sharedProps} {...sharedHandlers}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} {...sharedProps} {...sharedHandlers}>
      {content}
    </button>
  )
}
