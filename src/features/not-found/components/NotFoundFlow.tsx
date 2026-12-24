import { FlowCard } from '../../../components/ui/FlowCard'
import { RoughArrow } from '../../../components/ui/RoughArrow'
import { RoughDiamond } from '../../../components/ui/RoughDiamond'
import { RoughOval } from '../../../components/ui/RoughOval'
import { PROFILE } from '../../../data/profile'

const NOT_FOUND = PROFILE.notFound

interface NotFoundFlowProps {
  /** La ruta que no existe, tal como la pidió el visitante. */
  path: string
  className?: string
}

/**
 * La columna izquierda del 404: buscar(ruta) → ¿existe la página?, con la
 * salida "sí" dibujada como camino no tomado. Solo se muestra en escritorio
 * (ver NotFound): por debajo de lg no cabe ni en vertical.
 */
export function NotFoundFlow({ path, className }: NotFoundFlowProps) {
  return (
    <div className={`flex flex-col items-start ${className ?? ''}`}>
      <RoughOval id="not-found-start" className="h-16 w-32">
        inicio
      </RoughOval>
      <RoughArrow id="not-found-arrow-1" direction="down" className="ml-10 h-10 w-10" />

      <FlowCard id="not-found-search" title={NOT_FOUND.search.title} className="h-auto w-64">
        <span className="break-all">{path}</span>
      </FlowCard>
      <RoughArrow id="not-found-arrow-2" direction="down" className="ml-10 h-10 w-10" />

      <div className="flex items-center">
        <RoughDiamond id="not-found-decision" className="h-32 w-48">
          {NOT_FOUND.question}
        </RoughDiamond>
        <span className="font-marker text-red text-[19px]">no</span>
        <RoughArrow id="not-found-arrow-no" direction="right" className="h-8 w-10" />
      </div>

      <div className="flex flex-col items-start pl-16">
        <div className="flex items-center gap-1">
          <RoughArrow
            id="not-found-arrow-yes"
            direction="down"
            variant="not-taken"
            className="h-12 w-8"
          />
          <span className="font-marker text-soft text-[19px]">sí</span>
        </div>
        <FlowCard
          id="not-found-not-taken"
          title={NOT_FOUND.notTaken.title}
          variant="not-taken"
          className="h-auto w-48"
        >
          {NOT_FOUND.notTaken.detail}
        </FlowCard>
      </div>
    </div>
  )
}
