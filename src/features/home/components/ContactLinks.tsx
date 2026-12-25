import type { ReactNode } from 'react'
import { DrawnIcon } from '../../../components/ui/DrawnIcon'
import { GithubIcon } from '../../../components/ui/GithubIcon'
import { WhatsappIcon } from '../../../components/ui/WhatsappIcon'
import { PROFILE } from '../../../data/profile'
import { getWhatsappUrl } from '../../../lib/whatsapp'

/**

 * **El CV y el correo solo aparecen cuando existen.** Mientras `cvPath` sea
 * `null` o el correo esté vacío, no se pinta nada: más vale una vía menos que
 * un enlace roto en la cara de quien quiere contratarte. En desarrollo sí se
 * avisa de lo que falta, para que no se olvide.
 */

const ENLACE =
  'focus-ring font-daughter flex min-h-11 min-w-11 flex-col items-center gap-1 px-3 py-2 text-base hover:text-red transition-colors'

function Enlace({
  href,
  etiqueta,
  children,
  externo = false,
  descarga = false,
}: {
  href: string
  etiqueta: string
  children: ReactNode
  externo?: boolean
  descarga?: boolean
}) {
  return (
    <a
      href={href}
      className={ENLACE}
      {...(externo ? { target: '_blank', rel: 'noreferrer' } : {})}
      {...(descarga ? { download: true } : {})}
    >
      {children}
      <span>{etiqueta}</span>
    </a>
  )
}

export function ContactLinks() {
  const whatsappUrl = getWhatsappUrl(PROFILE.whatsappMessage)
  const { github, email } = PROFILE.contactLinks
  const { cvPath } = PROFILE

  const faltan = [!cvPath && 'cvPath', !email && 'contactLinks.email', !whatsappUrl && 'WhatsApp']
    .filter(Boolean)
    .join(', ')

  return (
    <div className="flex w-full flex-col items-center gap-2">
      <div className="flex flex-wrap items-start justify-center gap-4">
        {cvPath && (
          <Enlace href={cvPath} etiqueta="CV" descarga>
            <DrawnIcon shape="doc" />
          </Enlace>
        )}

        {email && (
          <Enlace href={`mailto:${email}`} etiqueta="Correo">
            <DrawnIcon shape="mail" />
          </Enlace>
        )}

        <Enlace href={github} etiqueta="GitHub" externo>
          <GithubIcon />
        </Enlace>

        {whatsappUrl && (
          <Enlace href={whatsappUrl} etiqueta="WhatsApp" externo>
            <WhatsappIcon />
          </Enlace>
        )}
      </div>

      {import.meta.env.DEV && faltan && (
        <p className="font-daughter text-soft text-sm">(falta por configurar: {faltan})</p>
      )}
    </div>
  )
}
