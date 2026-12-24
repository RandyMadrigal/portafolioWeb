/**
 * Primer elemento enfocable de la página: salta la cabecera entera y lleva al
 * contenido. Invisible hasta que recibe el foco, así que con ratón no se ve.
 *
 * Hace falta porque la navegación va antes del contenido en las dos plantillas:
 * sin esto, quien usa teclado recorre la marca, los enlaces y el interruptor de
 * tema en **cada** página antes de llegar a lo que vino a leer.
 *
 * El destino debe tener `id="contenido"` y `tabIndex={-1}`, o el foco se queda
 * donde estaba y el siguiente Tab vuelve a la cabecera.
 */
export function SkipLink() {
  return (
    <a
      href="#contenido"
      className="bg-hl text-ink border-ink font-daughter focus-ring sr-only border-2 px-4 py-3 text-lg focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
    >
      Saltar al contenido
    </a>
  )
}
