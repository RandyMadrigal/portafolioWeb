import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/layout/Seo'
import { Button } from '../components/ui/Button'
import { PageTitle } from '../components/ui/PageTitle'
import { RoughArrow } from '../components/ui/RoughArrow'
import { RoughBox } from '../components/ui/RoughBox'
import { RoughDiamond } from '../components/ui/RoughDiamond'
import { RoughOval } from '../components/ui/RoughOval'
import { PROFILE } from '../data/profile'
import { MobileTechFilter } from '../features/projects/components/MobileTechFilter'
import { MoreOnGithub } from '../features/projects/components/MoreOnGithub'
import { PracticeProjectsSection } from '../features/projects/components/PracticeProjectsSection'
import { ProjectCard } from '../features/projects/components/ProjectCard'
import { ProjectCardSkeleton } from '../features/projects/components/ProjectCardSkeleton'
import { TechCheckboxes } from '../features/projects/components/TechCheckboxes'
import { useProjects } from '../features/projects/hooks/useProjects'
import { filtrarPorTecnologia } from '../features/projects/lib/tech-filter'
import { useConteoProyectos } from '../hooks/useConteoProyectos'
import { useInView } from '../hooks/useInView'

function ProjectsPage() {
  const [selectedTechs, setSelectedTechs] = useState<string[]>([])
  const { data: projects, isLoading, isError, refetch } = useProjects()
  const { ref, isInView } = useInView<HTMLElement>()

  const filteredProjects = projects && filtrarPorTecnologia(projects, selectedTechs)

  /*
   * Las dos secciones salen de la misma consulta, repartidas por `featured`:
   * una sola petición y un solo sitio donde se aplica el filtro, para que
   * elegir una tecnología afecte a las dos listas por igual.
   */
  const destacados = filteredProjects?.filter((project) => project.featured) ?? []

  /*
   * Cuántas casillas pintar: tantas como destacados hubo la última vez. Se
   * cuenta sobre la lista SIN filtrar, porque el esqueleto se ve antes de que
   * el filtro signifique nada.
   */
  const cuantosDestacados = useConteoProyectos(
    'destacados',
    projects?.filter((project) => project.featured).length,
  )
  const otros = filteredProjects?.filter((project) => !project.featured) ?? []

  return (
    <div className="flex flex-col gap-16">
      <Seo
        titulo="Proyectos — Randy Madrigal"
        descripcion="Aplicaciones full stack hechas con React, TypeScript, Node.js y PostgreSQL. Cada proyecto con su demo en vivo y su código en GitHub."
        ruta="/proyectos"
      />
      <section
        ref={ref}
        className={`flex flex-col gap-6 transition-[opacity,transform] duration-300 ${
          isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
          <div className="flex flex-col items-start gap-4 lg:w-1/2">
            {/* El enlace envuelve al óvalo para que el área táctil sea la forma
                entera (44 px). En móvil no está: la barra de abajo ya lleva a
                Inicio y siempre a la vista. */}
            <Link to="/" className="focus-ring hidden md:inline-block">
              <RoughOval id="projects-start" className="h-16 w-32">
                inicio
              </RoughOval>
            </Link>
            <PageTitle>Proyectos</PageTitle>
            <p className="font-daughter max-w-[60ch] text-[19px] leading-relaxed md:text-[22px]">
              {PROFILE.projectsPage.intro}
            </p>
          </div>

          {/* El rombo y las casillas, desde `md`. En móvil ocupaban media
              pantalla antes de ver un solo proyecto. */}
          <div className="hidden items-center justify-between gap-6 md:flex lg:flex-1 lg:gap-10">
            <RoughDiamond id="projects-filter-question" className="h-44 w-80 shrink-0">
              {PROFILE.projectsPage.filterQuestion}
            </RoughDiamond>

            <TechCheckboxes
              idPrefix="filter"
              selected={selectedTechs}
              onChange={setSelectedTechs}
            />
          </div>

          <MobileTechFilter
            selected={selectedTechs}
            onChange={setSelectedTechs}
            count={filteredProjects?.length}
            total={projects?.length}
          />
        </div>

        <RoughArrow
          id="projects-arrow"
          direction="down"
          className="hidden h-10 w-10 self-center md:block"
        />

        <h2 className="sr-only">Proyectos destacados</h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading && (
            <>
              {Array.from({ length: cuantosDestacados }).map((_, index) => (
                <ProjectCardSkeleton
                  key={index}
                  index={index}
                  /* Medido con los tres destacados de hoy: las etiquetas ocupan dos
                     filas en las dos primeras, y una sola en why?, que tiene cuatro
                     tecnologías. Esto sí depende de QUÉ proyectos hay, no de cuántos,
                     así que sigue siendo una medida que envejece. Son 32 px, frente a
                     los ~400 de una fila entera que arregla el conteo de arriba. */
                  masAlta={index <= 1}
                />
              ))}
              <output className="sr-only">Cargando los proyectos…</output>
            </>
          )}

          {isError && (
            <div className="sm:col-span-2 lg:col-span-3">
              <RoughBox
                id="projects-error"
                className="h-auto w-full"
                contentClassName="flex flex-col items-center gap-3 p-6 text-center"
              >
                <p className="font-daughter">
                  No se pudieron cargar los proyectos. Revisa tu conexión.
                </p>
                <Button id="projects-retry" variant="secondary" onClick={() => refetch()}>
                  Reintentar
                </Button>
              </RoughBox>
            </div>
          )}

          {!isLoading && !isError && destacados.length === 0 && (
            <p className="font-daughter sm:col-span-2 lg:col-span-3">
              Ningún proyecto destacado usa esa combinación de tecnologías.
            </p>
          )}

          {!isLoading &&
            !isError &&
            destacados.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>

      {/* El flujo no se corta en la rejilla: sigue hasta la segunda lista. */}
      {!isError && (
        <>
          <RoughArrow
            id="projects-arrow-practice"
            direction="down"
            className="h-10 w-10 self-center"
          />
          <PracticeProjectsSection projects={otros} isLoading={isLoading} />
        </>
      )}

      <MoreOnGithub />
    </div>
  )
}

export default ProjectsPage
