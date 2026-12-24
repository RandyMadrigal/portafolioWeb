import { Skeleton } from './Skeleton'

/** La última línea de un párrafo casi nunca llega al margen. */
const ANCHO_ULTIMA = 'w-3/5'
/** Alto de la barra dentro de su caja de línea: el resto es el interlineado. */
const ALTO_BARRA = 'h-[60%]'

interface SkeletonTextProps {
  /** Cuántas líneas ocupa el texto real. */
  lines?: number
  /**
   * Alto de la caja de línea del texto real, o sea su `line-height`.
   * Ej.: `h-6` para `text-base` (16 px con interlineado 1.5).
   */
  lineClassName?: string
  className?: string
}

/**
 * Texto en carga, respetando su caja de línea.
 *
 * La barra gris no ocupa toda la línea sino el 60 % centrado: así el bloque
 * mide exactamente lo que medirá el párrafo, pero se lee como texto y no como
 * un rectángulo macizo.
 */
export function SkeletonText({ lines = 1, lineClassName = 'h-6', className }: SkeletonTextProps) {
  return (
    <div aria-hidden="true" className={`flex flex-col ${className ?? ''}`}>
      {Array.from({ length: lines }).map((_, indice) => {
        const esUltima = indice === lines - 1 && lines > 1

        return (
          <div key={indice} className={`flex items-center ${lineClassName}`}>
            <Skeleton className={`${ALTO_BARRA} ${esUltima ? ANCHO_ULTIMA : 'w-full'}`} />
          </div>
        )
      })}
    </div>
  )
}
