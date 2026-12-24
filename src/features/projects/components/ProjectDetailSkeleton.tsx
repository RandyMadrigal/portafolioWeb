import { Skeleton } from '../../../components/ui/Skeleton'
import { SkeletonText } from '../../../components/ui/SkeletonText'

/**
 * Líneas que ocupa la descripción, con los saltos de línea ya respetados
 * (`whitespace-pre-line`). Mediana de los proyectos cargados. Es la única
 * fila del esqueleto que no puede ser exacta: el largo del texto no se sabe
 * hasta recibirlo.
 *
 * Siguen haciendo falta dos números porque el ancho cambia el reparto por
 * completo. Las 12 de móvil son la mediana medida sobre los nueve proyectos a
 * 390 px; con las 17 de antes, medidas cuando solo había tres y los tres
 * largos, el esqueleto sobraba 170 px en el proyecto mediano. En móvil la descripción ya no va arriba, pero sigue en la página:
 * si no se reserva su sitio, la mitad de abajo pega un salto de unos 800 px
 * al llegar los datos.
 */
const LINEAS_DESCRIPCION = { movil: 12, escritorio: 8 }
/**
 * Etiquetas de media; en el detalle se muestran todas, y los proyectos
 * cargados tienen entre 4 y 11. Los anchos están repartidos para que la fila
 * salte a dos líneas en móvil, igual que hacen las etiquetas reales.
 */
const ANCHO_ETIQUETAS = ['w-24', 'w-20', 'w-24', 'w-20']
/** Alto de un Button, medido: `min-h-11` más `py-3` sobre texto de 21 px. */
const ALTO_BOTON = 'h-[55.5px]'

/**
 * El sitio que ocupará la cabecera del detalle mientras carga.
 *
 * Copia las clases de la primera `section` de `ProjectDetail`: el enlace de
 * volver (`min-h-11`), el `PageTitle` (`leading-none`, así que su alto es el
 * tamaño de letra: 48 / 60 / 84 px), la descripción (`leading-relaxed` sobre
 * 19 y 22 px) y las dos filas de etiquetas y botones.
 *
 * No reserva sitio para el flujo, la demo ni el pseudocódigo: esas secciones
 * dependen de los datos y puede que el proyecto no las tenga. Reservarlas
 * provocaría el salto que el esqueleto trata de evitar, solo que al revés.
 */
export function ProjectDetailSkeleton() {
  return (
    <div className="flex flex-col gap-12">
      <section className="flex flex-col items-start gap-4">
        <Skeleton className="h-11 w-48" />
        {/* El título es `leading-none`, así que su alto es el tamaño de letra
            por línea: 48 / 60 / 84 px. En móvil reserva dos líneas (96 px)
            porque a 375 px dos de los tres nombres ya se parten. */}
        <Skeleton className="h-24 w-3/4 md:h-[60px] lg:h-[84px]" />

        {/* Dos bloques y no uno con clases responsive: lo que cambia entre
            móvil y escritorio es el número de líneas, no su alto, y eso no se
            puede expresar con un breakpoint dentro de un solo SkeletonText. */}
        {/* En móvil, lo de arriba es el resumen, la captura y los dos botones;
            la descripción baja al final. En escritorio sigue siendo lo mismo
            que antes: solo la descripción. */}
        <div className="flex w-full flex-col gap-4 md:hidden">
          <SkeletonText lines={2} lineClassName="h-[30.875px]" />
          <Skeleton className="aspect-[16/11] w-full" />
          <div className="flex gap-2">
            <Skeleton className="h-[51px] flex-1" />
            <Skeleton className="h-[51px] flex-1" />
          </div>
        </div>
        <div className="hidden w-full max-w-[60ch] md:block">
          <SkeletonText lines={LINEAS_DESCRIPCION.escritorio} lineClassName="h-[35.75px]" />
        </div>

        <div className="flex flex-wrap gap-2">
          {ANCHO_ETIQUETAS.map((ancho, etiqueta) => (
            <Skeleton key={etiqueta} className={`h-9 ${ancho}`} />
          ))}
        </div>

        <div className="hidden flex-wrap gap-3 md:flex">
          <Skeleton className={`${ALTO_BOTON} w-44`} />
          <Skeleton className={`${ALTO_BOTON} w-56`} />
        </div>

        {/* En móvil la descripción cierra la sección, detrás de las etiquetas. */}
        <div className="w-full max-w-[60ch] md:hidden">
          <SkeletonText lines={LINEAS_DESCRIPCION.movil} lineClassName="h-[30.875px]" />
        </div>
      </section>

      <output className="sr-only">Cargando el proyecto…</output>
    </div>
  )
}
