import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { RoughBox } from '../../../components/ui/RoughBox'
import { getMediaUrl } from '../../../lib/storage'
import { IMAGEN, imagenSchema, type ProjectFormValues } from '../lib/projectSchema'
import { deleteProjectImage, uploadProjectImage } from '../services/storageService'
import { Apartado } from './Apartado'

const OPCIONES = { shouldValidate: true, shouldDirty: true } as const

const BOTON = 'font-daughter focus-ring flex min-h-11 items-center justify-center px-4 text-base'

const MB = IMAGEN.tamanoMaximoBytes / 1024 / 1024

export function ProjectFormImage({ guardado }: { guardado: boolean }) {
  const { control, setValue } = useFormContext<ProjectFormValues>()
  const rutaActual = useWatch({ control, name: 'image_path' })

  const entradaRef = useRef<HTMLInputElement>(null)
  const [subiendo, setSubiendo] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [encima, setEncima] = useState(false)

  /*
   * La imagen se sube al elegirla, pero image_path solo se persiste al
   * guardar el formulario. Si se sale sin guardar, el archivo quedaría
   * huérfano en el bucket: ocupando sitio y sin que ningún proyecto lo use.
   * Estas referencias permiten limpiarlo al desmontar.
   */
  const subidasAqui = useRef(new Set<string>())
  const estado = useRef({ ruta: rutaActual, guardado })

  // Se sincroniza en un efecto, no durante el render: escribir una ref
  // mientras React pinta puede dejarla desfasada respecto a lo que se ve.
  useEffect(() => {
    estado.current = { ruta: rutaActual, guardado }
  }, [rutaActual, guardado])

  useEffect(() => {
    const subidas = subidasAqui.current
    const alSalir = estado

    return () => {
      if (alSalir.current.guardado) return
      const { ruta } = alSalir.current
      if (ruta && subidas.has(ruta)) void deleteProjectImage(ruta)
    }
  }, [])

  const urlActual = getMediaUrl(rutaActual)

  const procesar = async (archivo: File | undefined) => {
    if (!archivo) return
    setError(null)

    const revisado = imagenSchema.safeParse(archivo)
    if (!revisado.success) {
      setError(revisado.error.issues[0]?.message ?? 'Ese archivo no vale.')
      return
    }

    setSubiendo(true)
    try {
      const anterior = rutaActual
      const ruta = await uploadProjectImage(revisado.data)
      subidasAqui.current.add(ruta)
      setValue('image_path', ruta, OPCIONES)
      // Se borra la vieja DESPUÉS de que la nueva esté arriba: si la subida
      // falla, el proyecto se queda con la captura que ya tenía.
      if (anterior) await deleteProjectImage(anterior)
    } catch (fallo) {
      setError(fallo instanceof Error ? fallo.message : 'No se pudo subir la imagen.')
    } finally {
      setSubiendo(false)
    }
  }

  const alSoltar = (evento: DragEvent<HTMLDivElement>) => {
    evento.preventDefault()
    setEncima(false)
    void procesar(evento.dataTransfer.files[0])
  }

  const alElegir = (evento: ChangeEvent<HTMLInputElement>) => {
    void procesar(evento.target.files?.[0])
    // Permite volver a elegir el mismo archivo tras un error.
    evento.target.value = ''
  }

  const quitar = async () => {
    if (!rutaActual) return
    setValue('image_path', null, OPCIONES)
    await deleteProjectImage(rutaActual)
  }

  return (
    <Apartado
      numero={3}
      titulo="Captura o GIF"
      ayuda={`1200 × 630 · JPG, PNG, WEBP o GIF · máximo ${MB} MB.`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        {urlActual ? (
          <img
            src={urlActual}
            alt="Captura actual del proyecto"
            className="border-ink aspect-[16/11] w-full border-2 object-cover sm:w-1/2"
          />
        ) : (
          <div className="border-soft text-soft font-marker flex aspect-[16/11] w-full items-center justify-center border-2 border-dashed text-sm sm:w-1/2">
            sin captura
          </div>
        )}

        <div
          onDragOver={(evento) => {
            evento.preventDefault()
            setEncima(true)
          }}
          onDragLeave={() => setEncima(false)}
          onDrop={alSoltar}
          className="w-full sm:w-1/2"
        >
          <RoughBox
            id="zona-imagen"
            variant={encima ? 'default' : 'group'}
            className="h-auto w-full"
            contentClassName="flex flex-col items-center gap-2 p-5 text-center"
          >
            <p className="font-marker text-lg">
              {subiendo ? 'Subiendo…' : 'Suelta aquí otra imagen'}
            </p>
            <p className="font-daughter text-soft text-base">o elígela desde tu equipo</p>
            {/* El fallo real: subir y creer que ya está guardada. */}
            <p className="font-daughter text-soft text-sm">se guarda al pulsar «Guardar cambios»</p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                disabled={subiendo}
                onClick={() => entradaRef.current?.click()}
                className={`${BOTON} border-ink border-2 disabled:opacity-40`}
              >
                {rutaActual ? 'Reemplazar' : 'Elegir imagen'}
              </button>

              {rutaActual && (
                <button
                  type="button"
                  disabled={subiendo}
                  onClick={() => void quitar()}
                  className={`${BOTON} text-red decoration-red underline underline-offset-4`}
                >
                  Quitar
                </button>
              )}
            </div>

            <input
              ref={entradaRef}
              type="file"
              accept={IMAGEN.tiposPermitidos.join(',')}
              onChange={alElegir}
              className="hidden"
            />
          </RoughBox>

          {error && (
            <p role="alert" className="font-daughter text-red mt-2 text-base">
              · {error}
            </p>
          )}
        </div>
      </div>
    </Apartado>
  )
}
