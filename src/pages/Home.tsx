import { Button } from '../components/ui/Button'
import { PseudocodeBlock } from '../components/ui/PseudocodeBlock'
import { RoughArrow } from '../components/ui/RoughArrow'
import { RoughBox } from '../components/ui/RoughBox'
import { RoughDiamond } from '../components/ui/RoughDiamond'
import { RoughOval } from '../components/ui/RoughOval'

const HERO_PSEUDOCODE = `si necesitas una web entonces
  diseñar(boceto)
  construir(react, node)
  publicar(vercel)
fin si
devolver app.lista`

function Home() {
  return (
    <section className="flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:justify-center">
      <div className="flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-center lg:gap-10">
          <div className="flex flex-col items-center gap-2">
            <RoughOval id="hero-start" className="h-20 w-36">
              inicio
            </RoughOval>
            <RoughArrow id="hero-arrow-start" direction="down" className="h-10 w-10" />
            <RoughDiamond id="hero-diamond" className="h-44 w-64">
              ¿buscas un dev full stack?
            </RoughDiamond>
            <span className="font-marker text-red text-lg">no</span>
            <RoughArrow id="hero-arrow-no" direction="down" className="h-8 w-8" />
            <RoughBox id="hero-not-taken" variant="not-taken" className="h-28 w-56">
              mira los proyectos de todas formas
            </RoughBox>
          </div>

          <div className="flex flex-col items-center gap-2 lg:flex-row">
            <span className="font-marker text-red text-lg">sí</span>
            <RoughArrow id="hero-arrow-yes-mobile" direction="down" className="h-8 w-8 lg:hidden" />
            <RoughArrow
              id="hero-arrow-yes-desktop"
              direction="right"
              className="hidden h-10 w-16 lg:block"
            />
          </div>

          <div className="flex flex-col items-center gap-6">
            <RoughBox
              id="hero-main"
              className="h-auto w-full max-w-130 sm:w-130"
              contentClassName="flex h-full flex-col items-start gap-4 p-6 text-left"
            >
              <p className="font-daughter text-soft text-sm">proceso: conocer a</p>
              <h1 className="font-marker text-4xl">Randy Madrigal</h1>
              <p className="font-daughter text-lg leading-relaxed">
                Desarrollador{' '}
                <span className="decoration-hl underline decoration-4 underline-offset-4">
                  full stack
                </span>
                . Convierto ideas en flujos claros y luego en apps web con React, TypeScript y
                Node.js.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button id="hero-cta-projects" variant="primary" to="/proyectos">
                  Ver proyectos
                </Button>
                <Button id="hero-cta-contact" variant="secondary">
                  Escríbeme
                </Button>
              </div>
            </RoughBox>

            <RoughArrow id="hero-arrow-end" direction="down" className="h-10 w-10" />
            <RoughOval id="hero-end" variant="end" className="h-20 w-48">
              fin: hablamos
            </RoughOval>
          </div>
        </div>
      </div>

      <PseudocodeBlock
        id="hero-pseudocode"
        filename="inicio.pseudo"
        code={HERO_PSEUDOCODE}
        highlight="app.lista"
        className="h-auto w-full lg:w-80"
      />
    </section>
  )
}

export default Home
