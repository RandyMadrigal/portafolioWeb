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

/** Lo usa el QueryClient para decidir si merece la pena volver a intentarlo. */
export function esReintentable(error: unknown): boolean {
  if (error instanceof AppError && error.code) return !SIN_REINTENTO.has(error.code)
  return true
}
