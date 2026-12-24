import { afterEach, describe, expect, it, vi } from 'vitest'
import { conteoRecordado, recordarConteo } from './conteo-proyectos'

/**
 * Un localStorage de mentira. Las pruebas corren en `node`, donde no existe;
 * instalar jsdom entero para tres cadenas no compensa.
 */
function fingirAlmacen(inicial: Record<string, string> = {}) {
  const datos = new Map(Object.entries(inicial))
  const almacen = {
    getItem: (k: string) => datos.get(k) ?? null,
    setItem: (k: string, v: string) => void datos.set(k, v),
    removeItem: (k: string) => void datos.delete(k),
    clear: () => datos.clear(),
    key: () => null,
    length: 0,
  }
  vi.stubGlobal('localStorage', almacen)
  return datos
}

afterEach(() => vi.unstubAllGlobals())

describe('conteoRecordado', () => {
  it('sin nada guardado, da el valor de primera visita', () => {
    fingirAlmacen()
    expect(conteoRecordado('destacados')).toBe(3)
    expect(conteoRecordado('otros')).toBe(5)
    expect(conteoRecordado('panel')).toBe(5)
  })

  it('devuelve lo que se recordó', () => {
    fingirAlmacen()
    recordarConteo('panel', 10)
    expect(conteoRecordado('panel')).toBe(10)
  })

  it('cada lista se recuerda por separado y no se pisan', () => {
    fingirAlmacen()
    recordarConteo('destacados', 4)
    recordarConteo('otros', 6)
    expect(conteoRecordado('destacados')).toBe(4)
    expect(conteoRecordado('otros')).toBe(6)
  })

  it('recuerda un cero, porque «no hay proyectos» es una respuesta válida', () => {
    fingirAlmacen()
    recordarConteo('otros', 0)
    expect(conteoRecordado('otros')).toBe(0)
  })

  /*
   * El tope existe para que un valor manipulado no pinte miles de bloques y
   * cuelgue la pestaña. Se aplica al guardar y también al leer, por si el valor
   * entró por otra vía.
   */
  it('recorta una cantidad desmedida', () => {
    fingirAlmacen({ 'conteo-proyectos': JSON.stringify({ v: 1, panel: 999999 }) })
    expect(conteoRecordado('panel')).toBe(60)
  })

  it('ignora lo que no sea un entero positivo', () => {
    for (const malo of [-3, 2.5, NaN, Infinity]) {
      fingirAlmacen()
      recordarConteo('panel', malo)
      expect(conteoRecordado('panel')).toBe(5)
    }
  })

  it('ignora valores corruptos sin reventar', () => {
    for (const basura of ['no es json', '[]', 'null', '{"v":1,"panel":"diez"}', '{"panel":9}']) {
      fingirAlmacen({ 'conteo-proyectos': basura })
      expect(conteoRecordado('panel')).toBe(5)
    }
  })

  it('descarta lo guardado con otra versión del formato', () => {
    fingirAlmacen({ 'conteo-proyectos': JSON.stringify({ v: 99, panel: 10 }) })
    expect(conteoRecordado('panel')).toBe(5)
  })

  /*
   * Modo privado, cuota llena o el usuario con el almacenamiento bloqueado:
   * la web tiene que seguir funcionando, solo que sin memoria.
   */
  it('sobrevive a un localStorage que lanza', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('bloqueado')
      },
      setItem: () => {
        throw new Error('bloqueado')
      },
    })
    expect(() => recordarConteo('panel', 10)).not.toThrow()
    expect(conteoRecordado('panel')).toBe(5)
  })

  it('sobrevive a que no exista localStorage', () => {
    vi.stubGlobal('localStorage', undefined)
    expect(() => recordarConteo('panel', 10)).not.toThrow()
    expect(conteoRecordado('panel')).toBe(5)
  })
})
