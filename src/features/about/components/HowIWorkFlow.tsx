import { FlowCard } from '../../../components/ui/FlowCard'
import { RedNote } from '../../../components/ui/RedNote'
import { RoughArrow } from '../../../components/ui/RoughArrow'
import { RoughDiamond } from '../../../components/ui/RoughDiamond'
import { RoughOval } from '../../../components/ui/RoughOval'
import { SectionTitle } from '../../../components/ui/SectionTitle'
import { PROFILE } from '../../../data/profile'
import { useInView } from '../../../hooks/useInView'

const FLOW = PROFILE.about.howIWork

function Label({ children }: { children: string }) {
  return <span className="font-marker text-red text-[19px]">{children}</span>
}

/**
 * El ciclo idea → boceto → construir → ¿funciona bien? → publicar, con el
 * retorno por "probar y corregir". Se dibuja dos veces: en horizontal con el
 * bucle debajo (xl) y en vertical (por debajo de xl), como pide la regla
 * responsive de los flujos.
 */
export function HowIWorkFlow() {
  const { ref, isInView } = useInView<HTMLElement>()

  const start = (
    <RoughOval id="work-start" className="h-16 w-32 shrink-0">
      {FLOW.start}
    </RoughOval>
  )
  const sketch = (
    <FlowCard id="work-sketch" title={FLOW.sketch.title} className="h-24 w-full shrink-0 xl:w-44">
      {FLOW.sketch.detail}
    </FlowCard>
  )
  const build = (
    <FlowCard id="work-build" title={FLOW.build.title} className="h-24 w-full shrink-0 xl:w-44">
      {FLOW.build.detail}
    </FlowCard>
  )
  const decision = (
    <RoughDiamond id="work-decision" className="h-36 w-full shrink-0 sm:w-80 xl:h-40 xl:w-56">
      {FLOW.question}
    </RoughDiamond>
  )
  const fix = (
    <FlowCard id="work-fix" title={FLOW.fix.title} className="h-24 w-full shrink-0 xl:w-56">
      {FLOW.fix.detail}
    </FlowCard>
  )
  const end = (
    <RoughOval id="work-end" variant="end" className="h-16 w-36 shrink-0">
      {FLOW.end}
    </RoughOval>
  )

  return (
    <section
      ref={ref}
      className={`flex flex-col gap-6 transition-all duration-300 ${
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <SectionTitle>{FLOW.title}</SectionTitle>

      {/*
        Escritorio: una rejilla de 9 columnas (una por forma y por flecha) para que
        el bucle de la segunda fila caiga alineado bajo "construir" y bajo el rombo
        sin medidas a mano.
      */}
      <div className="hidden xl:grid xl:grid-cols-[auto_auto_auto_auto_auto_auto_auto_auto_auto] xl:items-center xl:gap-x-3">
        {start}
        <RoughArrow id="work-arrow-1" direction="right" className="h-8 w-10" />
        {sketch}
        <RoughArrow id="work-arrow-2" direction="right" className="h-8 w-10" />
        {build}
        <RoughArrow id="work-arrow-3" direction="right" className="h-8 w-10" />
        {decision}
        <div className="flex flex-col items-center">
          <Label>sí</Label>
          <RoughArrow id="work-arrow-yes" direction="right" className="h-8 w-10" />
        </div>
        {end}

        <div className="col-span-2 col-start-5 flex flex-col items-start">
          <RoughArrow id="work-arrow-back" direction="curve-up" className="ml-10 h-24 w-20" />
          {fix}
        </div>
        <div className="col-start-7 flex items-start gap-1">
          <RoughArrow id="work-arrow-no" direction="curve-down-left" className="h-28 w-28" />
          <Label>no</Label>
        </div>
      </div>

      {/* Por debajo de xl el mismo ciclo baja en vertical. */}
      <div className="flex flex-col items-center gap-2 xl:hidden">
        {start}
        <RoughArrow id="work-arrow-1-sm" direction="down" className="h-10 w-10" />
        {sketch}
        <RoughArrow id="work-arrow-2-sm" direction="down" className="h-10 w-10" />
        {build}
        <RoughArrow id="work-arrow-3-sm" direction="down" className="h-10 w-10" />
        {decision}

        <Label>no</Label>
        <RoughArrow id="work-arrow-no-sm" direction="down" className="h-10 w-10" />
        {fix}
        <div className="flex items-center gap-2">
          <RoughArrow id="work-arrow-back-sm" direction="curve-up" className="h-20 w-16" />
          <RedNote>{FLOW.backNote}</RedNote>
        </div>

        <Label>sí</Label>
        <RoughArrow id="work-arrow-yes-sm" direction="down" className="h-10 w-10" />
        {end}
      </div>
    </section>
  )
}
