import { BrowserFrame } from '../../../components/ui/BrowserFrame'
import { useInView } from '../../../hooks/useInView'
import { getMediaUrl } from '../../../lib/storage'
import type { Project } from '../../../types/project'

/** La barra del marco muestra el dominio, no la URL entera con su protocolo. */
function dominioDe(url: string): string {
  try {
    return new URL(url).host
  } catch {
    return url
  }
}

function Captura({ src, alt }: { src: string | null; alt: string }) {
  if (!src) {
    return (
      <div className="bg-card text-soft font-marker flex h-full w-full items-center justify-center text-center text-sm">
        sin captura
      </div>
    )
  }
  return <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
}

/**
 * La demo, según lo elegido en el panel:
 *   embebida → iframe dentro del marco dibujado
 *   media    → la captura o el GIF
 *   enlace   → nada aquí; solo queda el botón de la cabecera
 *
 * El iframe SOLO se monta cuando el marco entra en pantalla, y se desmonta al
 * salir: cargar la demo de cada proyecto nada más abrir la página gasta red y
 * batería para algo que puede que nadie mire.
 */
export function ProjectDemo({ project }: { project: Project }) {
  const { ref, isInView } = useInView<HTMLDivElement>()
  const captura = getMediaUrl(project.image_path)

  if (!project.demo || project.demo_mode === 'enlace') return null

  const marco = (contenido: React.ReactNode) => (
    <BrowserFrame
      id={`demo-${project.slug}`}
      url={dominioDe(project.demo ?? '')}
      href={project.demo ?? '#'}
      className="h-auto w-full"
    >
      {contenido}
    </BrowserFrame>
  )

  if (project.demo_mode === 'media') {
    return marco(<Captura src={captura} alt={`Captura de ${project.name}`} />)
  }

  return (
    <div ref={ref}>
      {marco(
        isInView ? (
          <iframe
            src={project.demo}
            title={`Demo de ${project.name}`}
            loading="lazy"
            className="h-full w-full border-0"
          />
        ) : (
          <Captura src={captura} alt={`Captura de ${project.name}`} />
        ),
      )}
    </div>
  )
}
