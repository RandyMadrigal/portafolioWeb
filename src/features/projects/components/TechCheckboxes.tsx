import { RoughCheckbox } from '../../../components/ui/RoughCheckbox'
import { Skeleton } from '../../../components/ui/Skeleton'
import { MAX_OPCIONES_FILTRO, alternar } from '../lib/tech-filter'

/**
 * Dos columnas, no una.
 *
 * Con las cuatro opciones fijas de antes, una columna cabía al lado del rombo.
 * Ahora son ocho salidas de los proyectos, y en una sola columna la lista medía
 * más del doble que el rombo que tiene al lado. En dos quedan cuatro filas, casi
 * lo que ocupaba la lista anterior de cinco.
 *
 * `w-max` y columnas `auto`, no `grid-cols-2`: con columnas de 1fr el
 * fieldset se encogía a su ancho mínimo (73 px medidos) y «JavaScript» se
 * montaba sobre la casilla de al lado. Así cada columna mide lo que mide su
 * etiqueta más larga.
 *
 * `grid-flow-col` con cuatro filas para que la lista se lea hacia abajo y
 * luego siga en la otra columna. Por filas, el orden por frecuencia salía en
 * zigzag y no se entendía que estuviera ordenada.
 */
const REJILLA =
  'grid w-max grid-flow-col grid-rows-4 grid-cols-[auto_auto] justify-start gap-x-6 gap-y-2'

interface TechCheckboxesProps {
  /** Las casillas se pintan dos veces, en la página y en la hoja: sus ids no pueden repetirse. */
  idPrefix: string
  /** Las tecnologías que se ofrecen, ya ordenadas. Salen de los proyectos. */
  opciones: string[]
  selected: string[]
  onChange: (selected: string[]) => void
}

export function TechCheckboxes({ idPrefix, opciones, selected, onChange }: TechCheckboxesProps) {
  return (
    <fieldset>
      <legend className="sr-only">Filtrar por tecnología</legend>

      <div className={REJILLA}>
        {opciones.map((tech) => (
          <RoughCheckbox
            key={tech}
            id={`${idPrefix}-${tech}`}
            label={tech}
            checked={selected.includes(tech)}
            onChange={() => onChange(alternar(selected, tech))}
          />
        ))}
      </div>

      {/* Fuera de la rejilla y a todo el ancho: «Todas» no es una tecnología,
          es quitar el filtro. Metida entre las otras parecía una más. */}
      <RoughCheckbox
        id={`${idPrefix}-all`}
        label="Todas"
        checked={selected.length === 0}
        onChange={() => onChange([])}
      />
    </fieldset>
  )
}

/**
 * El hueco de las casillas mientras cargan los proyectos.
 *
 * Hace falta porque las opciones ya no son fijas: antes venían de profile.ts y
 * se pintaban al instante, y ahora salen de los datos. Sin esto, el filtro
 * aparecería vacío y las casillas caerían de golpe al llegar la respuesta.
 *
 * Copia la rejilla y el `min-h-11` de [RoughCheckbox] para medir lo mismo. El
 * número de bloques es fijo porque el de opciones también lo es
 * ([MAX_OPCIONES_FILTRO]): por eso el hueco se puede clavar.
 */
export function TechCheckboxesSkeleton() {
  return (
    <div>
      <output className="sr-only">Cargando los filtros…</output>
      <div className={REJILLA} aria-hidden="true">
        {Array.from({ length: MAX_OPCIONES_FILTRO }, (_, i) => (
          <div key={i} className="flex min-h-11 items-center gap-2">
            <Skeleton className="h-5 w-5 shrink-0" />
            <Skeleton className="h-4 w-20" />
          </div>
        ))}
      </div>
      <div className="flex min-h-11 items-center gap-2" aria-hidden="true">
        <Skeleton className="h-5 w-5 shrink-0" />
        <Skeleton className="h-4 w-16" />
      </div>
    </div>
  )
}
