import { Link, useParams } from 'react-router-dom'
import { Seo } from '../components/layout/Seo'
import { Button } from '../components/ui/Button'
import { PageTitle } from '../components/ui/PageTitle'
import { PseudocodeBlock } from '../components/ui/PseudocodeBlock'
import { RoughBox } from '../components/ui/RoughBox'
import { SectionTitle } from '../components/ui/SectionTitle'
import { Tag } from '../components/ui/Tag'
import { NextProject } from '../features/projects/components/NextProject'
import { ProjectCapture } from '../features/projects/components/ProjectCapture'
import { ProjectDemo } from '../features/projects/components/ProjectDemo'
import { ProjectDetailSkeleton } from '../features/projects/components/ProjectDetailSkeleton'
import { ProjectFlow } from '../features/projects/components/ProjectFlow'
import { useProject } from '../features/projects/hooks/useProject'
import { useInView } from '../hooks/useInView'
import { repoUrl } from '../lib/github'
import { leerFlujo, tieneFlujo } from '../lib/project-flow'

function Volver() {
  return (
    <Link
      to="/proyectos"
      className="font-daughter decoration-red focus-ring flex min-h-11 w-fit items-center text-base underline underline-offset-4"
    >
      ← Volver a proyectos
    </Link>
  )
}

function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { data: project, isLoading, isError, error, refetch } = useProject(slug)
  const { ref, isInView } = useInView<HTMLElement>()

  if (isLoading) {
    return <ProjectDetailSkeleton />
  }

  if (isError || !project) {
    return (
      <div className="flex flex-col gap-4">
        <Volver />
        <RoughBox
          id="detalle-error"
          className="h-auto w-full max-w-lg"
          contentClassName="flex flex-col items-start gap-3 p-6"
        >
          <p className="font-daughter">
            {error?.message ?? 'No encontramos ese proyecto. Puede que haya cambiado de dirección.'}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button id="detalle-reintentar" variant="secondary" onClick={() => refetch()}>
              Reintentar
            </Button>
            <Button id="detalle-a-proyectos" to="/proyectos">
              Ver todos los proyectos
            </Button>
          </div>
        </RoughBox>
      </div>
    )
  }

  const flujo = leerFlujo(project.flow)
  const hayFlujo = tieneFlujo(flujo)
  /** Hay una dirección que abrir. Decide los botones de arriba. */
  const hayEnlaceDemo = Boolean(project.demo)
  /** Además se puede meter en un iframe. Decide si se dibuja el marco de abajo. */
  const hayDemo = hayEnlaceDemo && project.demo_mode !== 'enlace'

  return (
    <div className="flex flex-col gap-12">
      {/* Solo en esta rama, la que tiene datos. Mientras carga o si falla la
          consulta se queda el título de index.html, que no miente: sigue
          siendo el portafolio. */}
      <Seo
        titulo={`${project.name} — Randy Madrigal`}
        descripcion={project.summary ?? `${project.name}, un proyecto de Randy Madrigal.`}
        ruta={`/proyectos/${project.slug}`}
      />

      <section className="flex flex-col items-start gap-4">
        <Volver />
        <PageTitle className="wrap-anywhere">{project.name}</PageTitle>

        {/* En móvil primero se ve el proyecto y después se lee: resumen, captura,
            botones, etiquetas y descripción. El orden solo cambia a la vista
            (`max-md:order-*`), y ni las etiquetas ni la descripción reciben
            foco, así que con teclado se recorre igual. */}
        {project.summary && (
          <p className="font-daughter text-[19px] leading-relaxed md:hidden">{project.summary}</p>
        )}
        <ProjectCapture project={project} />

        {/* `whitespace-pre-line`: las descripciones ya vienen con sus saltos de
            línea desde el panel, y sin esto el navegador los junta todos en un
            solo bloque. */}
        <p className="font-daughter max-w-[60ch] text-[19px] leading-relaxed whitespace-pre-line max-md:order-3 md:text-[22px]">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 max-md:order-2">
          {project.technologies.map((tecnologia) => (
            <Tag key={tecnologia}>{tecnologia}</Tag>
          ))}
        </div>

        {/* Misma regla que en la tarjeta: sin demo, el código pasa a principal
            y se dice que el proyecto solo vive en GitHub. */}
        <div className="flex w-full items-center gap-2 max-md:order-1 sm:flex-wrap sm:gap-3">
          {hayEnlaceDemo ? (
            <>
              <Button id="detalle-demo" href={project.demo ?? undefined} shareRow>
                Abrir la demo
              </Button>
              <Button id="detalle-repo" variant="secondary" href={repoUrl(project.repo)} shareRow>
                Ver código
              </Button>
            </>
          ) : (
            <>
              <Button id="detalle-repo" href={repoUrl(project.repo)}>
                Ver código en GitHub
              </Button>
              <span className="font-daughter text-soft flex min-h-11 items-center">
                Este proyecto solo está en GitHub, sin demo publicada.
              </span>
            </>
          )}
        </div>
      </section>

      {hayFlujo && (
        <section
          ref={ref}
          className={`flex flex-col gap-6 transition-[opacity,transform] duration-300 ${
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <SectionTitle>El flujo del proyecto</SectionTitle>
          <ProjectFlow flujo={flujo} slug={project.slug} />
        </section>
      )}

      {/* Dos columnas solo si hay las dos cosas: si no, la que haya ocupa todo. */}
      {(hayDemo || project.pseudocode) && (
        <div
          className={`grid gap-10 ${project.pseudocode ? '' : 'max-md:hidden'} ${hayDemo && project.pseudocode ? 'lg:grid-cols-2' : ''}`}
        >
          {/* En móvil no hay iframe: ya está la captura de arriba. Con
              `display: none` nunca entra en pantalla y no se descarga. */}
          {hayDemo && (
            <section className="hidden flex-col gap-4 md:flex">
              <SectionTitle>Demo en vivo</SectionTitle>
              <ProjectDemo project={project} />
            </section>
          )}

          {project.pseudocode && (
            <section className="flex flex-col gap-4">
              <SectionTitle>Cómo funciona</SectionTitle>
              <PseudocodeBlock
                id={`pseudo-${project.slug}`}
                filename={`${project.slug}.pseudo`}
                code={project.pseudocode}
                className="w-full"
              />
            </section>
          )}
        </div>
      )}

      <NextProject slug={project.slug} />
    </div>
  )
}

export default ProjectDetail
