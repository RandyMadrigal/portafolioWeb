import { Button } from '../ui/Button'
import { PseudocodeBlock } from '../ui/PseudocodeBlock'
import { RedNote } from '../ui/RedNote'
import { RoughArrow } from '../ui/RoughArrow'
import { RoughBox } from '../ui/RoughBox'
import { RoughOval } from '../ui/RoughOval'
import { PROFILE } from '../../data/profile'

const ERROR = PROFILE.error

interface ErrorFallbackProps {
  /** A dónde lleva el botón: `/` en el sitio, `/admin` en el panel. */
  destino: string
  /** Lo que dice ese botón. */
  destinoLabel: string
  /**
   * Prefijo de los `id` de las formas dibujadas. Dos fallbacks montados a la
   * vez (sitio y panel) no pueden compartirlos: de un `id` sale la semilla del
   * trazo, y repetirlo daría el mismo dibujo en los dos.
   */
  idPrefijo: string
}

/**
 * La pantalla que se ve cuando algo revienta. Solo pinta: quién la muestra y
 * cuándo lo decide `ErrorBoundary`.
 *
 * El botón **recarga de verdad** en vez de navegar con React Router, y es a
 * propósito. Un `<Link>` cambiaría la ruta sin desmontar el boundary, que
 * seguiría en estado de error y volvería a mostrar esta misma caja: el botón
 * parecería roto. Una recarga deja la aplicación en un estado limpio, que es
 * justo lo que hace falta cuando no se sabe qué se rompió.
 */
export function ErrorFallback({ destino, destinoLabel, idPrefijo }: ErrorFallbackProps) {
  return (
    <div className="mx-auto flex w-full max-w-320 flex-col gap-8 px-4 py-10 lg:px-17.5 xl:flex-row xl:items-start xl:gap-6">
      <section className="flex flex-col items-center gap-3 xl:flex-1">
        <RoughBox
          id={`${idPrefijo}-box`}
          className="h-auto w-full xl:max-w-[31rem]"
          contentClassName="flex flex-col items-start gap-4 p-6 text-left sm:p-8"
        >
          <p className="font-daughter text-soft text-lg">{ERROR.eyebrow}</p>

          <h1 className="font-marker text-5xl leading-none md:text-7xl">Se rompió algo</h1>

          <p className="font-daughter max-w-[40ch] text-[22px] leading-snug md:text-3xl">
            {ERROR.title}
          </p>
          <p className="font-daughter text-soft max-w-[40ch] text-[17px] md:text-xl">
            {ERROR.help}
          </p>

          <Button id={`${idPrefijo}-volver`} variant="primary" onClick={() => recargarEn(destino)}>
            {destinoLabel}
          </Button>
        </RoughBox>

        <RoughArrow id={`${idPrefijo}-arrow-end`} direction="down" className="h-10 w-10" />
        <RoughOval id={`${idPrefijo}-end`} variant="end" className="h-16 w-72">
          {ERROR.end}
        </RoughOval>
      </section>

      <aside className="flex flex-col items-start gap-2 xl:w-52">
        <PseudocodeBlock
          id={`${idPrefijo}-pseudocode`}
          filename={ERROR.pseudoFilename}
          code={ERROR.pseudocode}
          className="w-full"
        />

        <RedNote className="max-w-56">{ERROR.note}</RedNote>
      </aside>
    </div>
  )
}

/** Recarga la página en `destino`, sin pasar por React Router (ver arriba). */
function recargarEn(destino: string) {
  window.location.assign(destino)
}
