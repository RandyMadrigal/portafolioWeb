import { RoughBox } from '../../../components/ui/RoughBox'
import { Skeleton } from '../../../components/ui/Skeleton'
import { SkeletonText } from '../../../components/ui/SkeletonText'

/**
 * Anchos de las tres etiquetas que muestra ProjectCard antes de resumir en
 * «+N», y del contador. No son decorativos: deciden a qué ancho la fila salta
 * de línea, y cada salto son 32 px que el esqueleto acierta o falla.
 *
 * La regla no es la mediana sino el máximo: en una rejilla, la fila entera
 * mide lo que la tarjeta más alta, así que el esqueleto tiene que reproducir
 * esa y no la del medio. De ahí los dos juegos y la prop `masAlta`.
 *
 * Medido con los tres proyectos de hoy; el ancho útil de una tarjeta de
 * `/proyectos` es de 281 px a 360, 317 a 768, 242 a 1024 y 327 a 1280. Al
 * cargar los proyectos que faltan hay que volver a comparar la altura real
 * con la del esqueleto.
 */
const ANCHO_ETIQUETAS = {
  // 288 px de etiquetas más 16 de huecos: 304. La tarjeta principal da 308
  // de ancho a 768 px, así que las tres caben en una fila y solo baja el
  // contador, que es 12 px más bajo que una etiqueta. Con los 292 de antes
  // sumaban 308 justos, el límite exacto, y se caía una etiqueta entera.
  alta: ['w-24', 'w-28', 'w-20'],
  normal: ['w-24', 'w-24', 'w-20'], // 288 px: dos filas solo por debajo de 288.
}
/**
 * El contador «+N» mide dos o tres caracteres, no una etiqueta entera.
 *
 * 16 px y no 12: con las tres etiquetas suma 328, y lo que decide el alto de
 * la fila no es su ancho sino si cabe o no. A 326 px de columna (tres
 * columnas a 1280) tiene que bajar, como baja el «+4» real, que suma 329.
 */
const ANCHO_CONTADOR = 'w-4'

/**
 * Líneas que ocupa el resumen más largo en cada tramo de ancho. No es una
 * propiedad de la tarjeta sino de la rejilla que la contiene: en `/proyectos`
 * son tres columnas desde `lg`, así que entre `lg` y `xl` la tarjeta se queda
 * en 242 px —lo más estrecha que llega a ser— y el resumen pasa a tres
 * líneas; en la portada son dos columnas y la tarjeta llega a 550 px, donde
 * el mismo texto cabe en una. Por eso lo decide quien dibuja la rejilla.
 */
export const LINEAS_RESUMEN_POR_DEFECTO = { base: 2, lg: 3, xl: 2 }

/** Mismas clases que `LAYOUT_CONFIG` en ProjectCard: si cambias una, cambia la otra. */
const LAYOUT_CONFIG = {
  vertical: { box: '', media: 'w-full', title: 'h-8' },
  horizontal: {
    box: 'md:flex-row md:items-center md:gap-8 md:p-5',
    media: 'w-full md:w-1/2 md:shrink-0',
    // El título de la tarjeta destacada crece a `text-4xl` desde `md`: 40 px.
    title: 'h-8 md:h-10',
  },
} as const

interface LineasResumen {
  /** Por debajo de `lg`. */
  base: number
  /** Entre `md` y `lg`. Si falta, se usa `base`. */
  md?: number
  /** Entre `lg` y `xl`. */
  lg: number
  /** Desde `xl`. */
  xl: number
}

interface ProjectCardSkeletonProps {
  index: number
  layout?: keyof typeof LAYOUT_CONFIG
  /**
   * Marca la tarjeta que fija el alto de su fila en la rejilla: la de
   * etiquetas más largas. Es la primera de cada fila que no sea la destacada.
   */
  masAlta?: boolean
  /**
   * Alto del nombre, para la tarjeta cuyo título se parte en varias líneas.
   *
   * Lo pasa quien dibuja la rejilla, con la clase escrita entera, porque
   * depende del ancho de columna y no de la tarjeta: en Inicio son dos
   * columnas y el nombre más largo («Portal de carga de documentos», 29
   * caracteres) vuelve a una línea desde `lg` (`h-16 lg:h-8`); en /proyectos
   * son tres y se parte a cualquier ancho (`h-16`).
   *
   * Va aparte de `masAlta` y de `lineasResumen` porque las tres no coinciden:
   * la tarjeta de más tecnologías no es la del nombre más largo ni la del
   * resumen más largo.
   */
  altoNombre?: string
  lineasResumen?: LineasResumen
}

/**
 * El sitio que ocupará una tarjeta de proyecto mientras carga.
 *
 * Cada fila copia las clases de `ProjectCard` para medir lo mismo: el marco
 * (`contentClassName`), la proporción de la captura, el alto de la caja de
 * línea del título (`text-2xl` → 32 px) y del resumen (`text-base` → 24 px),
 * el alto de un `Tag` (36 px) y el del botón de la demo (55.5 px).
 * Si cambias una fila allí, cambia la de aquí.
 */
export function ProjectCardSkeleton({
  index,
  layout = 'vertical',
  masAlta = false,
  altoNombre,
  lineasResumen = LINEAS_RESUMEN_POR_DEFECTO,
}: ProjectCardSkeletonProps) {
  const config = LAYOUT_CONFIG[layout]
  const altoTitulo = altoNombre ?? config.title

  return (
    <RoughBox
      id={`project-card-skeleton-${index}`}
      className="h-full w-full"
      contentClassName={`flex h-full flex-col gap-3 p-4 ${config.box}`}
    >
      <Skeleton className={`aspect-[16/11] ${config.media}`} />

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <Skeleton className={`${altoTitulo} w-2/3`} />

        {/* Un bloque por tramo, y solo uno visible: lo que cambia con el ancho
            es el número de líneas, no su alto, y eso no cabe en un breakpoint
            dentro de un mismo SkeletonText. Los ocultos no son hijos del flex,
            así que no añaden su `gap`. */}
        <div className="md:hidden">
          <SkeletonText lines={lineasResumen.base} lineClassName="h-6" />
        </div>
        <div className="hidden md:max-lg:block">
          <SkeletonText lines={lineasResumen.md ?? lineasResumen.base} lineClassName="h-6" />
        </div>
        <div className="hidden lg:max-xl:block">
          <SkeletonText lines={lineasResumen.lg} lineClassName="h-6" />
        </div>
        <div className="hidden xl:block">
          <SkeletonText lines={lineasResumen.xl} lineClassName="h-6" />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(masAlta ? ANCHO_ETIQUETAS.alta : ANCHO_ETIQUETAS.normal).map((ancho, etiqueta) => (
            <Skeleton key={etiqueta} className={`h-9 ${ancho}`} />
          ))}
          {/* El contador «+N» de las etiquetas que no caben. */}
          <Skeleton className={`h-6 ${ANCHO_CONTADOR}`} />
        </div>

        {/* `mt-auto` igual que en la tarjeta real, para que al estirarse en la
            rejilla los enlaces caigan abajo en los dos casos. El primer bloque
            es el botón amarillo de la demo y el segundo el enlace al código. */}
        <div className="mt-auto flex flex-wrap items-center gap-4">
          <Skeleton className="h-[55.5px] w-36" />
          <Skeleton className="h-11 w-28" />
        </div>
      </div>
    </RoughBox>
  )
}
