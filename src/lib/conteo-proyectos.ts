/**
 * Cuántas casillas pinta cada esqueleto, recordando lo que había la última vez.
 *
 * Antes era una constante por sección, medida a mano contra los proyectos de
 * ese día. Envejecía en silencio: marcar un cuarto proyecto como destacado
 * dejaba el esqueleto en tres y la página daba un salto al llegar los datos,
 * sin que nada lo avisara. El número vive ahora en el navegador y se corrige
 * solo en cuanto los datos llegan una vez.
 *
 * Se guarda en localStorage y no solo en la caché de TanStack Query porque la
 * caché se vacía al recargar, que es justo cuando se ve el esqueleto.
 */
export type ListaDeProyectos = 'destacados' | 'otros' | 'panel'

const CLAVE = 'conteo-proyectos'
const VERSION = 1

/**
 * Lo que se pinta la primerísima vez, cuando el navegador no recuerda nada.
 *
 * No son medidas, son suposiciones: en la primera visita de un navegador nuevo
 * no existe ninguna información sobre cuántos proyectos hay. Se corrigen solas
 * en cuanto los datos llegan una vez, así que no hay que mantenerlas al día.
 */
const PRIMERA_VISITA: Record<ListaDeProyectos, number> = {
  destacados: 3,
  otros: 5,
  panel: 5,
}

/**
 * Tope de cordura. Un valor manipulado o corrupto en localStorage no debe
 * poder pintar diez mil bloques y colgar la pestaña.
 */
const MAXIMO = 60

type Guardado = { v: number } & Partial<Record<ListaDeProyectos, number>>

function leer(): Guardado | null {
  try {
    const crudo = localStorage.getItem(CLAVE)
    if (!crudo) return null
    const dato: unknown = JSON.parse(crudo)
    if (typeof dato !== 'object' || dato === null) return null
    const guardado = dato as Guardado
    // Si el formato cambia, se empieza de cero en vez de leer basura.
    return guardado.v === VERSION ? guardado : null
  } catch {
    // Modo privado, cuota llena o JSON roto: se sigue con los valores de
    // primera visita, que es exactamente lo que había antes de todo esto.
    return null
  }
}

function esValido(cantidad: unknown): cantidad is number {
  return typeof cantidad === 'number' && Number.isInteger(cantidad) && cantidad >= 0
}

/** Cuántas casillas pintar mientras no se sabe el número real. */
export function conteoRecordado(lista: ListaDeProyectos): number {
  const guardado = leer()
  const cantidad = guardado?.[lista]
  if (!esValido(cantidad)) return PRIMERA_VISITA[lista]
  return Math.min(cantidad, MAXIMO)
}

/** Apunta el número real para la próxima vez. */
export function recordarConteo(lista: ListaDeProyectos, cantidad: number): void {
  if (!esValido(cantidad)) return

  try {
    localStorage.setItem(
      CLAVE,
      JSON.stringify({ ...leer(), v: VERSION, [lista]: Math.min(cantidad, MAXIMO) }),
    )
  } catch {
    // No poder recordarlo no rompe nada: la próxima vez se pinta el valor de
    // primera visita. No merece molestar a nadie con un error.
  }
}
