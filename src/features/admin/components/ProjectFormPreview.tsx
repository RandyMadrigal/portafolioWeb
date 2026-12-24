import { useFormContext, useWatch } from 'react-hook-form'
import { RedNote } from '../../../components/ui/RedNote'
import type { Project } from '../../../types/project'
import { ProjectCard } from '../../projects/components/ProjectCard'
import type { ProjectFormValues } from '../lib/projectSchema'

/**
 * La tarjeta tal como va a salir en el sitio, actualizándose mientras
 * escribes.
 *
 * Reutiliza ProjectCard en vez de dibujar una copia: una tarjeta de mentira
 * que se pareciera a la de verdad dejaría de parecerse en cuanto una de las
 * dos cambiara, y entonces la vista previa mentiría.
 */
export function ProjectFormPreview({ className }: { className?: string }) {
  const { control } = useFormContext<ProjectFormValues>()
  const valores = useWatch({ control })

  const tarjeta: Project = {
    id: 'vista-previa',
    name: valores.name || 'Título del proyecto',
    slug: valores.slug || 'sin-direccion',
    summary: valores.summary || 'Aquí va la descripción corta.',
    description: valores.description ?? '',
    repo: valores.repo ?? '',
    demo: valores.demo || null,
    technologies: valores.technologies?.length ? (valores.technologies as string[]) : ['React'],
    image_path: valores.image_path ?? null,
    flow: null,
    pseudocode: null,
    demo_mode: valores.demo_mode ?? 'enlace',
    featured: valores.featured ?? false,
    visible: valores.visible ?? true,
    sort_order: 0,
    created_at: '',
    updated_at: '',
  }

  return (
    <aside className={`flex flex-col gap-2 ${className ?? ''}`}>
      <p className="font-daughter text-soft text-base">vista previa</p>

      {/*
        Sin eventos: es una imagen de cómo quedará, no una tarjeta usable.
        Pulsar su título navegaría fuera del formulario y perderías lo escrito.
      */}
      <div className="pointer-events-none" aria-hidden="true">
        <ProjectCard project={tarjeta} />
      </div>

      <RedNote>así se verá en el sitio</RedNote>
    </aside>
  )
}
