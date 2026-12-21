import { Button } from '../../../components/ui/Button'
import { RoughArrow } from '../../../components/ui/RoughArrow'
import { RoughBox } from '../../../components/ui/RoughBox'
import { RoughDiamond } from '../../../components/ui/RoughDiamond'
import { RoughOval } from '../../../components/ui/RoughOval'
import { PROFILE } from '../../../data/profile'
import { useInView } from '../../../hooks/useInView'
import { getWhatsappUrl } from '../../../lib/whatsapp'

export function ContactSection() {
  const whatsappUrl = getWhatsappUrl(PROFILE.whatsappMessage)
  const { ref, isInView } = useInView<HTMLElement>()

  return (
    <section
      ref={ref}
      className={`mx-auto flex w-full max-w-xl flex-col items-center gap-4 transition-all duration-300 ${
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <RoughDiamond id="contact-question" className="h-36 w-full max-w-sm">
        {PROFILE.contactQuestion}
      </RoughDiamond>

      <span className="font-marker text-red text-[19px]">sí</span>
      <RoughArrow id="contact-arrow-start" direction="down" className="h-8 w-8" />

      <RoughBox
        id="contact-box"
        className="h-auto w-full"
        contentClassName="flex flex-col items-center gap-4 p-6 text-center"
      >
        <h2 className="font-marker text-3xl">Escríbeme</h2>

        <div className="font-daughter flex flex-wrap items-center justify-center gap-2 text-base">
          <a
            href={PROFILE.contactLinks.github}
            target="_blank"
            rel="noreferrer"
            className="decoration-red focus-ring underline underline-offset-4"
          >
            GitHub
          </a>
          {PROFILE.contactLinks.linkedin && (
            <>
              <span className="text-soft">·</span>
              <a
                href={PROFILE.contactLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="decoration-red focus-ring underline underline-offset-4"
              >
                LinkedIn
              </a>
            </>
          )}
        </div>

        {whatsappUrl ? (
          <Button id="contact-whatsapp" variant="primary" href={whatsappUrl}>
            Escribir por WhatsApp
          </Button>
        ) : (
          <p className="font-daughter text-soft text-sm">
            (pendiente: falta configurar VITE_WHATSAPP_NUMBER)
          </p>
        )}
      </RoughBox>

      <RoughArrow id="contact-arrow-end" direction="down" className="h-8 w-8" />
      <RoughOval id="contact-end" variant="end" className="h-16 w-44">
        fin: hablamos
      </RoughOval>
    </section>
  )
}
