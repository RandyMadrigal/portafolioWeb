import { ENV } from './env'

const BUCKET = 'project-media'

/**
 * URL pública de una imagen del bucket a partir de la ruta que guarda la
 * columna image_path. El bucket es de lectura pública, así que no hace falta
 * firmar nada ni traer el cliente de Supabase hasta los componentes.
 */
export function getMediaUrl(path: string | null): string | null {
  if (!path) return null
  return `${ENV.VITE_SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`
}
