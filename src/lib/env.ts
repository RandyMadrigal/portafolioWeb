import { z } from 'zod'

/**
 * Único sitio donde se leen las variables de entorno. Se validan al arrancar
 * para que una variable ausente o mal copiada falle aquí, con un mensaje que
 * dice cuál es, en vez de reventar más adelante con un error que no apunta a
 * la causa.
 *
 * Recuerda que todo lo que lleva el prefijo VITE_ acaba dentro del bundle y
 * cualquiera puede leerlo: aquí solo va lo que es público por diseño.
 */
const SECRET_KEY_PREFIX = 'sb_secret_'

const envSchema = z.object({
  VITE_SUPABASE_URL: z.url('VITE_SUPABASE_URL debe ser la Project URL de Supabase.'),

  VITE_SUPABASE_PUBLISHABLE_KEY: z
    .string()
    .min(1, 'Falta VITE_SUPABASE_PUBLISHABLE_KEY (Supabase → Settings → API).')
    // Red de seguridad: la clave secreta se salta RLS y no puede viajar al navegador.
    .refine(
      (key) => !key.startsWith(SECRET_KEY_PREFIX),
      'VITE_SUPABASE_PUBLISHABLE_KEY contiene una clave secreta. En el frontend solo va la pública.',
    ),

  /** Opcional: sin número, la interfaz oculta los botones de WhatsApp en vez de romperse. */
  VITE_WHATSAPP_NUMBER: z
    .string()
    .regex(/^\d{8,15}$/, 'VITE_WHATSAPP_NUMBER va en formato internacional, sin + ni espacios.')
    .optional()
    .or(z.literal('')),
})

function readEnv() {
  const result = envSchema.safeParse(import.meta.env)

  if (!result.success) {
    const detalle = result.error.issues
      .map((issue) => `  · ${String(issue.path[0])}: ${issue.message}`)
      .join('\n')

    throw new Error(`Revisa tu archivo .env en la raíz del proyecto:\n${detalle}`)
  }

  return result.data
}

export const ENV = readEnv()
