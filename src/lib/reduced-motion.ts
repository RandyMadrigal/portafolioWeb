/**
 * Si la persona pidió "reducir movimiento" en su sistema, nada se anima.
 *
 * Se lee cuando hace falta, no se escucha el cambio: quien activa el ajuste a
 * mitad de una visita recarga, y escucharlo obligaría a deshacer animaciones
 * ya empezadas por un caso que casi no ocurre.
 *
 * No la llames dentro de un bucle de animación: `matchMedia` no es gratis y el
 * valor no cambia durante el bucle. Léela una vez y guarda el resultado.
 */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
