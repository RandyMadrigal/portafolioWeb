interface SkeletonProps {
  /**
   * Alto y ancho del bloque. Deben salir de las clases del contenido real que
   * sustituye, no estimarse a ojo: si no coinciden, la página salta al llegar
   * los datos y el esqueleto deja de tener sentido.
   */
  className?: string
}

/**
 * Bloque gris que ocupa el sitio de un dato mientras carga.
 *
 * `motion-safe:` y no `animate-pulse` a secas: con `prefers-reduced-motion`
 * los bloques se quedan quietos, como pide la regla de movimiento.
 * `aria-hidden` porque un lector de pantalla no debe leer cajas vacías; el
 * aviso lo da un `<output>` por región de carga.
 */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div aria-hidden="true" className={`bg-grid motion-safe:animate-pulse ${className ?? ''}`} />
  )
}
