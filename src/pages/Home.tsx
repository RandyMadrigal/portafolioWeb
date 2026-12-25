import { Link } from 'react-router-dom'
import { Seo } from '../components/layout/Seo'
import { DrawOnView } from '../components/ui/DrawOnView'
import { ScrollFlowLine } from '../features/home/components/ScrollFlowLine'
import { Button } from '../components/ui/Button'
import { renderWithHighlight } from '../components/ui/Highlight'
import { PseudocodeBlock } from '../components/ui/PseudocodeBlock'
import { RoughArrow } from '../components/ui/RoughArrow'
import { RoughBox } from '../components/ui/RoughBox'
import { RoughDiamond } from '../components/ui/RoughDiamond'
import { RoughOval } from '../components/ui/RoughOval'
import { PROFILE } from '../data/profile'
import { ContactSection } from '../features/home/components/ContactSection'
import { SkillsSection } from '../features/home/components/SkillsSection'
import { FeaturedProjectsSection } from '../features/projects/components/FeaturedProjectsSection'
import { getWhatsappUrl } from '../lib/whatsapp'

function Home() {
  const whatsappUrl = getWhatsappUrl(PROFILE.whatsappMessage)

  return (
    <ScrollFlowLine>
      {/* No pinta nada aquí: React sube estas etiquetas al <head>. Va dentro
          del contenedor, y no envuelto en un fragmento, para no reindentar la
          página entera por tres líneas. */}
      <Seo
        titulo="Randy Madrigal — Desarrollador Full Stack"
        descripcion="Portafolio de Randy Madrigal, desarrollador full stack. Proyectos con React, TypeScript y Node.js, cada uno con su demo en vivo y su código en GitHub."
        ruta="/"
      />
      <section className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-center lg:pt-4">
        <DrawOnView className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-1 lg:flex-row lg:items-start lg:gap-8">
            <div className="relative flex flex-col items-center gap-1 lg:gap-2">
              {/* Primera parada de la línea que baja por el margen. */}
              <div data-flow-stop>
                <RoughOval id="hero-start" className="h-13 w-29 lg:h-16 lg:w-32">
                  inicio
                </RoughOval>
              </div>
              <RoughArrow
                id="hero-arrow-start"
                direction="down"
                color="ink"
                className="h-6 w-8 lg:h-8"
              />
              {/* Ancho y bajo: la pregunta cabe mejor a lo largo que a lo alto.
                  Índice de contención medido: 0.85. Con los 180x180 de antes era
                  1.12, o sea que el texto se salía por las puntas. */}
              <RoughDiamond id="hero-diamond" className="h-36 w-64 lg:h-40">
                {PROFILE.decisionQuestion}
              </RoughDiamond>

              {/*
                La rama "no" solo existe en escritorio. Apilada en vertical, el "sí"
                parecía salir de la caja del "no", y el botón "Ver proyectos" ya
                lleva al mismo sitio.
              */}
              <span className="font-marker text-red hidden text-[19px] lg:block">no</span>
              <RoughArrow
                id="hero-arrow-no"
                direction="down"
                color="ink"
                className="hidden h-8 w-8 lg:block"
              />
              <RoughBox
                id="hero-not-taken"
                variant="not-taken"
                className="hidden h-20 w-56 lg:block"
              >
                <Link
                  to="/proyectos"
                  className="focus-ring flex h-full w-full items-center justify-center text-center"
                >
                  {PROFILE.notTakenBox}
                </Link>
              </RoughBox>

              {/*
                El camino "no" no muere en su caja: una curva lo devuelve a la caja
                principal, como en el diseño. Solo existe en escritorio, donde hay
                un hueco entre las dos columnas por el que pasar.

                `top-90` (360 px) es donde queda la caja "no" con esta columna:
                óvalo 64 + flecha 32 + rombo 160 + "no" 28 + flecha 32, más los
                `gap-2`. Si cambia el alto de alguna de esas formas, hay que
                recalcularlo.
              */}
              <RoughArrow
                id="hero-arrow-not-taken"
                direction="curve-down-right"
                color="ink"
                className="hidden lg:absolute lg:top-90 lg:-right-32 lg:block lg:h-12 lg:w-32"
              />
            </div>

            {/* `mt-43` (172 px) deja el "sí" a la altura del centro del rombo:
                óvalo 64 + flecha 32 + sus `gap-2`, más la mitad de los 160 del
                rombo. Va atado al alto del rombo de arriba. */}
            <div className="flex items-center gap-1 lg:mt-43">
              <span className="font-marker text-red text-[19px]">sí</span>
              <RoughArrow
                id="hero-arrow-yes-mobile"
                direction="down"
                color="ink"
                className="h-6 w-8 lg:hidden"
              />
              <RoughArrow
                id="hero-arrow-yes-desktop"
                direction="right"
                color="ink"
                className="hidden h-10 w-10 lg:block"
              />
            </div>

            <div className="relative flex flex-col items-center ">
              <RoughBox
                id="hero-main"
                className="h-auto w-full max-w-130 sm:w-130"
                contentClassName="flex h-full flex-col items-start gap-3 p-4 text-left lg:p-6"
              >
                <p className="font-daughter text-soft text-xl">{PROFILE.heroEyebrow}</p>
                {/* Escala del diseño: 52 px en móvil y 84 px en escritorio, interlineado 0.95. */}
                <h1 className="font-marker text-[52px] leading-[0.95] lg:text-[84px]">
                  {PROFILE.name}
                </h1>
                <p className="font-daughter text-xl leading-relaxed">
                  {renderWithHighlight(PROFILE.heroDescription, PROFILE.heroHighlight)}
                </p>

                {/* Texto suelto, no `TechBadge` con logos: el hero ya tiene
                    cuatro cosas compitiendo y esto viene a informar, no a
                    llamar. Los logos siguen estando en «Habilidades». */}
                <p className="font-daughter text-soft text-base">{PROFILE.heroStack.join(' · ')}</p>
                {/* Una sola fila en móvil, con menos hueco: ver el comentario
                    de `shareRow` en Button sobre los dos píxeles que faltaban. */}
                <div className="flex w-full gap-2 sm:flex-wrap sm:gap-3">
                  <Button id="hero-cta-projects" variant="primary" to="/proyectos" shareRow>
                    Ver proyectos
                  </Button>
                  {whatsappUrl && (
                    <Button id="hero-cta-contact" variant="secondary" href={whatsappUrl} shareRow>
                      Escríbeme
                    </Button>
                  )}
                </div>
              </RoughBox>

              <RoughArrow id="hero-arrow-end" direction="down" color="ink" className="h-8 w-8" />
              <RoughOval id="hero-end" variant="end" className="h-16 w-44">
                fin: hablamos
              </RoughOval>

              {/*
                A 1024 el flujo del hero deja unos 18 px de holgura a cada lado: con
                -right-24 el bloque se salía de la pantalla, así que solo sobresale desde xl.
              */}
              <PseudocodeBlock
                id="hero-pseudocode"
                filename={PROFILE.heroPseudocode.filename}
                code={PROFILE.heroPseudocode.code}
                highlight={PROFILE.heroPseudocode.highlight}
                size="compact"
                className="hidden lg:absolute lg:-top-14 lg:-right-4 lg:z-10 lg:block lg:w-64 lg:rotate-2 xl:-top-15 xl:-right-24"
              />
            </div>
          </div>
        </DrawOnView>
      </section>

      <FeaturedProjectsSection />
      <SkillsSection />
      <ContactSection />
    </ScrollFlowLine>
  )
}

export default Home
