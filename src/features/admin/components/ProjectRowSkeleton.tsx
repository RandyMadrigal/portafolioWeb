import { RoughBox } from '../../../components/ui/RoughBox'
import { Skeleton } from '../../../components/ui/Skeleton'
import { SkeletonText } from '../../../components/ui/SkeletonText'

/** Tantas etiquetas como muestra ProjectRow antes de resumir en «+N». */
const ETIQUETAS = 3
/**
 * Líneas del resumen. Medido en la lista real: 3, 2 y 2 líneas. Se toma la
 * más repetida, porque cada fila se mide por su cuenta (no hay rejilla que
 * las iguale) y el largo del texto no se sabe antes de recibirlo.
 */
const LINEAS_RESUMEN = 2

interface ProjectRowSkeletonProps {
  index: number
}

/**
 * El sitio que ocupará una fila de la lista del panel mientras carga.
 *
 * Copia el marco y las cuatro zonas de `ProjectRow`: los controles de orden
 * (dos botones de 44 px y el óvalo de posición), la captura (`md:w-40` con su
 * proporción), el bloque de texto flexible y las columnas de estado y acciones.
 * En móvil se apilan igual, porque reutiliza el mismo `contentClassName`.
 */
export function ProjectRowSkeleton({ index }: ProjectRowSkeletonProps) {
  return (
    <RoughBox
      id={`admin-row-skeleton-${index}`}
      className="h-auto w-full"
      contentClassName="flex flex-col gap-4 p-4 md:flex-row md:items-center"
    >
      <div className="flex shrink-0 items-center gap-3">
        <div className="flex flex-col gap-1">
          <Skeleton className="h-11 w-11" />
          <Skeleton className="h-11 w-11" />
        </div>
        <Skeleton className="h-10 w-10" />
      </div>

      <Skeleton className="aspect-[16/11] w-full shrink-0 md:w-40" />

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {/* El título (`text-xl` → 28 px) comparte fila con la insignia de
            destacado (32 px), que es la que manda cuando el proyecto lo es. */}
        <div className="flex flex-wrap items-center gap-2">
          <Skeleton className="h-7 w-1/2" />
          <Skeleton className="h-8 w-36" />
        </div>
        <SkeletonText lines={LINEAS_RESUMEN} lineClassName="h-6" />
        <div className="flex flex-wrap items-center gap-2">
          {Array.from({ length: ETIQUETAS }).map((_, etiqueta) => (
            <Skeleton key={etiqueta} className="h-9 w-20" />
          ))}
        </div>
      </div>

      <Skeleton className="h-6 w-24 shrink-0" />

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <Skeleton className="h-11 w-20" />
        <Skeleton className="h-11 w-24" />
        <Skeleton className="h-11 w-24" />
      </div>
    </RoughBox>
  )
}
