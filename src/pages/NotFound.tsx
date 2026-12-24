import { useLocation } from 'react-router-dom'
import { Seo } from '../components/layout/Seo'
import { Button } from '../components/ui/Button'
import { PseudocodeBlock } from '../components/ui/PseudocodeBlock'
import { RedNote } from '../components/ui/RedNote'
import { RoughArrow } from '../components/ui/RoughArrow'
import { RoughBox } from '../components/ui/RoughBox'
import { RoughOval } from '../components/ui/RoughOval'
import { PROFILE } from '../data/profile'
import { NotFoundFlow } from '../features/not-found/components/NotFoundFlow'

const NOT_FOUND = PROFILE.notFound

function NotFound() {
  const { pathname } = useLocation()

  return (
    <div className="flex flex-col gap-8 xl:flex-row xl:items-start xl:gap-6">
      {/* noIndex: una dirección que no existe no debe salir en Google. Sin
          esto Google la indexaría igual, porque el servidor responde 200 con
          el mismo index.html que el resto (es una SPA, no hay 404 de verdad). */}
      <Seo
        titulo="Página no encontrada — Randy Madrigal"
        descripcion="Esta página no existe o cambió de lugar. Vuelve al inicio o mira los proyectos."
        ruta={pathname}
        noIndex
      />

      {/* El flujo lateral no cabe por debajo de xl: ahí se muestra solo la salida. */}
      <NotFoundFlow path={pathname} className="hidden xl:flex" />

      <section className="flex flex-col items-center gap-3 xl:flex-1">
        <RoughBox
          id="not-found-box"
          className="h-auto w-full xl:max-w-[31rem]"
          contentClassName="flex flex-col items-start gap-4 p-6 text-left sm:p-8"
        >
          <p className="font-daughter text-soft text-lg">{NOT_FOUND.eyebrow}</p>

          <h1 className="font-marker text-7xl leading-none md:text-[110px]">404</h1>

          <p className="font-daughter max-w-[40ch] text-[22px] leading-snug md:text-3xl">
            {NOT_FOUND.title}
          </p>
          <p className="font-daughter text-soft max-w-[40ch] text-[17px] md:text-xl">
            {NOT_FOUND.help}
          </p>

          <div className="flex flex-wrap gap-3">
            <Button id="not-found-home" variant="primary" to="/">
              Volver al inicio
            </Button>
            <Button id="not-found-projects" variant="secondary" to="/proyectos">
              Ver proyectos
            </Button>
          </div>
        </RoughBox>

        <RoughArrow id="not-found-arrow-end" direction="down" className="h-10 w-10" />
        <RoughOval id="not-found-end" variant="end" className="h-16 w-72">
          {NOT_FOUND.end}
        </RoughOval>
      </section>

      <aside className="flex flex-col items-start gap-2 xl:w-52">
        <PseudocodeBlock
          id="not-found-pseudocode"
          filename={NOT_FOUND.pseudoFilename}
          code={NOT_FOUND.pseudocode}
          className="w-full"
        />

        <RedNote className="max-w-56">{NOT_FOUND.note}</RedNote>
        <RoughArrow
          id="not-found-arrow-note"
          direction="curve-down-left"
          className="hidden h-20 w-40 xl:block"
        />
      </aside>
    </div>
  )
}

export default NotFound
