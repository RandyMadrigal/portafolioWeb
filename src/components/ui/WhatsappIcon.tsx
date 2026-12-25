import { siWhatsapp } from 'simple-icons'

/** Verde de marca de WhatsApp, el que trae `simple-icons`. */
const VERDE = `#${siWhatsapp.hex}`

/**
 * El logotipo de WhatsApp, tal cual: viene de `simple-icons` (CC0).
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
