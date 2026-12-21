import { ENV } from './env'

/**
 * Devuelve null si VITE_WHATSAPP_NUMBER todavía no está configurado, para que la UI pueda mostrar un estado claro en vez de un
 * enlace roto.
 */
export function getWhatsappUrl(message: string): string | null {
  if (!ENV.VITE_WHATSAPP_NUMBER) return null
  return `https://wa.me/${ENV.VITE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
