/** Error propio de la app: los servicios nunca dejan pasar el error crudo de Supabase. */
export class AppError extends Error {
  constructor(
    message: string,
    readonly code?: string,
  ) {
    super(message)
    this.name = 'AppError'
  }
}

/**
 * Traducción de los códigos de Postgres y PostgREST a algo que una persona
 * pueda leer. Vive solo aquí: si el mismo código aparece en dos sitios con dos
 * textos distintos, el usuario recibe mensajes contradictorios.
 */
const MENSAJES: Record<string, string> = {
  '42501': 'No tienes permiso para hacer eso. Vuelve a iniciar sesión.',
  '23505': 'Ya existe un proyecto con esa URL.',
  '23514': 'Algún dato no cumple las reglas. Revisa el formulario.',
  '23502': 'Falta un dato obligatorio.',
  PGRST116: 'No encontramos lo que buscabas.',
  PGRST301: 'Tu sesión caducó. Vuelve a iniciar sesión.',
}

/**
 * Errores que NO tiene sentido reintentar: no van a cambiar por insistir.
 * Los de red o de servidor sí, y de eso se encarga TanStack Query.
 */
const SIN_REINTENTO = new Set(Object.keys(MENSAJES))

const MENSAJE_POR_DEFECTO =
  'No se pudieron cargar los datos. Revisa tu conexión e inténtalo de nuevo.'

interface ErrorDeSupabase {
  code?: string | null
  message?: string
}

export function mapDbError(error: ErrorDeSupabase): AppError {
  const code = error.code ?? undefined
  return new AppError(MENSAJES[code ?? ''] ?? MENSAJE_POR_DEFECTO, code)
}

/**
 * Códigos que significan "ya no hay sesión válida", no "no tienes permiso".
 *
 * PGRST301 es el token caducado o inválido; 401 es la misma idea desde PostgREST
 * o Storage. Fuera queda 42501 a propósito: ese dice que la sesión es buena pero
 * la fila no es tuya. Cerrar sesión por un 42501 echaría al admin de su propio
 * panel por un error de RLS.
 */
const CODIGOS_DE_SESION = new Set(['PGRST301', '401'])

/** ¿Este error quiere decir que hay que volver a entrar? */
export function esErrorDeSesion(error: unknown): boolean {
  return error instanceof AppError && error.code !== undefined && CODIGOS_DE_SESION.has(error.code)
}

/** Lo usa el QueryClient para decidir si merece la pena volver a intentarlo. */
export function esReintentable(error: unknown): boolean {
  if (error instanceof AppError && error.code) return !SIN_REINTENTO.has(error.code)
  return true
}

/**
 * Supabase Auth no usa códigos de Postgres, así que tiene su propia tabla.
 * A propósito no se distingue "correo que no existe" de "contraseña mal": eso
 * le diría a cualquiera qué correos tienen cuenta.
 */
const MENSAJES_AUTH: Record<string, string> = {
  invalid_credentials: 'Correo o contraseña incorrectos.',
  email_not_confirmed: 'Ese correo todavía no está confirmado.',
  over_request_rate_limit: 'Demasiados intentos. Espera un minuto y vuelve a probar.',
  user_banned: 'Esta cuenta está bloqueada.',
}

const MENSAJE_AUTH_POR_DEFECTO = 'No se pudo entrar. Revisa tu conexión e inténtalo de nuevo.'

export function mapAuthError(error: { code?: string; message?: string }): AppError {
  return new AppError(MENSAJES_AUTH[error.code ?? ''] ?? MENSAJE_AUTH_POR_DEFECTO, error.code)
}
