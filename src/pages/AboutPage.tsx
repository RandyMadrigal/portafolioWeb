import { Button } from '../components/ui/Button'
import { PageTitle } from '../components/ui/PageTitle'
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
      <section
        ref={ref}
        className={`flex flex-col gap-8 transition-all duration-300 lg:flex-row lg:items-start lg:gap-12 ${
          isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <div className="flex flex-col items-start gap-4 lg:w-3/5">
          <PageTitle>Sobre mí</PageTitle>

          {ABOUT.paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="font-daughter max-w-[60ch] text-[19px] leading-relaxed md:text-[22px]"
            >
              {paragraph}
            </p>
          ))}

          <p className="font-daughter text-soft text-base">{ABOUT.placeholderNote}</p>

          <div className="flex flex-wrap gap-3">
            {PROFILE.cvPath ? (
              <Button id="about-cv" variant="primary" href={PROFILE.cvPath}>
                Descargar CV
              </Button>
            ) : (
              <p className="font-daughter text-soft text-sm">
                (pendiente: falta subir el CV a public/cv.pdf)
              </p>
            )}

            {whatsappUrl && (
              <Button id="about-contact" variant="secondary" href={whatsappUrl}>
                Escríbeme
              </Button>
            )}
          </div>
        </div>

        <PhotoFrame
          caption={ABOUT.photoCaption}
          className="w-full max-w-72 self-center lg:w-2/5 lg:self-start"
        />
      </section>

      <HowIWorkFlow />
    </div>
  )
}

export default AboutPage
