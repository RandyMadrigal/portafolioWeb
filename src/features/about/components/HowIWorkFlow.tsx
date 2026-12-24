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
  /*
   * 132 px por debajo de `sm`, no 96: en la columna del «no» la caja se queda
   * en 159 px de ancho a 360 y «probar y corregir» pasa a dos líneas, que
   * empujan el detalle fuera del recuadro. Medido: el contenido pide 132 a 360
   * y 390, y vuelve a caber en 96 desde 430, donde el título entra en una sola
   * línea. Se deja la caja más alta en todo el tramo estrecho porque un hueco
   * de más dentro del recuadro no se nota y un texto fuera sí.
   */
  const fix = (
    <FlowCard
      id="work-fix"
      title={FLOW.fix.title}
      className="h-24 w-full shrink-0 max-sm:h-33 xl:w-56"
    >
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
      className={`flex flex-col gap-6 transition-[opacity,transform] duration-300 ${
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

        {/*
          Las dos salidas del rombo, cada una en su columna: el «no» baja a
          «probar y corregir» y vuelve a «construir»; el «sí» sigue recto hasta
          «publicar». En una sola columna el «sí» quedaba colgando de la caja de
          corregir, que no decide nada, y el ciclo no se cerraba.
        */}
        <div className="grid w-full grid-cols-[1fr_auto] items-stretch gap-x-2 sm:gap-x-4">
          <div className="flex flex-col items-center gap-1">
            <Label>no</Label>
            <RoughArrow id="work-arrow-no-sm" direction="down" className="h-10 w-10" />
            {fix}
            {/* La vuelta al principio: la flecha sube y la nota dice adónde. */}
            <div className="mt-1 flex w-full flex-col items-start gap-0.5">
              <RoughArrow id="work-arrow-back-sm" direction="curve-up" className="h-16 w-12" />
              <RedNote>{FLOW.backNote}</RedNote>
            </div>
          </div>

          {/* La flecha del «sí» crece hasta donde haga falta para que «publicar»
              cierre el diagrama a la altura del final del otro camino. */}
          <div className="flex flex-col items-center gap-1">
            <Label>sí</Label>
            <RoughArrow id="work-arrow-yes-sm" direction="down" className="w-10 min-h-16 flex-1" />
            {end}
          </div>
        </div>
      </div>
    </section>
  )
}
