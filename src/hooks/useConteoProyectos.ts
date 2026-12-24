import { useEffect, useState } from 'react'
import { conteoRecordado, recordarConteo, type ListaDeProyectos } from '../lib/conteo-proyectos'

/**
 * Cuántas casillas debe pintar un esqueleto: el número real si ya se conoce, y
 * si no, el que había la última vez.
 *
 * `cantidadReal` debe ser `undefined` mientras carga, no `0`. Un cero se
 * recuerda como cero —que es correcto si de verdad no hay proyectos— y la
 * siguiente visita no pintaría ningún esqueleto.
 */
export function useConteoProyectos(
  lista: ListaDeProyectos,
  cantidadReal: number | undefined,
): number {
  // Se lee una sola vez, no en cada render: localStorage es síncrono y el
  // número que importa es el que había al abrir la página.
  const [recordado] = useState(() => conteoRecordado(lista))

  useEffect(() => {
    if (cantidadReal === undefined) return
    recordarConteo(lista, cantidadReal)
  }, [lista, cantidadReal])

  return cantidadReal ?? recordado
}
