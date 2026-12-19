const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER

/**
 * Devuelve null si VITE_WHATSAPP_NUMBER todavía no está configurado, para que la UI pueda mostrar un estado claro en vez de un
 * enlace roto.
 */
export function getWhatsappUrl(message: string): string | null {
  if (!WHATSAPP_NUMBER) return null
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
