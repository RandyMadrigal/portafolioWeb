import { RoughBox } from '../../../components/ui/RoughBox'
import { Skeleton } from '../../../components/ui/Skeleton'
import { SkeletonText } from '../../../components/ui/SkeletonText'

/**
 * Cuántas líneas ocupa el resumen en cada tramo, por posición en la rejilla.
 *
 * No es lo mismo en todos los anchos porque no es propiedad de la tarjeta sino
 * de la rejilla: con una columna manda el resumen más largo de cada tarjeta por
 * separado, y con tres manda el más largo de su fila.
 *
 * Medido con los seis proyectos de hoy (resúmenes de 51 a 75 caracteres):
 * - 360 px, una columna: solo el primero, de 74, pasa a tres líneas.
 * - 768 px, dos columnas: ninguno llega a tres.
 * - 1024 px, tres columnas: la segunda fila llega a tres por el de 75.
 * - 1280 px en adelante: la caja ya es lo bastante ancha para dos.
 */
const LINEAS: Record<number, string> = {
  0: 'tres-en-movil',
  2: 'tres-en-lg',
  3: 'tres-en-lg',
  4: 'tres-en-lg',
}

/**
 * El sitio que ocupará una casilla de «Otros proyectos» mientras carga.
 *
 * Copia fila a fila las medidas de `PracticeProjectCard`: el marco, el enlace
 * del título (44 px de alto táctil con un texto de 20 px dentro), el resumen
 * (`text-base` → caja de línea de 24 px) y la fila de enlaces, también de 44.
 * Si cambias una allí, cambia la de aquí.
 */
export function PracticeProjectCardSkeleton({ index }: { index: number }) {
  const patron = LINEAS[index]

  return (
    <RoughBox
      id={`practice-skeleton-${index}`}
      className="h-full w-full"
      contentClassName="flex h-full flex-col gap-1 p-4"
    >
      <div className="flex min-h-11 items-center">
        <Skeleton className="h-7 w-2/3" />
      </div>

      {/* Las clases van escritas enteras y no compuestas en tiempo de
          ejecución: Tailwind lee el código fuente y no genera una clase que
          solo existe al unir dos cadenas. */}
      {patron === 'tres-en-movil' && (
        <>
          <div className="sm:hidden">
            <SkeletonText lines={3} lineClassName="h-6" />
          </div>
          <div className="hidden sm:block">
            <SkeletonText lines={2} lineClassName="h-6" />
          </div>
        </>
      )}
      {patron === 'tres-en-lg' && (
        <>
          <div className="hidden lg:max-xl:block">
            <SkeletonText lines={3} lineClassName="h-6" />
          </div>
          <div className="lg:max-xl:hidden">
            <SkeletonText lines={2} lineClassName="h-6" />
          </div>
        </>
      )}
      {patron === undefined && <SkeletonText lines={2} lineClassName="h-6" />}

      <div className="mt-auto flex min-h-11 items-center gap-4">
        <Skeleton className="h-5 w-20" />
        <Skeleton className="h-5 w-24" />
      </div>
    </RoughBox>
  )
}
