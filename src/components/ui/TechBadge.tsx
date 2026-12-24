import { nombreCanonico } from '../../lib/technologies'
import { iconoDeTecnologia } from '../../lib/tech-icons'

/**
 * Etiqueta de tecnología con su logotipo y su color de marca.
 *
 * Es una pastilla de CSS y no una forma de Rough.js: estos son logos reales y
 * dibujarlos a mano los haría irreconocibles. Para las etiquetas dibujadas del
 * resto del sitio está `Tag`.
 *
 * Normaliza el nombre al pintarlo, igual que `Tag`, para que se vean iguales
 * aunque en la base de datos haya filas con otra forma de escribirlas.
 */
export function TechBadge({ children, className }: { children: string; className?: string }) {
  const nombre = nombreCanonico(children)
  const icono = iconoDeTecnologia(nombre)

  return (
    <span
      className={`font-daughter inline-flex min-h-7 items-center gap-1.5 rounded-full px-3 py-1 text-base leading-none ${
        // Sin logo conocido: pastilla con el borde del sitio, para que no
        // desaparezca entre las de color.
        icono ? '' : 'border-ink text-ink border-2 border-dashed'
      } ${className ?? ''}`}
      style={icono ? { backgroundColor: icono.color, color: icono.textColor } : undefined}
    >
      {icono && (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3.5 w-3.5 shrink-0 fill-current">
          <path d={icono.path} />
        </svg>
      )}
      {nombre}
    </span>
  )
}
