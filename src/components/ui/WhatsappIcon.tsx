import { siWhatsapp } from 'simple-icons'

/** Verde de marca de WhatsApp, el que trae `simple-icons`. */
const VERDE = `#${siWhatsapp.hex}`

/**
 * El logotipo de WhatsApp, tal cual: viene de `simple-icons` (CC0).
 *
 * Es el único sitio del portafolio con un icono de marca en vez de una forma
 * dibujada, porque un logo redibujado a mano deja de reconocerse, que es justo
 * lo que tiene que hacer.
 *
 * Es decorativo (`aria-hidden`): quien lo use tiene que poner el nombre
 * accesible en el botón o el enlace que lo envuelve.
 */
export function WhatsappIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`h-7 w-7 ${className ?? ''}`}
      style={{ fill: VERDE }}
    >
      <path d={siWhatsapp.path} />
    </svg>
  )
}
