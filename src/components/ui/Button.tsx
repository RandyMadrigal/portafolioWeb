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

  const sharedClassName = `font-daughter relative inline-flex min-h-11 items-center justify-center px-6.5 py-3 text-[21px] outline-none transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-red focus-visible:outline-offset-4 ${className ?? ''}`
  const sharedStyle = variant === 'primary' ? { color: HL_TEXT_COLOR } : undefined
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
      <Link to={to} className={sharedClassName} style={sharedStyle} {...sharedHandlers}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={sharedClassName}
        style={sharedStyle}
        {...sharedHandlers}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={sharedClassName}
      style={sharedStyle}
      {...sharedHandlers}
    >
      {content}
    </button>
  )
}
