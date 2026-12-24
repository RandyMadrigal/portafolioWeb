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

  /*
   * El alt describe la imagen, no la acción. Cuando hay demo, lo que lleva a
   * la demo es el enlace, y es él quien lo dice con su aria-label: así cada
   * elemento anuncia lo suyo en vez de que la imagen hable por el enlace.
   */
  const imagen = (
    <img
      src={src}
      alt={`Captura de ${project.name}`}
      className="border-ink aspect-[16/11] w-full border-2 object-cover"
    />
  )

  if (!project.demo) return <div className="w-full md:hidden">{imagen}</div>

  return (
    <a
      href={project.demo}
      target="_blank"
      rel="noreferrer"
      aria-label={`Abrir la demo de ${project.name}`}
      className="focus-ring w-full md:hidden"
    >
      {imagen}
    </a>
  )
}
