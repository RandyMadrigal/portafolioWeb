import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { PageTitle } from '../components/ui/PageTitle'
import { RoughArrow } from '../components/ui/RoughArrow'
import { RoughBox } from '../components/ui/RoughBox'
import { RoughCheckbox } from '../components/ui/RoughCheckbox'
import { RoughDiamond } from '../components/ui/RoughDiamond'
import { RoughOval } from '../components/ui/RoughOval'
import { PROFILE } from '../data/profile'
import { FeaturedProjectsSkeletonCard } from '../features/projects/components/FeaturedProjectsSkeletonCard'
import { PracticeProjectsSection } from '../features/projects/components/PracticeProjectsSection'
import { ProjectCard } from '../features/projects/components/ProjectCard'
import { useProjects } from '../features/projects/hooks/useProjects'
import { useInView } from '../hooks/useInView'

const FILTER_OPTIONS = PROFILE.projectsPage.filterOptions
const SKELETON_COUNT = 4

function ProjectsPage() {
  const [selectedTechs, setSelectedTechs] = useState<string[]>([])
  const { data: projects, isLoading, isError, refetch } = useProjects()
  const { ref, isInView } = useInView<HTMLElement>()

  const toggleTech = (tech: string) => {
    setSelectedTechs((current) =>
      current.includes(tech) ? current.filter((item) => item !== tech) : [...current, tech],
    )
  }

  const filteredProjects =
    selectedTechs.length === 0
      ? projects
      : projects?.filter((project) =>
          project.technologies.some((tech) => selectedTechs.includes(tech)),
        )

  return (
    <div className="flex flex-col gap-16">
      <section
        ref={ref}
        className={`flex flex-col gap-6 transition-all duration-300 ${
          isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
          <div className="flex flex-col items-start gap-4 lg:w-1/2">
            {/* El enlace envuelve al óvalo para que el área táctil sea la forma entera (44 px). */}
            <Link to="/" className="focus-ring inline-block">
              <RoughOval id="projects-start" className="h-16 w-32">
                inicio
              </RoughOval>
            </Link>
            <PageTitle>Proyectos</PageTitle>
            <p className="font-daughter max-w-[60ch] text-[19px] leading-relaxed md:text-[22px]">
              {PROFILE.projectsPage.intro}
            </p>
          </div>

          <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-between sm:gap-6 lg:flex-1 lg:gap-10">
            <RoughDiamond
              id="projects-filter-question"
              className="h-40 w-72 shrink-0 sm:h-44 sm:w-80"
            >
              {PROFILE.projectsPage.filterQuestion}
            </RoughDiamond>

            <fieldset className="flex flex-col gap-2">
              <legend className="sr-only">Filtrar por tecnología</legend>
              {FILTER_OPTIONS.map((tech) => (
                <RoughCheckbox
                  key={tech}
                  id={`filter-${tech}`}
                  label={tech}
                  checked={selectedTechs.includes(tech)}
                  onChange={() => toggleTech(tech)}
                />
              ))}
              <RoughCheckbox
                id="filter-all"
                label="Todas"
                checked={selectedTechs.length === 0}
                onChange={() => setSelectedTechs([])}
              />
            </fieldset>
          </div>
        </div>

        <RoughArrow id="projects-arrow" direction="down" className="h-10 w-10 self-center" />

        <h2 className="sr-only">Todos los proyectos</h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading &&
            Array.from({ length: SKELETON_COUNT }).map((_, index) => (
              <FeaturedProjectsSkeletonCard key={index} index={index} />
            ))}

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

          {!isLoading && !isError && filteredProjects?.length === 0 && (
            <p className="font-daughter sm:col-span-2 lg:col-span-3">
              Ningún proyecto usa esa combinación de tecnologías todavía.
            </p>
          )}

          {!isLoading &&
            !isError &&
            filteredProjects?.map((project) => <ProjectCard key={project.id} project={project} />)}

          <RoughBox
            id="projects-not-found-here"
            className="h-full w-full"
            contentClassName="flex h-full flex-col items-start justify-center gap-3 p-6 text-left"
          >
            <h3 className="font-marker text-xl">{PROFILE.projectsPage.notFoundHere.question}</h3>
            <p className="font-daughter text-soft text-base">
              {PROFILE.projectsPage.notFoundHere.text}
            </p>
            <Button id="projects-github-cta" variant="secondary" href={PROFILE.contactLinks.github}>
              Ver GitHub
            </Button>
          </RoughBox>
        </div>
      </section>

      <PracticeProjectsSection />
    </div>
  )
}

export default ProjectsPage
