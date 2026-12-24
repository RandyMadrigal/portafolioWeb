import { Link } from 'react-router-dom'
import { EnlaceAlDetalle } from './EnlaceAlDetalle'
import { Button } from '../../../components/ui/Button'
import { RoughBox } from '../../../components/ui/RoughBox'
import { Tag } from '../../../components/ui/Tag'
import { repoUrl } from '../../../lib/github'
import { getMediaUrl } from '../../../lib/storage'
import type { Project } from '../../../types/project'

const MAX_VISIBLE_TAGS = 3

/**
 * `vertical` es la tarjeta de siempre; `horizontal` pone la captura a la
 * izquierda y el texto a la derecha, para el destacado principal. Por debajo
 * de `md` las dos se apilan igual.
 *
 * Si cambias estas clases, cámbialas también en `ProjectCardSkeleton`.
 */
const LAYOUT_CONFIG = {
  vertical: { box: '', media: 'w-full', title: 'text-2xl' },
  horizontal: {
    box: 'md:flex-row md:items-center md:gap-8 md:p-5',
    media: 'w-full md:w-1/2 md:shrink-0',
    title: 'text-2xl md:text-4xl',
  },
} as const

interface ProjectCardProps {
  project: Project
  layout?: keyof typeof LAYOUT_CONFIG
}

export function ProjectCard({ project, layout = 'vertical' }: ProjectCardProps) {
  const config = LAYOUT_CONFIG[layout]
  const visibleTags = project.technologies.slice(0, MAX_VISIBLE_TAGS)
  const restantes = project.technologies.length - visibleTags.length
  const imageUrl = getMediaUrl(project.image_path)
  const hayDemo = project.demo !== null && project.demo !== ''

  return (
    <RoughBox
      id={`project-card-${project.id}`}
      className="h-full w-full"
      contentClassName={`flex h-full flex-col gap-3 p-4 text-left ${config.box}`}
    >
      {/*
        La captura lleva al mismo sitio que el nombre: es lo más grande de la
        tarjeta y lo primero que se toca en un móvil.

        Va `aria-hidden` y fuera del orden de foco a propósito. El enlace del
        nombre ya dice a dónde lleva; dos enlaces al mismo destino obligarían a
        tabular dos veces y un lector de pantalla los anunciaría repetidos. Así
        el ratón y el dedo ganan un destino, y el teclado no pierde nada.

        `16/11` y no `1200/630`: las capturas reales miden entre 1.45 y 1.48,
        así que con el marco anterior `object-cover` recortaba casi una cuarta
        parte del alto.
      */}
      <Link
        to={`/proyectos/${project.slug}`}
        aria-hidden="true"
        tabIndex={-1}
        className={`block ${config.media}`}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={project.name}
            loading="lazy"
            className="border-ink hover:border-red aspect-[16/11] w-full border-2 object-cover transition-colors"
          />
        ) : (
          <div className="border-soft text-soft font-marker hover:border-red flex aspect-[16/11] w-full items-center justify-center border-2 border-dashed text-center text-sm transition-colors">
            sin captura
          </div>
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <h3 className={`font-marker ${config.title}`}>
          {/* El relleno sube el área táctil a 44 px y el margen negativo lo
              descuenta, para no mover nada de lo que hay debajo. */}
          <EnlaceAlDetalle
            slug={project.slug}
            nombre={project.name}
            className="-my-1.5 inline-block py-1.5"
          />
        </h3>

        <p className="font-daughter text-soft text-base">{project.summary}</p>

        <div className="flex flex-wrap items-center gap-2">
          {visibleTags.map((technology) => (
            <Tag key={technology}>{technology}</Tag>
          ))}
          {/* Las tarjetas de la rejilla deben medir lo mismo, así que el resto
              se resume en un contador. Todas se ven en el detalle. */}
          {restantes > 0 && (
            <span className="font-daughter text-soft text-base">
              +{restantes}
              <span className="sr-only"> {restantes === 1 ? 'tecnología' : 'tecnologías'} más</span>
            </span>
          )}
        </div>

        {/* La demo es la acción principal, así que va como botón amarillo y el
            código queda como enlace. Sin demo se invierte: el código pasa a ser
            el botón y una nota dice por qué no hay nada que abrir. Nunca se
            deja la tarjeta sin un destino visible. */}
        <div className="font-daughter mt-auto flex flex-wrap items-center gap-4 text-base">
          {hayDemo ? (
            <>
              <Button id={`project-card-demo-${project.id}`} href={project.demo ?? undefined}>
                Ver demo
              </Button>
              <a
                href={repoUrl(project.repo)}
                target="_blank"
                rel="noreferrer"
                className="decoration-red focus-ring flex min-h-11 items-center underline underline-offset-4"
              >
                Ver código
              </a>
            </>
          ) : (
            <>
              <Button id={`project-card-repo-${project.id}`} href={repoUrl(project.repo)}>
                Ver código
              </Button>
              <span className="text-soft flex min-h-11 items-center">solo en GitHub</span>
            </>
          )}
        </div>
      </div>
    </RoughBox>
  )
}
