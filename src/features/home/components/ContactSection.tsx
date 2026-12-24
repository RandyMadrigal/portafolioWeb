import { Button } from '../../../components/ui/Button'
import { WhatsappIcon } from '../../../components/ui/WhatsappIcon'
import { DrawOnView } from '../../../components/ui/DrawOnView'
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
      className={`mx-auto flex w-full max-w-xl flex-col items-center gap-4 transition-[opacity,transform] duration-300 ${
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      {/*
        Más alto en móvil: por debajo de `sm` el rombo no llega a sus 384 px y,
        al estrecharse, la pregunta se salía por las puntas. Índice de
        contención medido a 375 px: 1.08 con `h-36` y 0.98 con `h-44`. Desde
        `sm` el ancho ya es el máximo y la altura original vuelve a sobrar.
      */}
      {/* `data-flow-stop`: aquí termina la línea que baja por el margen. */}
      <div data-flow-stop className="w-full max-w-sm">
        <DrawOnView>
          <RoughDiamond id="contact-question" className="h-44 w-full sm:h-36">
            {PROFILE.contactQuestion}
          </RoughDiamond>
        </DrawOnView>
      </div>

      <span className="font-marker text-red text-[19px]">sí</span>
      <RoughArrow id="contact-arrow-start" direction="down" className="h-8 w-8" />

      <DrawOnView className="w-full">
        <RoughBox
          id="contact-box"
          className="h-auto w-full"
          contentClassName="flex flex-col items-center gap-4 p-6 text-center"
        >
          <h2 className="font-marker text-3xl">Escríbeme</h2>

          <p className="font-daughter text-lg">{PROFILE.contactText}</p>

          <div className="font-daughter flex flex-wrap items-center justify-center gap-6 text-base">
            <a
              href={PROFILE.contactLinks.github}
              target="_blank"
              rel="noreferrer"
              className="decoration-red focus-ring underline underline-offset-4"
            >
              GitHub
            </a>

            {whatsappUrl ? (
              <Button
                id="contact-whatsapp"
                variant="secondary"
                href={whatsappUrl}
                ariaLabel="Escribir por WhatsApp"
              >
                <WhatsappIcon className="h-8 w-8" />
              </Button>
            ) : (
              <p className="font-daughter text-soft text-sm">
                (pendiente: falta configurar VITE_WHATSAPP_NUMBER)
              </p>
            )}
          </div>
        </RoughBox>
      </DrawOnView>

      <RoughArrow id="contact-arrow-end" direction="down" className="h-8 w-8" />
      <RoughOval id="contact-end" variant="end" className="h-16 w-44">
        fin: hablamos
      </RoughOval>
    </section>
  )
}
