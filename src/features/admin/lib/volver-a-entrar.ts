import { AppError, esErrorDeSesion } from '../../../lib/errors'

/** Postgres: la fila existe pero quien pregunta no puede tocarla. */
const PERMISO_DENEGADO = '42501'

/**
 * ¿Este error, **dentro del panel**, obliga a volver a iniciar sesión?
 *
 * Además de la sesión caducada, cuenta "no tienes permiso". En general ese
 * error quiere decir "tu sesión vale pero esa fila no es tuya", y cerrar sesión
 * por eso sería desproporcionado. Aquí no: todas las políticas de `projects` y
 * del bucket permiten TODO al admin, y no hay más usuarios porque el registro
 * público está desactivado. Así que un 42501 en /admin solo puede significar
 * que quien pide no es el admin: sin sesión, o con otra.
 *
 * Pasa de verdad. Si la sesión desaparece sin que Supabase lo anuncie, el panel
 * sigue pintado, lee como visitante (los proyectos visibles son públicos) y
 * solo falla al guardar. Sin esto, la persona se queda en una pantalla que no
 * debería estar viendo.
 *
 * Solo vale para el panel. En la web pública un 42501 no tiene a dónde llevar,
 * y por eso la regla no vive en `lib/errors.ts` con las demás.
 */
export function hayQueVolverAEntrar(error: unknown): boolean {
  if (esErrorDeSesion(error)) return true
  return error instanceof AppError && error.code === PERMISO_DENEGADO
}
