import { useFormContext, useWatch } from 'react-hook-form'
import { FormField } from '../../../components/ui/FormField'
import { RoughTextarea } from '../../../components/ui/RoughTextarea'
import type { ProjectFormValues } from '../lib/projectSchema'
import { Apartado } from './Apartado'

/**
 * Líneas recomendadas, no un tope: el diseño sugiere 8 para que el bloque
 * quepa, pero Postgres solo limita los caracteres. Si Zod bloqueara a las 8
 * líneas, la validación del cliente sería más estricta que la de la base por
 * un motivo estético, y las dos dejarían de contar la misma historia.
 */
const LINEAS_RECOMENDADAS = 8

export function ProjectFormPseudocode() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ProjectFormValues>()

  const codigo = useWatch({ control, name: 'pseudocode' }) ?? ''
  const slug = useWatch({ control, name: 'slug' })
  const lineas = codigo === '' ? 0 : codigo.split('\n').length
  const seExcede = lineas > LINEAS_RECOMENDADAS

  return (
    <Apartado
      numero={5}
      titulo="Pseudocódigo"
      ayuda="Usa dos espacios por nivel. Se muestra tal cual en el detalle."
    >
      <FormField
        htmlFor="pseudocode"
        label="Cómo funciona"
        error={errors.pseudocode?.message}
        hint={
          <span className="flex flex-wrap justify-between gap-2">
            <span>archivo: {slug ? `${slug}.pseudo` : '…'}</span>
            <span className={seExcede ? 'text-red' : undefined}>
              {lineas} / {LINEAS_RECOMENDADAS} líneas
              {seExcede && ' · se va a ver muy alto'}
            </span>
          </span>
        }
      >
        <RoughTextarea
          id="pseudocode"
          rows={8}
          spellCheck={false}
          placeholder={'cada mañana:\n  para cada suscriptor\n    enviar(frase)\nfin'}
          invalid={Boolean(errors.pseudocode)}
          {...register('pseudocode')}
        />
      </FormField>
    </Apartado>
  )
}
