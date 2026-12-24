import { Link } from 'react-router-dom'
import { RoughBox } from '../../../components/ui/RoughBox'
import { RoughOval } from '../../../components/ui/RoughOval'
import { Tag } from '../../../components/ui/Tag'
import { getMediaUrl } from '../../../lib/storage'
import type { Project } from '../../../types/project'
import type { Direccion } from '../lib/reordenar'

const MAX_ETIQUETAS = 3

const BOTON =
  'font-daughter focus-ring flex min-h-11 items-center justify-center px-4 text-base disabled:opacity-40'

interface ProjectRowProps {
  project: Project
  /** Posición en el sitio. null en los ocultos, que no tienen orden visible. */
  posicion: number | null
  puedeSubir: boolean
  puedeBajar: boolean
  /** Bloquea los botones mientras hay una operación en marcha. */
  ocupado: boolean
  onMover: (direccion: Direccion) => void
  onAlternarVisible: () => void
  onEliminar: () => void
}

export function ProjectRow({
  project,
  posicion,
  puedeSubir,
  puedeBajar,
  ocupado,
  onMover,
  onAlternarVisible,
  onEliminar,
}: ProjectRowProps) {
  const imageUrl = getMediaUrl(project.image_path)
  const restantes = project.technologies.length - MAX_ETIQUETAS

  return (
    <RoughBox
      id={`admin-row-${project.id}`}
      /* 'group' y no 'not-taken': misma caja discontinua, pero sin el 45% de
         opacidad, que dejaba los botones de la fila oculta ilegibles. */
      variant={project.visible ? 'default' : 'group'}
      className="h-auto w-full"
      contentClassName="flex flex-col gap-4 p-4 md:flex-row md:items-center"
    >
      <div className="flex shrink-0 items-center gap-3">
        {/* Solo los visibles se ordenan: los ocultos no están en el sitio. */}
        {posicion === null ? (
          <span className="font-daughter text-soft flex h-10 w-10 items-center justify-center">
            –
          </span>
        ) : (
          <>
            <div className="flex flex-col gap-1">
              <button
                type="button"
                aria-label={`Subir ${project.name}`}
                disabled={ocupado || !puedeSubir}
                onClick={() => onMover('arriba')}
                className={`${BOTON} border-ink h-11 w-11 border-2 px-0`}
              >
                ↑
              </button>
              <button
                type="button"
                aria-label={`Bajar ${project.name}`}
                disabled={ocupado || !puedeBajar}
                onClick={() => onMover('abajo')}
                className={`${BOTON} border-ink h-11 w-11 border-2 px-0`}
              >
                ↓
              </button>
            </div>
            <RoughOval id={`admin-pos-${project.id}`} size="tag" className="h-10 w-10">
              {String(posicion)}
            </RoughOval>
          </>
        )}
      </div>

      {imageUrl ? (
        <img
          src={imageUrl}
          alt=""
          loading="lazy"
          className="border-ink aspect-[16/11] w-full shrink-0 border-2 object-cover md:w-40"
        />
      ) : (
        <div className="border-soft text-soft font-marker flex aspect-[16/11] w-full shrink-0 items-center justify-center border-2 border-dashed text-sm md:w-40">
          sin captura
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className={`font-marker text-xl ${project.visible ? '' : 'text-soft'}`}>
            {project.name}
          </h3>
          {project.featured && (
            <RoughOval id={`admin-fav-${project.id}`} variant="end" size="tag" className="h-8 w-36">
              ★ destacado
            </RoughOval>
          )}
        </div>
        <p className="font-daughter text-soft text-base">{project.summary ?? 'Sin resumen.'}</p>
        <div className="flex flex-wrap items-center gap-2">
          {project.technologies.slice(0, MAX_ETIQUETAS).map((tecnologia) => (
            <Tag key={tecnologia}>{tecnologia}</Tag>
          ))}
          {restantes > 0 && (
            <span className="font-daughter text-soft text-base">
              +{restantes}
              <span className="sr-only"> {restantes === 1 ? 'tecnología' : 'tecnologías'} más</span>
            </span>
          )}
        </div>
      </div>

      <p className="font-daughter shrink-0 text-base">
        {project.visible ? (
          <span className="text-green">✓ visible</span>
        ) : (
          <span className="text-soft">○ oculto</span>
        )}
      </p>

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <Link to={`/admin/proyectos/${project.id}`} className={`${BOTON} border-ink border-2`}>
          Editar
        </Link>
        <button
          type="button"
          disabled={ocupado}
          onClick={onAlternarVisible}
          className={`${BOTON} border-ink border-2`}
        >
          {project.visible ? 'Ocultar' : 'Mostrar'}
        </button>
        <button
          type="button"
          disabled={ocupado}
          onClick={onEliminar}
          className={`${BOTON} text-red decoration-red underline underline-offset-4`}
        >
          Eliminar
        </button>
      </div>
    </RoughBox>
  )
}
