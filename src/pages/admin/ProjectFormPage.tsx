import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { RoughBox } from '../../components/ui/RoughBox'
import { RoughOval } from '../../components/ui/RoughOval'
import { Toast } from '../../components/ui/Toast'
import { ProjectForm } from '../../features/admin/components/ProjectForm'
import { ProjectFormSkeleton } from '../../features/admin/components/ProjectFormSkeleton'
import { useCreateProject, useUpdateProject } from '../../features/admin/hooks/useAdminProjects'
import type { ProjectFormOutput } from '../../features/admin/lib/projectSchema'
import { fetchProjectById } from '../../features/admin/services/adminProjectsService'

const NUEVO = 'nuevo'

function ProjectFormPage() {
  const { id = NUEVO } = useParams<{ id: string }>()
  const esNuevo = id === NUEVO
  const navigate = useNavigate()

  const [error, setError] = useState<string | null>(null)
  /** Marca que el guardado salió bien, para que el formulario no limpie la imagen al desmontarse. */
  const [guardado, setGuardado] = useState(false)

  const consulta = useQuery({
    queryKey: ['projects', 'admin', id],
    queryFn: () => fetchProjectById(id),
    enabled: !esNuevo,
  })

  const crear = useCreateProject()
  const actualizar = useUpdateProject()
  const guardando = crear.isPending || actualizar.isPending

  const volver = () => navigate('/admin')

  const guardar = (valores: ProjectFormOutput) => {
    setError(null)
    const alTerminar = {
      onSuccess: () => {
        setGuardado(true)
        volver()
      },
      onError: (e: Error) => setError(e.message),
    }

    if (esNuevo) {
      crear.mutate(valores, alTerminar)
      return
    }
    actualizar.mutate({ id, cambios: valores }, alTerminar)
  }

  if (!esNuevo && consulta.isLoading) {
    return <ProjectFormSkeleton />
  }

  if (!esNuevo && consulta.isError) {
    return (
      <RoughBox
        id="form-error"
        className="h-auto w-full max-w-lg"
        contentClassName="flex flex-col items-start gap-3 p-6"
      >
        <p className="font-daughter">{consulta.error.message}</p>
        <Button id="form-volver" variant="secondary" to="/admin">
          Volver a mis proyectos
        </Button>
      </RoughBox>
    )
  }

  const project = consulta.data

  return (
    <div className="flex flex-col gap-6">
      <Link
        to="/admin"
        className="font-daughter decoration-red focus-ring flex min-h-11 w-fit items-center text-base underline underline-offset-4"
      >
        ← Mis proyectos
      </Link>

      <div className="flex flex-col gap-2">
        <p className="font-daughter text-soft text-lg">
          proceso: {esNuevo ? 'nuevo proyecto' : 'editar proyecto'}
        </p>
        <h1 className="font-marker text-4xl md:text-5xl">{project?.name ?? 'Nuevo proyecto'}</h1>

        {project && (
          <div className="font-daughter flex flex-wrap items-center gap-3 text-base">
            <span className={project.visible ? 'text-green' : 'text-soft'}>
              {project.visible ? '✓ visible' : '○ oculto'}
            </span>
            {project.featured && (
              <RoughOval id="form-destacado" variant="end" size="tag" className="h-8 w-36">
                ★ destacado
              </RoughOval>
            )}
            <span className="text-soft">posición {project.sort_order + 1}</span>
          </div>
        )}
      </div>

      <div>
        <ProjectForm
          project={project}
          guardando={guardando}
          guardado={guardado}
          onGuardar={guardar}
          onCancelar={volver}
        />
      </div>

      {error && <Toast variant="error" message={error} onClose={() => setError(null)} />}
    </div>
  )
}

export default ProjectFormPage
