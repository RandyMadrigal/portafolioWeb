import { nombreCanonico } from '../../lib/technologies'
import { RoughOval } from './RoughOval'

interface TagProps {
  children: string
  className?: string
}

/**
 * Etiqueta de tecnología.
 *
 * Normaliza el nombre al pintarlo: así las etiquetas se ven iguales aunque en
 * la base de datos queden filas antiguas con otra forma de escribirlas.
 */
export function Tag({ children, className }: TagProps) {
  const nombre = nombreCanonico(children)

  return (
    <RoughOval id={`tag-${nombre}`} size="tag" className={`h-9 w-auto min-w-20 ${className ?? ''}`}>
      {nombre}
    </RoughOval>
  )
}
