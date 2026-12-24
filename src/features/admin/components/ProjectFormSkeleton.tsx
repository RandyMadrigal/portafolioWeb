import { Skeleton } from '../../../components/ui/Skeleton'

/**
 * Alto de cada apartado del formulario, medido en el navegador sobre un
 * proyecto ya cargado: datos básicos, enlaces, captura, flujo y pseudocódigo.
 *
 * Son valores representativos, no exactos. Casi todos los campos miden lo
 * mismo vacíos que llenos, pero dos no: el apartado 1 crece con cada
 * tecnología añadida y el 3 cambia según haya captura o no. Da igual
 * afinarlos más de la cuenta.
 */
const ALTO_APARTADOS = ['h-[828px]', 'h-[380px]', 'h-[320px]', 'h-[646px]', 'h-[434px]']
/** Alto de un Button, medido: `min-h-11` más `py-3` sobre texto de 21 px. */
const ALTO_BOTON = 'h-[55.5px]'

/** El sitio que ocupará el formulario del panel mientras carga el proyecto. */
export function ProjectFormSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <Skeleton className="h-11 w-40" />

      <div className="flex flex-col gap-2">
        <Skeleton className="h-7 w-48" />
        <Skeleton className="h-10 w-2/3 md:h-12" />
        <div className="flex flex-wrap items-center gap-3">
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-8 w-36" />
          <Skeleton className="h-8 w-28" />
        </div>
      </div>

      <div className="flex flex-col gap-8 xl:flex-row xl:items-start xl:gap-8">
        {/* La barra de pasos y la vista previa solo existen a partir de xl. */}
        <Skeleton className="hidden h-[648px] w-48 xl:block" />

        <div className="flex min-w-0 flex-1 flex-col gap-6">
          {ALTO_APARTADOS.map((alto, apartado) => (
            <Skeleton key={apartado} className={`w-full ${alto}`} />
          ))}

          <div className="flex flex-wrap items-center gap-3">
            <Skeleton className={`${ALTO_BOTON} w-52`} />
            <Skeleton className={`${ALTO_BOTON} w-36`} />
          </div>
        </div>

        <Skeleton className="hidden h-[554px] xl:block xl:w-72" />
      </div>

      <output className="sr-only">Cargando el proyecto…</output>
    </div>
  )
}
