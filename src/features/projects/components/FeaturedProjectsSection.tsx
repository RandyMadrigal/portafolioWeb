import { Link } from 'react-router-dom'
import { Button } from '../../../components/ui/Button'
import { DrawOnView } from '../../../components/ui/DrawOnView'
import { RedNote } from '../../../components/ui/RedNote'
import { RoughArrow } from '../../../components/ui/RoughArrow'
import { RoughBox } from '../../../components/ui/RoughBox'
import { RoughDiamond } from '../../../components/ui/RoughDiamond'
import { SectionTitle } from '../../../components/ui/SectionTitle'
import { PROFILE } from '../../../data/profile'
import { useConteoProyectos } from '../../../hooks/useConteoProyectos'
import { useInView } from '../../../hooks/useInView'
import { useFeaturedProjects } from '../hooks/useFeaturedProjects'
import { fijaAlturaDeFila } from '../lib/fila-mas-alta'
import { ProjectCard } from './ProjectCard'
import { ProjectCardSkeleton } from './ProjectCardSkeleton'

/** La rejilla de Inicio: dos columnas en su ancho mayor (`sm:grid-cols-2`). */
const COLUMNAS = 2

/**
 * Esta rejilla es de dos columnas, así que sus tarjetas llegan a 550 px y el
 * resumen más largo cabe en una línea desde `xl`. Medido con los tres
 * proyectos de hoy; en `/proyectos`, con tres columnas, los números son otros.
 */
const LINEAS_RESUMEN = { base: 2, lg: 2, xl: 1 }

/**
 * Con un número impar de tarjetas, la primera ocupa toda la fila para que la
 * rejilla de dos columnas no deje un hueco. Con un número par van todas
 * iguales.
 */
function esPrincipal(index: number, total: number) {
  return index === 0 && total % 2 === 1
}

export function FeaturedProjectsSection() {
  const { data, isLoading, isError, refetch } = useFeaturedProjects()
  const projects = data ?? []
  const { ref, isInView } = useInView<HTMLElement>()

  /*
   * Tantas casillas como destacados hubo la última vez. Marcar un cuarto
   * proyecto como destacado ya no obliga a tocar nada aquí.
   */
  const cuantos = useConteoProyectos('destacados', data?.length)

  // Propiedad de la rejilla, no de una tarjeta: con un número impar, la
  // primera ocupa su fila entera y las demás se reparten de dos en dos.
  const primeraSola = esPrincipal(0, cuantos)

  return (
    <section
      id="proyectos-destacados"
      ref={ref}
      className={`flex flex-col gap-8 transition-[opacity,transform] duration-300 ${
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <SectionTitle>Proyectos destacados</SectionTitle>

      {/* El rombo va arriba y las tarjetas debajo: en fila, la rejilla se
          quedaba sin ancho y las capturas salían diminutas. */}
      <div className="flex flex-col items-center gap-6">
        <DrawOnView className="flex flex-col items-center gap-2">
          <RoughDiamond id="featured-projects-question" className="h-36 w-56">
            {PROFILE.featuredProjectsQuestion}
          </RoughDiamond>
          <RoughArrow id="featured-projects-arrow" direction="down" className="h-10 w-8" />
        </DrawOnView>

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2">
          {isLoading && (
            <>
              {Array.from({ length: cuantos }).map((_, index) => {
                const principal = esPrincipal(index, cuantos)
                return (
                  <div key={index} className={principal ? 'sm:col-span-2' : ''}>
                    <ProjectCardSkeleton
                      index={index}
                      layout={principal ? 'horizontal' : 'vertical'}
                      // La primera de cada fila fija su alto; con tres destacados
                      // esto da 0 y 1, igual que el `index !== 2` que había escrito
                      // a mano, pero sigue valiendo si el número cambia.
                      masAlta={fijaAlturaDeFila(index, COLUMNAS, primeraSola)}
                      lineasResumen={LINEAS_RESUMEN}
                    />
                  </div>
                )
              })}
              <output className="sr-only">Cargando los proyectos destacados…</output>
            </>
          )}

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

          {!isLoading && !isError && projects.length === 0 && (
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
            projects.map((project, index) => {
              const principal = esPrincipal(index, projects.length)
              return (
                <DrawOnView key={project.id} className={principal ? 'sm:col-span-2' : ''}>
                  <ProjectCard project={project} layout={principal ? 'horizontal' : 'vertical'} />
                </DrawOnView>
              )
            })}
        </div>
      </div>

      {/* La nota y el botón en la misma fila: la nota comenta la rejilla y el
          botón es a dónde se sigue desde ella. En móvil se apilan. */}
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
        <RedNote rotation={-2}>{PROFILE.featuredProjectsNote}</RedNote>
        <Button id="featured-see-all" variant="secondary" to="/proyectos">
          Ver todos los proyectos
        </Button>
      </div>
    </section>
  )
}
