/**
 * Cuántos proyectos de «Otros proyectos» se ven y de cuántos en cuántos
 * crecen. Son dos números y no una fórmula porque el criterio es de lectura,
 * no de rejilla: cinco entran de un vistazo y de dos en dos no obliga a
 * desplazarse de golpe.
 */
export const LIMITE_INICIAL = 5
export const LOTE = 2

/**
 * Cuántos se ven con `n` pulsaciones de «Ver más», sin pasarse del total.
 *
 * Sale aquí y no dentro del componente para poder comprobarlo con un test:
 * es la única regla de la sección que puede equivocarse en silencio, dejando
 * un proyecto fuera o el botón puesto cuando ya no quedan.
 */
export function visiblesTras(pulsaciones: number, total: number): number {
  return Math.min(LIMITE_INICIAL + LOTE * Math.max(pulsaciones, 0), total)
}

/** Los que faltan por mostrar. Cero significa que el botón sobra. */
export function restantes(visibles: number, total: number): number {
  return Math.max(total - visibles, 0)
}
