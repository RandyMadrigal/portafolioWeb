import { Link } from 'react-router-dom'
import { PROFILE } from '../../../data/profile'

interface EnlaceAlDetalleProps {
  slug: string
  nombre: string
  /** Las clases del enlace, que cambian según la tarjeta que lo use. */
  className?: string
}

/**
 * El nombre de un proyecto, enlazado a su detalle y con una flecha que avisa
 * de que lleva a alguna parte.
 */
export function EnlaceAlDetalle({ slug, nombre, className = '' }: EnlaceAlDetalleProps) {
  return (
    <Link
      to={`/proyectos/${slug}`}
      aria-label={`${nombre} — ${PROFILE.verDetalleProyecto}`}
      className={`focus-ring hover:text-red group ${className}`}
    >
      {nombre}

      <span
        aria-hidden="true"
        className="text-red font-daughter ml-2 inline-block text-[0.8em] leading-none transition-transform duration-200 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
      >
        →
      </span>
    </Link>
  )
}
