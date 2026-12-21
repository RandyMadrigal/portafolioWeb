import { Link } from 'react-router-dom'
import { RoughBox } from '../../../components/ui/RoughBox'
import { Tag } from '../../../components/ui/Tag'
import { getMediaUrl } from '../../../lib/storage'
import type { Project } from '../types'

const MAX_VISIBLE_TAGS = 3

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const visibleTags = project.technologies.slice(0, MAX_VISIBLE_TAGS)
  const imageUrl = getMediaUrl(project.image_path)

  return (
    <RoughBox
      id={`project-card-${project.id}`}
      className="h-full w-full"
      contentClassName="flex h-full flex-col gap-3 p-4 text-left"
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={project.name}
          loading="lazy"
          className="border-ink aspect-[1200/630] w-full border-2 object-cover"
        />
      ) : (
        <div className="border-soft text-soft font-marker flex aspect-[1200/630] w-full items-center justify-center border-2 border-dashed text-center text-sm">
          sin captura
        </div>
      )}

      <h3 className="font-marker text-2xl">
        <Link to={`/proyectos/${project.slug}`} className="focus-ring hover:text-red">
          {project.name}
        </Link>
      </h3>

      <p className="font-daughter text-soft text-base">{project.summary}</p>

      <div className="flex flex-wrap gap-2">
        {visibleTags.map((technology) => (
          <Tag key={technology}>{technology}</Tag>
        ))}
      </div>

      <div className="font-daughter mt-auto flex flex-wrap gap-4 text-base">
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="decoration-red focus-ring flex min-h-11 items-center underline underline-offset-4"
          >
            Ver demo
          </a>
        )}
        <a
          href={`https://github.com/RandyMadrigal/${project.repo}`}
          target="_blank"
          rel="noreferrer"
          className="decoration-red focus-ring flex min-h-11 items-center underline underline-offset-4"
        >
          Ver código
        </a>
      </div>
    </RoughBox>
  )
}
