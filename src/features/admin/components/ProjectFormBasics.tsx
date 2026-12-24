import { useFormContext, useWatch } from 'react-hook-form'
import { FormField } from '../../../components/ui/FormField'
import { RoughCheckbox } from '../../../components/ui/RoughCheckbox'
import { RoughInput } from '../../../components/ui/RoughInput'
import { RoughTextarea } from '../../../components/ui/RoughTextarea'
import { LIMITES, type ProjectFormValues } from '../lib/projectSchema'
import { Apartado } from './Apartado'
import { TechnologiesField } from './TechnologiesField'

/** Los controles dibujados no pasan por register: se escriben con setValue. */
const OPCIONES = { shouldValidate: true, shouldDirty: true } as const

export function ProjectFormBasics() {
  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = useFormContext<ProjectFormValues>()

  const slug = useWatch({ control, name: 'slug' })
  const resumen = useWatch({ control, name: 'summary' }) ?? ''
  const tecnologias = useWatch({ control, name: 'technologies' })
  const visible = useWatch({ control, name: 'visible' })
  const destacado = useWatch({ control, name: 'featured' })

  return (
    <Apartado numero={1} titulo="Datos básicos" ayuda="Lo que se ve en la tarjeta del proyecto.">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField htmlFor="name" label="Título" error={errors.name?.message}>
          <RoughInput id="name" invalid={Boolean(errors.name)} {...register('name')} />
        </FormField>

        <FormField
          htmlFor="slug"
          label="Slug (dirección)"
          error={errors.slug?.message}
          hint={slug ? `/proyectos/${slug}` : undefined}
        >
          {/*
            autoCapitalize="none": en móvil el teclado pone mayúscula a la
            primera letra, y el slug solo admite minúsculas (lo rechazan el
            esquema Zod y el CHECK de Postgres).
          */}
          <RoughInput
            id="slug"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            invalid={Boolean(errors.slug)}
            {...register('slug')}
          />
        </FormField>
      </div>

      <FormField
        htmlFor="summary"
        label="Descripción corta"
        error={errors.summary?.message}
        hint={
          <span className="block text-right">
            {resumen.length} / {LIMITES.resumen.max}
          </span>
        }
      >
        <RoughTextarea
          id="summary"
          rows={2}
          invalid={Boolean(errors.summary)}
          {...register('summary')}
        />
      </FormField>

      <FormField
        htmlFor="description"
        label="Descripción larga (la del detalle)"
        error={errors.description?.message}
      >
        <RoughTextarea
          id="description"
          rows={4}
          invalid={Boolean(errors.description)}
          {...register('description')}
        />
      </FormField>

      <FormField htmlFor="technologies" label="Tecnologías" error={errors.technologies?.message}>
        <TechnologiesField
          value={tecnologias}
          onChange={(nuevas) => setValue('technologies', nuevas, OPCIONES)}
          invalid={Boolean(errors.technologies)}
        />
      </FormField>

      <div className="flex flex-wrap gap-6">
        <RoughCheckbox
          id="visible"
          label="Visible en el sitio"
          checked={visible}
          onChange={(valor) => setValue('visible', valor, OPCIONES)}
        />
        <RoughCheckbox
          id="featured"
          label="Destacado"
          checked={destacado}
          onChange={(valor) => setValue('featured', valor, OPCIONES)}
        />
      </div>

      {/* La casilla decide dos cosas a la vez y no es evidente ninguna. */}
      <p className="font-daughter text-soft text-base">
        Un proyecto destacado sale en Inicio y en la rejilla de arriba de Proyectos. Si no lo
        marcas, aparece igual, pero en la lista de abajo.
      </p>
    </Apartado>
  )
}
