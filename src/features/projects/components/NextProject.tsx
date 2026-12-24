import { Link } from 'react-router-dom'
import { RoughArrow } from '../../../components/ui/RoughArrow'
import { RoughBox } from '../../../components/ui/RoughBox'
import { getMediaUrl } from '../../../lib/storage'
import { useProjects } from '../hooks/useProjects'
import { siguienteProyecto } from '../lib/next-project'

/**
 * Lleva de un proyecto al siguiente sin volver a la lista. Si la lista no
 * carga no dice nada: es un atajo, y la página sirve igual sin él.
 */
export function NextProject({ slug }: { slug: string }) {
  const { data: projects = [] } = useProjects()
  const siguiente = siguienteProyecto(projects, slug)
  if (!siguiente) return null

  const imageUrl = getMediaUrl(siguiente.image_path)

  return (
    <Link to={`/proyectos/${siguiente.slug}`} className="focus-ring hover:text-red w-full max-w-xl">
      <RoughBox
        id="next-project"
        className="w-full"
        contentClassName="flex items-center gap-4 p-4 text-left"
      >
        {imageUrl && (
          <img
            src={imageUrl}
            alt=""
            loading="lazy"
            className="border-ink aspect-[16/11] w-24 shrink-0 border-2 object-cover"
          />
        )}
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-soft text-base">siguiente proyecto</span>
          <span className="font-marker text-xl wrap-anywhere">{siguiente.name}</span>
        </span>
        <RoughArrow id="next-project-arrow" direction="right" className="h-8 w-8 shrink-0" />
      </RoughBox>
    </Link>
  )
}
