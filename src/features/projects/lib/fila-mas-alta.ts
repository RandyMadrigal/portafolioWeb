/**
 * En una rejilla, toda la fila mide lo que su tarjeta más alta. El esqueleto
 * tiene que reproducir esa, no la del medio, o la fila entera queda corta.
 *
 * La tarjeta que la fija es **la primera de cada fila** (así está documentado
 * en `ProjectCardSkeleton`). Antes esto se escribía a mano contra el número de
 * proyectos de ese día (`index !== 2` con tres destacados); en cuanto hubiera
 * un cuarto, marcaba las tarjetas equivocadas sin que nada lo avisara.
 *
 * @param columnas    Columnas de la rejilla en su ancho mayor.
 * @param primeraSola La primera tarjeta ocupa ella sola una fila (la destacada
 *                    de Inicio cuando el total es impar).
 */
export function fijaAlturaDeFila(index: number, columnas: number, primeraSola = false): boolean {
  if (columnas < 1) return true
  if (primeraSola) {
    if (index === 0) return true
    // Las demás empiezan a contar filas de cero, ya sin la destacada delante.
    return (index - 1) % columnas === 0
  }
  return index % columnas === 0
}
