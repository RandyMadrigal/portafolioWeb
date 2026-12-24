/**
 * Único sitio donde se leen las variables de entorno. Se validan al arrancar
 * para que una variable ausente o mal copiada falle aquí, con un mensaje que
 * dice cuál es, en vez de reventar más adelante con un error que no apunta a
 * la causa.
 *
 * Recuerda que todo lo que lleva el prefijo VITE_ acaba dentro del bundle y
 * cualquiera puede leerlo: aquí solo va lo que es público por diseño.
 *
 * A diferencia del resto del proyecto, esto NO usa Zod. Son tres cadenas y una
 * expresión regular, y Zod pesa 78 KB sin comprimir. Como este archivo lo
 * importa la página de inicio, ese peso viajaba al navegador de cada visitante
 * para comprobar tres variables. El resto del proyecto sigue con Zod: ahí vale
 * la pena, y así queda solo en el paquete del panel.
 */
const SECRET_KEY_PREFIX = 'sb_secret_'

/**
 * El rol que lleva dentro la clave secreta antigua. Las claves de antes son
 * JWT, no cadenas con prefijo, así que mirar solo `sb_secret_` dejaba pasar
 * justo la que más daño hace: `service_role` se salta RLS entero.
 */
const ROL_SECRETO = 'service_role'

/**
 * El `role` que declara una clave de Supabase en formato JWT, o null si no lo
 * es. No comprueba la firma, y no hace falta: aquí no se está autenticando a
 * nadie, solo se mira qué dice la clave de sí misma para no publicarla.
 */
function rolDelJwt(clave: string): string | null {
  const partes = clave.split('.')
  if (partes.length !== 3) return null

  try {
    // base64url -> base64: el JWT cambia dos caracteres y se come el relleno.
    const base64 = partes[1]!.replace(/-/g, '+').replace(/_/g, '/')
    const relleno = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=')
    const carga = JSON.parse(atob(relleno)) as Record<string, unknown>
    return typeof carga.role === 'string' ? carga.role : null
  } catch {
    // Tiene tres partes pero no es un JWT legible: no es asunto de esta red.
    return null
  }
}
const FORMATO_WHATSAPP = /^\d{8,15}$/

export interface Env {
  VITE_SUPABASE_URL: string
  VITE_SUPABASE_PUBLISHABLE_KEY: string
  VITE_WHATSAPP_NUMBER?: string
}

function esUrl(valor: string): boolean {
  try {
    new URL(valor)
    return true
  } catch {
    return false
  }
}

type Resultado = { ok: true; env: Env } | { ok: false; errores: string[] }

/**
 * Revisa las variables y devuelve **todos** los fallos, no solo el primero:
 * quien está configurando el proyecto arregla los tres de una vez en lugar de
 * descubrirlos de uno en uno.
 */
export function validarEnv(crudo: Record<string, unknown>): Resultado {
  const errores: string[] = []

  const url = crudo.VITE_SUPABASE_URL
  if (typeof url !== 'string' || !esUrl(url)) {
    errores.push('  · VITE_SUPABASE_URL: VITE_SUPABASE_URL debe ser la Project URL de Supabase.')
  }

  const clave = crudo.VITE_SUPABASE_PUBLISHABLE_KEY
  if (typeof clave !== 'string' || clave.length === 0) {
    errores.push(
      '  · VITE_SUPABASE_PUBLISHABLE_KEY: Falta VITE_SUPABASE_PUBLISHABLE_KEY (Supabase → Settings → API).',
    )
  } else if (clave.startsWith(SECRET_KEY_PREFIX) || rolDelJwt(clave) === ROL_SECRETO) {
    // Red de seguridad: la clave secreta se salta RLS y no puede viajar al
    // navegador. Se miran las dos formas, la nueva (`sb_secret_…`) y la vieja
    // (un JWT que declara `service_role`), porque los proyectos antiguos
    // siguen dando la segunda y pasaba el filtro sin que nadie se enterara.
    errores.push(
      '  · VITE_SUPABASE_PUBLISHABLE_KEY: VITE_SUPABASE_PUBLISHABLE_KEY contiene una clave secreta. En el frontend solo va la pública.',
    )
  }

  // Opcional: sin número, la interfaz oculta los botones de WhatsApp en vez de romperse.
  const whatsapp = crudo.VITE_WHATSAPP_NUMBER
  const whatsappVacio = whatsapp === undefined || whatsapp === ''
  if (!whatsappVacio && (typeof whatsapp !== 'string' || !FORMATO_WHATSAPP.test(whatsapp))) {
    errores.push(
      '  · VITE_WHATSAPP_NUMBER: VITE_WHATSAPP_NUMBER va en formato internacional, sin + ni espacios.',
    )
  }

  if (errores.length > 0) return { ok: false, errores }

  return {
    ok: true,
    env: {
      VITE_SUPABASE_URL: url as string,
      VITE_SUPABASE_PUBLISHABLE_KEY: clave as string,
      ...(whatsappVacio ? {} : { VITE_WHATSAPP_NUMBER: whatsapp as string }),
    },
  }
}

function readEnv(): Env {
  const resultado = validarEnv(import.meta.env as unknown as Record<string, unknown>)

  if (!resultado.ok) {
    throw new Error(
      `Revisa tu archivo .env en la raíz del proyecto:\n${resultado.errores.join('\n')}`,
    )
  }

  return resultado.env
}

export const ENV = readEnv()
