import { AppError } from '../../../lib/errors'
import { supabase } from '../../../lib/supabase'

const BUCKET = 'project-media'
const CARPETA = 'proyectos'

/**
 * Subida y borrado de las capturas. Igual que el resto de servicios, traduce
 * el error de Supabase a un AppError en español.
 *
 * Quien decide si esta subida está permitida es la política del bucket, que
 * solo deja escribir al usuario de Chan. Aquí no se comprueba la sesión.
 */

function extensionDe(archivo: File): string {
  return archivo.name.split('.').pop()?.toLowerCase() ?? 'png'
}

/**
 * Sube la imagen y devuelve su ruta DENTRO del bucket, que es lo que guarda
 * la columna `image_path`. El nombre se genera: usar el del archivo invita a
 * colisiones y a rutas raras con espacios o acentos.
 */
export async function uploadProjectImage(archivo: File): Promise<string> {
  const ruta = `${CARPETA}/${crypto.randomUUID()}.${extensionDe(archivo)}`

  const { error } = await supabase.storage.from(BUCKET).upload(ruta, archivo, {
    contentType: archivo.type,
    upsert: false,
  })

  if (error) {
    throw new AppError('No se pudo subir la imagen. Revisa tu conexión e inténtalo de nuevo.')
  }

  return ruta
}

/**
 * Borra una imagen del bucket. No lanza si falla: se usa al reemplazar o
 * quitar una captura, y dejar un archivo huérfano es menos grave que impedir
 * que el proyecto se guarde.
 */
export async function deleteProjectImage(ruta: string): Promise<void> {
  const { error } = await supabase.storage.from(BUCKET).remove([ruta])
  if (error && import.meta.env.DEV) {
    console.error('No se pudo borrar la imagen del bucket:', ruta, error)
  }
}
