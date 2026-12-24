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
 *
 * El enlace ya existía en las dos tarjetas, pero nada decía que se pudiera
 * pulsar: un título en negrita no parece un enlace. La flecha lo dice sin
 * gastar una línea, y es la misma señal que usan los diagramas del sitio para
 * «siguiente paso».
 *
 * Vive aquí, y no copiado en cada tarjeta, porque lo usan las dos.
 */
export function EnlaceAlDetalle({ slug, nombre, className = '' }: EnlaceAlDetalleProps) {
  return (
    <Link to={`/proyectos/${slug}`} className={`focus-ring hover:text-red group ${className}`}>
      {nombre}

      {/* Para un lector de pantalla: «Encrypt, ver el detalle del proyecto». */}
      <span className="sr-only"> — {PROFILE.verDetalleProyecto}</span>

      {/*
        Decorativa, así que `aria-hidden`. Va en Daughter y algo más pequeña
        que el título porque el rotulador no trae flecha y el navegador la
        sustituiría por una de otra fuente, con otro grosor.

        `leading-none` no es cosmético: sin él, la caja de línea de la
        flecha hacía el enlace 1 px más alto que el título solo, y el
        esqueleto de carga reserva ese alto. Medido en los diez proyectos a
        328 px de ancho: con él, 44 px con flecha y sin ella.

        Se mueve con `transform`, que no recalcula el layout, y solo con
        `motion-safe`: con `prefers-reduced-motion` se queda quieta.
      */}
      <span
        aria-hidden="true"
        className="text-red font-daughter ml-2 inline-block text-[0.8em] leading-none transition-transform duration-200 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
      >
        →
      </span>
    </Link>
  )
}
