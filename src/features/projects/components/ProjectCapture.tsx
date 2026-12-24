import { getMediaUrl } from '../../../lib/storage'
import type { Project } from '../../../types/project'

/**
 * La captura del proyecto bajo el título, solo en móvil.
 *
 * Sustituye al iframe de la demo, que en un celular atrapa el dedo: al querer
 * bajar por la página se mueve la web de dentro. Aquí la imagen lleva a la
 * demo en otra pestaña, y el iframe ni siquiera se descarga.
 */
export function ProjectCapture({ project }: { project: Project }) {
  const src = getMediaUrl(project.image_path)
  if (!src) return null

  const imagen = (
    <img
      src={src}
      alt={project.demo ? `Abrir la demo de ${project.name}` : `Captura de ${project.name}`}
      className="border-ink aspect-[16/11] w-full border-2 object-cover"
    />
  )

  if (!project.demo) return <div className="w-full md:hidden">{imagen}</div>

  return (
    <a href={project.demo} target="_blank" rel="noreferrer" className="focus-ring w-full md:hidden">
      {imagen}
    </a>
  )
}
