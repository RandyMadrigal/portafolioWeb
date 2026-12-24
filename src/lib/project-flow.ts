/** Las cuatro etapas que dibuja el detalle, ya leídas y en orden. */
export interface Flujo {
  problem: string
  decision: string
  solution: string
  result: string
}

const VACIO: Flujo = { problem: '', decision: '', solution: '', result: '' }

/**
 * Lee la columna `flow`, que es jsonb y por tanto puede traer cualquier cosa.
 * El CHECK de Postgres exige las cuatro claves, pero una fila escrita por la
 * API antes de ese CHECK podría no tenerlas: se lee con cuidado en vez de
 * confiar en la forma.
 *
 * Vive en lib/ y no dentro de una feature porque lo usan el panel (para
 * rellenar el formulario) y el sitio público (para dibujar el diagrama).
 */
export function leerFlujo(json: unknown): Flujo {
  if (!json || typeof json !== 'object' || Array.isArray(json)) return VACIO

  const dato = json as Record<string, unknown>
  const leer = (clave: keyof Flujo) => (typeof dato[clave] === 'string' ? dato[clave] : '')

  return {
    problem: leer('problem'),
    decision: leer('decision'),
    solution: leer('solution'),
    result: leer('result'),
  }
}

/** Un flujo solo se dibuja si tiene sus cuatro etapas con contenido. */
export function tieneFlujo(flujo: Flujo): boolean {
  return Object.values(flujo).every((texto) => texto.trim() !== '')
}
