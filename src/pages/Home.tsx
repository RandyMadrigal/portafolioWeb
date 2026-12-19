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

function Home() {
  return (
    <div className="flex flex-col gap-16">
      <section className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-center lg:pt-4">
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-4 lg:flex-row lg:items-center lg:gap-8">
            <div className="flex flex-col items-center gap-2">
              <RoughOval id="hero-start" className="h-16 w-32">
                inicio
              </RoughOval>
              <RoughArrow id="hero-arrow-start" direction="down" color="ink" className="h-8 w-8" />
              <RoughDiamond id="hero-diamond" className="h-45 w-45">
                {PROFILE.decisionQuestion}
              </RoughDiamond>
              <span className="font-marker text-red text-lg">no</span>
              <RoughArrow id="hero-arrow-no" direction="down" color="ink" className="h-8 w-8" />
              <RoughBox id="hero-not-taken" variant="not-taken" className="h-40 w-56">
                {PROFILE.notTakenBox}
              </RoughBox>
            </div>

            <div className="flex flex-col items-center gap-1 lg:flex-row">
              <span className="font-marker text-red text-lg">sí</span>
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
                <h1 className="font-marker text-4xl">{PROFILE.name}</h1>
                <p className="font-daughter text-xl leading-relaxed">
                  {renderWithHighlight(PROFILE.heroDescription, PROFILE.heroHighlight)}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button id="hero-cta-projects" variant="primary" to="/proyectos">
                    Ver proyectos
                  </Button>
                  <Button id="hero-cta-contact" variant="secondary" to="/#contacto">
                    Escríbeme
                  </Button>
                </div>
              </RoughBox>

              <RoughArrow id="hero-arrow-end" direction="down" color="ink" className="h-8 w-8" />
              <RoughOval id="hero-end" variant="end" className="h-16 w-44">
                fin: hablamos
              </RoughOval>

              <PseudocodeBlock
                id="hero-pseudocode"
                filename={PROFILE.heroPseudocode.filename}
                code={PROFILE.heroPseudocode.code}
                highlight={PROFILE.heroPseudocode.highlight}
                size="compact"
                className="w-full lg:absolute lg:-top-24 lg:-right-24 lg:z-10 lg:w-64 lg:rotate-2"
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
