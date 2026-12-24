import { Link } from 'react-router-dom'
import { RoughBox } from '../../../components/ui/RoughBox'
import { repoUrl } from '../../../lib/github'
import type { Project } from '../../../types/project'

const ENLACE = 'decoration-red focus-ring flex min-h-11 items-center underline underline-offset-4'

interface PracticeProjectCardProps {
  project: Project
}

/**
 * Una casilla de «Otros proyectos».
 *
 * Sin captura y sin etiquetas, porque aquí lo que importa es llegar al
 * proyecto, no venderlo: eso lo hacen los destacados, que sí llevan imagen. Lo
 * que no falta nunca es un destino: la demo si existe y, si no, el repositorio
 * con la nota de que solo está en GitHub.
 *
 * `h-full` y `mt-auto`: en la rejilla la fila mide lo que la casilla más alta,
 * y sin esto los enlaces quedarían a distinta altura en cada una.
 *
 * Los tres enlaces son de 44 px de alto, que es lo que pide la regla táctil.
 */
export function PracticeProjectCard({ project }: PracticeProjectCardProps) {
  const hayDemo = project.demo !== null && project.demo !== ''

  return (
    <RoughBox
      id={`practice-${project.id}`}
      className="h-full w-full"
      contentClassName="flex h-full flex-col gap-1 p-4 text-left"
    >
      <h3 className="font-marker text-xl wrap-anywhere">
        <Link
          to={`/proyectos/${project.slug}`}
          className="focus-ring hover:text-red flex min-h-11 items-center"
        >
          {project.name}
        </Link>
      </h3>

      {/* El panel admite 160 caracteres: tres líneas bastan para casi todos y
          evitan que un resumen largo estire su fila. Entero, en el detalle. */}
      {project.summary && (
        <p className="font-daughter text-soft line-clamp-3 text-base">{project.summary}</p>
      )}

      <div className="font-daughter mt-auto flex flex-wrap items-center gap-x-4 text-base">
        {hayDemo ? (
          <a href={project.demo ?? undefined} target="_blank" rel="noreferrer" className={ENLACE}>
            Ver demo
          </a>
        ) : (
          <span className="text-soft flex min-h-11 items-center">solo en GitHub</span>
        )}
        <a href={repoUrl(project.repo)} target="_blank" rel="noreferrer" className={ENLACE}>
          Ver código
        </a>
      </div>
    </RoughBox>
  )
}
