import { useEffect, useRef, useState } from 'react'
import { Button } from '../../../components/ui/Button'
import { SectionTitle } from '../../../components/ui/SectionTitle'
import { PROFILE } from '../../../data/profile'
import { useConteoProyectos } from '../../../hooks/useConteoProyectos'
import { useInView } from '../../../hooks/useInView'
import type { Project } from '../../../types/project'
import { restantes, visiblesTras } from '../lib/practice-grid'
import { PracticeProjectCard } from './PracticeProjectCard'
import { PracticeProjectCardSkeleton } from './PracticeProjectCardSkeleton'

const PRACTICE = PROFILE.projectsPage.practice

interface PracticeProjectsSectionProps {
  projects: Project[]
  isLoading: boolean
}

/**
 * La segunda lista: los proyectos que no son destacados.
 *
 * Es una rejilla y no una columna con flechas porque estos proyectos no
 * tienen un orden entre sí: la flecha prometía un paso siguiente que no
 * existía. El título ocupa la primera casilla.
 *
 * Quien decide si un proyecto cae aquí es la casilla «Destacado» del panel, y
 * el orden es el de `/admin`.
 */
export function PracticeProjectsSection({ projects, isLoading }: PracticeProjectsSectionProps) {
  const { ref, isInView } = useInView<HTMLElement>()
  const gridRef = useRef<HTMLDivElement>(null)
  /** Posición del primer proyecto recién añadido, pendiente de recibir el foco. */
  const primerNuevo = useRef<number | null>(null)
  const [pulsaciones, setPulsaciones] = useState(0)

  /*
   * Casillas del esqueleto: tantas como «otros» hubo la última vez, pero sin
   * pasar de las que se ven sin pulsar «ver más», que es lo que ocupará la
   * lista al llegar. `undefined` mientras carga: un 0 se recordaría como 0 y
   * la próxima visita no pintaría nada.
   */
  const cuantosEsqueleto = visiblesTras(
    0,
    useConteoProyectos('otros', isLoading ? undefined : projects.length),
  )

  const cuantos = visiblesTras(pulsaciones, projects.length)
  const visibles = projects.slice(0, cuantos)
  const faltan = restantes(cuantos, projects.length)

  const verMas = () => {
    primerNuevo.current = cuantos
    setPulsaciones((actual) => actual + 1)
  }

  // Sin esto, quien navega con teclado perdería su sitio: al pulsar, el botón
  // se desplaza hacia abajo o desaparece si ya no quedan proyectos.
  useEffect(() => {
    if (primerNuevo.current === null) return
    const titulos = gridRef.current?.querySelectorAll<HTMLAnchorElement>('h3 a')
    titulos?.[primerNuevo.current]?.focus()
    primerNuevo.current = null
  }, [pulsaciones])

  return (
    <section
      ref={ref}
      className={`flex flex-col gap-8 transition-[opacity,transform] duration-300 ${
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div ref={gridRef} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1 lg:pt-4 lg:pr-2">
          <SectionTitle>{PRACTICE.title}</SectionTitle>
          <p className="font-daughter max-w-[60ch] text-[17px] leading-relaxed md:text-xl">
            {PRACTICE.intro}
          </p>
        </div>

        {isLoading && (
          <>
            {Array.from({ length: cuantosEsqueleto }).map((_, index) => (
              <PracticeProjectCardSkeleton key={index} index={index} />
            ))}
            <output className="sr-only">Cargando los otros proyectos…</output>
          </>
        )}

        {!isLoading &&
          visibles.map((project) => <PracticeProjectCard key={project.id} project={project} />)}

        {!isLoading && projects.length === 0 && (
          <p className="font-daughter text-soft text-base sm:col-span-2 lg:pt-4">
            {PRACTICE.empty}
          </p>
        )}
      </div>

      {!isLoading && faltan > 0 && (
        <Button
          id="practice-show-more"
          variant="secondary"
          onClick={verMas}
          className="self-center"
        >
          {PRACTICE.showMore} ({faltan})
        </Button>
      )}
    </section>
  )
}
