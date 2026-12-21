import { Link } from 'react-router-dom'
import { Button } from '../../../components/ui/Button'
import { RedNote } from '../../../components/ui/RedNote'
import { RoughArrow } from '../../../components/ui/RoughArrow'
import { RoughBox } from '../../../components/ui/RoughBox'
import { RoughDiamond } from '../../../components/ui/RoughDiamond'
import { SectionTitle } from '../../../components/ui/SectionTitle'
import { PROFILE } from '../../../data/profile'
import { useInView } from '../../../hooks/useInView'
import { useFeaturedProjects } from '../hooks/useFeaturedProjects'
import { FeaturedProjectsSkeletonCard } from './FeaturedProjectsSkeletonCard'
import { ProjectCard } from './ProjectCard'

const SKELETON_COUNT = 4

export function FeaturedProjectsSection() {
  const { data: projects, isLoading, isError, refetch } = useFeaturedProjects()
  const { ref, isInView } = useInView<HTMLElement>()

  return (
    <section
      id="proyectos-destacados"
      ref={ref}
      className={`flex flex-col gap-8 transition-all duration-300 ${
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <SectionTitle>Proyectos destacados</SectionTitle>

      <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-center lg:gap-10">
        <div className="flex flex-col items-center gap-2 lg:flex-row">
          <RoughDiamond id="featured-projects-question" className="h-36 w-56">
            {PROFILE.featuredProjectsQuestion}
          </RoughDiamond>
          <RoughArrow
            id="featured-projects-arrow-mobile"
            direction="down"
            className="h-8 w-8 lg:hidden"
          />
          <RoughArrow
            id="featured-projects-arrow-desktop"
            direction="right"
            className="hidden h-8 w-12 lg:block"
          />
        </div>

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:flex-1">
          {isLoading &&
            Array.from({ length: SKELETON_COUNT }).map((_, index) => (
              <FeaturedProjectsSkeletonCard key={index} index={index} />
            ))}

          {isError && (
            <div className="sm:col-span-2">
              <RoughBox
                id="featured-projects-error"
                className="h-auto w-full"
                contentClassName="flex flex-col items-center gap-3 p-6 text-center"
              >
                <p className="font-daughter">
                  No se pudieron cargar los proyectos. Revisa tu conexión.
                </p>
                <Button id="featured-projects-retry" variant="secondary" onClick={() => refetch()}>
                  Reintentar
                </Button>
              </RoughBox>
            </div>
          )}

          {!isLoading && !isError && projects?.length === 0 && (
            <p className="font-daughter sm:col-span-2">
              Todavía no hay proyectos destacados.{' '}
              <Link
                to="/proyectos"
                className="decoration-red focus-ring underline underline-offset-4"
              >
                Ver todos los proyectos
              </Link>
              .
            </p>
          )}

          {!isLoading &&
            !isError &&
            projects?.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>

      <RedNote rotation={-2} className="self-start">
        {PROFILE.featuredProjectsNote}
      </RedNote>
    </section>
  )
}
