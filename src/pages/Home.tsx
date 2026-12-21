import { Link } from 'react-router-dom'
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
    <div className="flex flex-col gap-16">
      <section className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-center lg:pt-4">
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-4 lg:flex-row lg:items-center lg:gap-8">
            <div className="relative flex flex-col items-center gap-2">
              <RoughOval id="hero-start" className="h-16 w-32">
                inicio
              </RoughOval>
              <RoughArrow id="hero-arrow-start" direction="down" color="ink" className="h-8 w-8" />
              <RoughDiamond id="hero-diamond" className="h-45 w-45">
                {PROFILE.decisionQuestion}
              </RoughDiamond>
              <span className="font-marker text-red text-[19px]">no</span>
              <RoughArrow id="hero-arrow-no" direction="down" color="ink" className="h-8 w-8" />
              <RoughBox id="hero-not-taken" variant="not-taken" className="h-40 w-56">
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
              */}
              <RoughArrow
                id="hero-arrow-not-taken"
                direction="curve-down-right"
                color="ink"
                className="hidden lg:absolute lg:-right-32 lg:bottom-27 lg:block lg:h-12 lg:w-32"
              />
            </div>

            <div className="flex flex-col items-center gap-1 lg:flex-row">
              <span className="font-marker text-red text-[19px]">sí</span>
              <RoughArrow
                id="hero-arrow-yes-mobile"
                direction="down"
                color="ink"
                className="h-8 w-8 lg:hidden"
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
                contentClassName="flex h-full flex-col items-start gap-3 p-6 text-justify"
              >
                <p className="font-daughter text-soft text-xl">{PROFILE.heroEyebrow}</p>
                {/* Escala del diseño: 52 px en móvil y 84 px en escritorio, interlineado 0.95. */}
                <h1 className="font-marker text-[52px] leading-[0.95] lg:text-[84px]">
                  {PROFILE.name}
                </h1>
                <p className="font-daughter text-xl leading-relaxed">
                  {renderWithHighlight(PROFILE.heroDescription, PROFILE.heroHighlight)}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button id="hero-cta-projects" variant="primary" to="/proyectos">
                    Ver proyectos
                  </Button>
                  {whatsappUrl && (
                    <Button id="hero-cta-contact" variant="secondary" href={whatsappUrl}>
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
                className="w-full lg:absolute lg:-top-28 lg:-right-4 lg:z-10 lg:w-64 lg:rotate-2 xl:-top-15 xl:-right-24"
              />
            </div>
          </div>
        </div>
      </section>

      <FeaturedProjectsSection />
      <SkillsSection />
      <ContactSection />
    </div>
  )
}

export default Home
