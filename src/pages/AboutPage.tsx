import { Seo } from '../components/layout/Seo'
import { Button } from '../components/ui/Button'
import { PageTitle } from '../components/ui/PageTitle'
import { WhatsappIcon } from '../components/ui/WhatsappIcon'
import { PROFILE } from '../data/profile'
import { HowIWorkFlow } from '../features/about/components/HowIWorkFlow'
import { PhotoFrame } from '../features/about/components/PhotoFrame'
import { useInView } from '../hooks/useInView'
import { getWhatsappUrl } from '../lib/whatsapp'

const ABOUT = PROFILE.about

function AboutPage() {
  const whatsappUrl = getWhatsappUrl(PROFILE.whatsappMessage)
  const { ref, isInView } = useInView<HTMLElement>()

  return (
    <div className="flex flex-col gap-16">
      <Seo
        titulo="Sobre mí — Randy Madrigal"
        descripcion="Desarrollador full stack. Entiendo el problema antes de programar: diseño el flujo, lo construyo con React y Node.js, y lo publico."
        ruta="/sobre-mi"
      />

      {/* Rejilla y no dos columnas sueltas: así la foto va entre el título y el
          texto en móvil, y a la derecha en escritorio, sin pintarla dos veces. */}
      <section
        ref={ref}
        className={`flex flex-col gap-6 transition-[opacity,transform] duration-300 lg:grid lg:grid-cols-[3fr_2fr] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-4 ${
          isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <PageTitle>Sobre mí</PageTitle>

        <PhotoFrame
          caption={ABOUT.photoCaption}
          className="my-2 w-full max-w-56 self-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:my-0 lg:max-w-72 lg:self-start lg:justify-self-center"
        />

        <div className="flex flex-col items-start gap-4">
          {ABOUT.paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="font-daughter max-w-[60ch] text-[19px] leading-relaxed md:text-justify md:text-[22px]"
            >
              {paragraph}
            </p>
          ))}

          {whatsappUrl && (
            <Button
              id="about-contact"
              variant="secondary"
              href={whatsappUrl}
              ariaLabel="Escríbeme por WhatsApp"
            >
              <WhatsappIcon className="h-8 w-8" />
            </Button>
          )}
        </div>
      </section>

      <HowIWorkFlow />
    </div>
  )
}

export default AboutPage
