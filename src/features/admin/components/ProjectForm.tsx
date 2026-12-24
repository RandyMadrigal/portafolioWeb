import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm, type FieldErrors } from 'react-hook-form'
import { Button } from '../../../components/ui/Button'
import { useAvisoDeSalida } from '../../../hooks/useAvisoDeSalida'
import { leerFlujo } from '../../../lib/project-flow'
import type { Project } from '../../../types/project'
import { projectSchema, type ProjectFormOutput, type ProjectFormValues } from '../lib/projectSchema'
import { ProjectFormBasics } from './ProjectFormBasics'
import { ProjectFormFlow } from './ProjectFormFlow'
import { ProjectFormImage } from './ProjectFormImage'
import { ProjectFormLinks } from './ProjectFormLinks'
import { ProjectFormPreview } from './ProjectFormPreview'
import { ProjectFormPseudocode } from './ProjectFormPseudocode'
import { ProjectFormSteps } from './ProjectFormSteps'

const VALORES_NUEVOS: ProjectFormValues = {
  name: '',
  slug: '',
  summary: '',
  description: '',
  repo: '',
  demo: '',
  technologies: [],
  demo_mode: 'embebida',
  image_path: null,
  flow: { problem: '', decision: '', solution: '', result: '' },
  pseudocode: '',
  featured: false,
  visible: true,
}

interface ProjectFormProps {
  /** El proyecto a editar, o undefined para crear uno nuevo. */
  project?: Project
  guardando: boolean
  /** Ya se guardó con éxito: al desmontar no hay que limpiar la imagen subida. */
  guardado: boolean
  onGuardar: (valores: ProjectFormOutput) => void
  onCancelar: () => void
}

/**
 * Arma el formulario y reparte sus apartados.
 *
 * Usa FormProvider en vez de pasar `register` y `errors` por props: con cinco
 * apartados, el encadenado sería ruido en cada uno, y useFormContext es la
 * forma que React Hook Form da para esto.
 */
export function ProjectForm({
  project,
  guardando,
  guardado,
  onGuardar,
  onCancelar,
}: ProjectFormProps) {
  const metodos = useForm<ProjectFormValues, unknown, ProjectFormOutput>({
    resolver: zodResolver(projectSchema),
    defaultValues: project ? aValoresDeFormulario(project) : VALORES_NUEVOS,
  })

  /*
   * Tras guardar bien, la página navega a /admin y este componente se
   * desmonta, así que el aviso se quita solo: guardar y cerrar no avisa.
   */
  useAvisoDeSalida(metodos.formState.isDirty)

  /**
   * Al fallar la validación, lleva al primer apartado con errores. Es lo que
   * anota el diseño ("si no: te lleva al paso 2"): con cinco apartados, un
   * mensaje rojo fuera de pantalla no se encuentra.
   */
  const alFallar = (errores: FieldErrors<ProjectFormValues>) => {
    const primero = ORDEN_DE_CAMPOS.findIndex((campos) => campos.some((campo) => campo in errores))
    if (primero === -1) return
    document.getElementById(`paso-${primero + 1}`)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <FormProvider {...metodos}>
      <div className="flex flex-col gap-8 xl:flex-row xl:items-start xl:gap-8">
        <ProjectFormSteps className="hidden xl:sticky xl:top-24 xl:flex" />

        <form
          onSubmit={metodos.handleSubmit(onGuardar, alFallar)}
          className="flex min-w-0 flex-1 flex-col gap-6"
          noValidate
        >
          <ProjectFormBasics />
          <ProjectFormLinks />
          <ProjectFormImage guardado={guardado} />
          <ProjectFormFlow />
          <ProjectFormPseudocode />

          <div className="flex flex-wrap items-center gap-3">
            <Button id="form-guardar" type="submit" disabled={guardando}>
              {guardando ? 'Guardando…' : 'Guardar cambios'}
            </Button>
            <Button id="form-cancelar" variant="secondary" onClick={onCancelar}>
              Cancelar
            </Button>
          </div>
        </form>

        <ProjectFormPreview className="hidden xl:sticky xl:top-24 xl:block xl:w-72" />
      </div>
    </FormProvider>
  )
}

/** Los campos de cada apartado, en el mismo orden que la barra de pasos. */
const ORDEN_DE_CAMPOS: (keyof ProjectFormValues)[][] = [
  ['name', 'slug', 'summary', 'description', 'technologies', 'visible', 'featured'],
  ['repo', 'demo', 'demo_mode'],
  ['image_path'],
  ['flow'],
  ['pseudocode'],
]

function aValoresDeFormulario(project: Project): ProjectFormValues {
  return {
    name: project.name,
    slug: project.slug,
    summary: project.summary ?? '',
    description: project.description,
    repo: project.repo,
    demo: project.demo ?? '',
    technologies: project.technologies,
    demo_mode: project.demo_mode as ProjectFormValues['demo_mode'],
    image_path: project.image_path,
    flow: leerFlujo(project.flow),
    pseudocode: project.pseudocode ?? '',
    featured: project.featured,
    visible: project.visible,
  }
}
