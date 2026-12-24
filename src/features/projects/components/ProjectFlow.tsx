import { FlowCard } from '../../../components/ui/FlowCard'
import { RoughArrow } from '../../../components/ui/RoughArrow'
import { RoughDiamond } from '../../../components/ui/RoughDiamond'
import { RoughOval } from '../../../components/ui/RoughOval'
import type { Flujo } from '../../../lib/project-flow'

interface ProjectFlowProps {
  flujo: Flujo
  /** Para que las seeds de las formas no se repitan entre proyectos. */
  slug: string
}

/**
 * El proyecto contado como diagrama: inicio → problema → decisión → solución
 * → resultado → fin.
 *
 * En escritorio se lee de izquierda a derecha; por debajo de xl baja en
 * vertical con las flechas hacia abajo, como pide la regla responsive.
 */
export function ProjectFlow({ flujo, slug }: ProjectFlowProps) {
  const inicio = (
    <RoughOval id={`flujo-${slug}-inicio`} className="h-12 w-24 shrink-0">
      inicio
    </RoughOval>
  )
  const problema = (
    <FlowCard
      id={`flujo-${slug}-problema`}
      title="problema"
      variant="stage"
      className="h-auto w-full xl:min-w-0 xl:flex-1"
    >
      {flujo.problem}
    </FlowCard>
  )
  const decision = (
    <RoughDiamond
      id={`flujo-${slug}-decision`}
      size="compact"
      /* Estrecho a propósito: con seis formas y cinco flechas, un rombo ancho
         empuja el resto fuera del contenedor. El texto va en tamaño compact. */
      className="h-44 w-full shrink-0 sm:w-80 xl:h-56 xl:w-40"
    >
      {flujo.decision}
    </RoughDiamond>
  )
  const solucion = (
    <FlowCard
      id={`flujo-${slug}-solucion`}
      title="solución"
      variant="stage"
      className="h-auto w-full xl:min-w-0 xl:flex-1"
    >
      {flujo.solution}
    </FlowCard>
  )
  const resultado = (
    <FlowCard
      id={`flujo-${slug}-resultado`}
      title="resultado"
      variant="stage"
      className="h-auto w-full xl:min-w-0 xl:flex-1"
    >
      {flujo.result}
    </FlowCard>
  )
  const fin = (
    <RoughOval id={`flujo-${slug}-fin`} variant="end" className="h-12 w-20 shrink-0">
      fin
    </RoughOval>
  )

  const flechaH = (nombre: string) => (
    <RoughArrow
      id={`flujo-${slug}-${nombre}`}
      direction="right"
      className="h-8 w-8 shrink-0"
      key={nombre}
    />
  )
  const flechaV = (nombre: string) => (
    <RoughArrow id={`flujo-${slug}-${nombre}-v`} direction="down" className="h-10 w-10" />
  )

  return (
    <>
      {/* Escritorio: el flujo se lee en horizontal. */}
      <div className="hidden items-center justify-center gap-2 xl:flex">
        {inicio}
        {flechaH('a1')}
        {problema}
        {flechaH('a2')}
        {decision}
        {flechaH('a3')}
        {solucion}
        {flechaH('a4')}
        {resultado}
        {flechaH('a5')}
        {fin}
      </div>

      {/* Por debajo de xl, el mismo flujo baja en vertical. */}
      <div className="flex flex-col items-center gap-2 xl:hidden">
        {inicio}
        {flechaV('a1')}
        {problema}
        {flechaV('a2')}
        {decision}
        {flechaV('a3')}
        {solucion}
        {flechaV('a4')}
        {resultado}
        {flechaV('a5')}
        {fin}
      </div>
    </>
  )
}
