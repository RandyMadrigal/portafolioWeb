import { useFormContext, useWatch } from 'react-hook-form'
import { FormField } from '../../../components/ui/FormField'
import { RoughInput } from '../../../components/ui/RoughInput'
import { RoughRadio } from '../../../components/ui/RoughRadio'
import type { ProjectFormValues } from '../lib/projectSchema'
import { Apartado } from './Apartado'

const OPCIONES = { shouldValidate: true, shouldDirty: true } as const

const MODOS: { valor: ProjectFormValues['demo_mode']; etiqueta: string }[] = [
  { valor: 'embebida', etiqueta: 'Embebida (iframe)' },
  { valor: 'media', etiqueta: 'GIF o vídeo' },
  { valor: 'enlace', etiqueta: 'Solo enlace' },
]

export function ProjectFormLinks() {
  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = useFormContext<ProjectFormValues>()

  const modo = useWatch({ control, name: 'demo_mode' })

  return (
    <Apartado numero={2} titulo="Enlaces" ayuda="El código y la demo en vivo.">
      <FormField htmlFor="repo" label="Repositorio" error={errors.repo?.message}>
        {/*
          No lleva type="url": no es una URL, es el nombre del repo
          (life_goes_on). Con type="url" el navegador lo rechazaría.
        */}
        <RoughInput
          id="repo"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          invalid={Boolean(errors.repo)}
          {...register('repo')}
        />
      </FormField>

      <FormField htmlFor="demo" label="Demo en vivo" error={errors.demo?.message}>
        <RoughInput
          id="demo"
          type="url"
          inputMode="url"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          invalid={Boolean(errors.demo)}
          {...register('demo')}
        />
      </FormField>

      <fieldset className="flex flex-col gap-1">
        <legend className="font-daughter text-soft text-base">Cómo se muestra la demo</legend>
        <div className="flex flex-wrap gap-6">
          {MODOS.map(({ valor, etiqueta }) => (
            <RoughRadio
              key={valor}
              id={`demo_mode-${valor}`}
              name="demo_mode"
              label={etiqueta}
              checked={modo === valor}
              onChange={() => setValue('demo_mode', valor, OPCIONES)}
            />
          ))}
        </div>
        {errors.demo_mode && (
          <p role="alert" className="font-daughter text-red text-base">
            · {errors.demo_mode.message}
          </p>
        )}
      </fieldset>
    </Apartado>
  )
}
