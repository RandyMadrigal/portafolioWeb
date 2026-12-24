import { describe, expect, it } from 'vitest'
import { AppError } from '../../../lib/errors'
import { hayQueVolverAEntrar } from './volver-a-entrar'

describe('hayQueVolverAEntrar', () => {
  it('sí con el token caducado', () => {
    expect(hayQueVolverAEntrar(new AppError('x', 'PGRST301'))).toBe(true)
  })

  it('sí con el 401 de Storage', () => {
    expect(hayQueVolverAEntrar(new AppError('x', '401'))).toBe(true)
  })

  /*
   * El caso que trajo este archivo: con la sesión perdida, el panel sigue
   * pintado y leyendo como visitante, y el primer aviso llega al guardar.
   */
  it('sí con "no tienes permiso", porque en el panel solo manda el admin', () => {
    expect(hayQueVolverAEntrar(new AppError('x', '42501'))).toBe(true)
  })

  it('no con errores de datos: esos se arreglan en el formulario', () => {
    for (const code of ['23505', '23514', '23502', 'PGRST116']) {
      expect(hayQueVolverAEntrar(new AppError('x', code))).toBe(false)
    }
  })

  it('no con un fallo de red, que no tiene código', () => {
    expect(hayQueVolverAEntrar(new AppError('sin conexión'))).toBe(false)
  })

  it('ignora lo que no sea un AppError', () => {
    expect(hayQueVolverAEntrar(new Error('42501'))).toBe(false)
    expect(hayQueVolverAEntrar('42501')).toBe(false)
    expect(hayQueVolverAEntrar(null)).toBe(false)
  })
})
