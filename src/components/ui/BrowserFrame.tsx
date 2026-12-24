import type { ReactNode } from 'react'
import { RoughBox } from './RoughBox'

interface BrowserFrameProps {
  /** Id único y estable: de aquí sale la seed para que el trazo no tiemble entre renders. */
  id: string
  /** Lo que se lee en la barra, sin protocolo (p. ej. "dailyinochi.com"). */
  url: string
  /** Destino de "Abrir en otra pestaña": siempre visible, porque algunos sitios bloquean el iframe. */
  href: string
  /** El iframe de la demo o la captura que lo sustituye. */
  children: ReactNode
  className?: string
}

/** Marco de navegador dibujado para las demos en vivo. */
export function BrowserFrame({ id, url, href, children, className }: BrowserFrameProps) {
  return (
    <RoughBox id={id} className={className} contentClassName="flex h-full flex-col p-2 text-left">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-2 py-1">
        <span className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="bg-red h-3 w-3 rounded-full" />
          <span className="bg-hl h-3 w-3 rounded-full" />
          <span className="bg-green h-3 w-3 rounded-full" />
        </span>
        <span className="font-daughter text-soft min-w-0 truncate text-base">{url}</span>
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="font-daughter decoration-red focus-ring ml-auto flex min-h-11 shrink-0 items-center text-base underline underline-offset-4"
        >
          Abrir en otra pestaña
        </a>
      </div>

      <div className="border-ink aspect-video w-full overflow-hidden border-2">{children}</div>
    </RoughBox>
  )
}
