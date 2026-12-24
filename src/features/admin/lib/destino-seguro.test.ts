import { describe, expect, it } from 'vitest'
import { DESTINO_POR_DEFECTO, destinoSeguro } from './destino-seguro'

const ORIGEN = 'https://portafolio.test'
const destino = (next: string | null) => destinoSeguro(next, ORIGEN)

describe('destinoSeguro', () => {
  it('deja pasar una ruta del propio sitio', () => {
    expect(destino('/admin/proyectos/123')).toBe('/admin/proyectos/123')
  })

  it('conserva la query y el ancla', () => {
    expect(destino('/admin?orden=fecha#lista')).toBe('/admin?orden=fecha#lista')
  })

  it('usa el destino por defecto si no hay next', () => {
    expect(destino(null)).toBe(DESTINO_POR_DEFECTO)
    expect(destino('')).toBe(DESTINO_POR_DEFECTO)
  })

  it('rechaza una URL absoluta a otro dominio', () => {
    expect(destino('https://evil.com/robar')).toBe(DESTINO_POR_DEFECTO)
  })

  /*
   * Los tres que se colaban con `startsWith('/')`. Los dos primeros empiezan
   * por barra; el tercero se convierte en el primero porque el navegador borra
   * el tabulador al resolver la URL.
   */
  it('rechaza una URL sin protocolo (//otro-dominio)', () => {
    expect(destino('//evil.com')).toBe(DESTINO_POR_DEFECTO)
    expect(destino('//evil.com/login-falso')).toBe(DESTINO_POR_DEFECTO)
  })

  it('rechaza la barra invertida (/\\otro-dominio)', () => {
    expect(destino('/\\evil.com')).toBe(DESTINO_POR_DEFECTO)
  })

  it('rechaza un salto disfrazado con tabulador o salto de línea', () => {
    expect(destino('/\t/evil.com')).toBe(DESTINO_POR_DEFECTO)
    expect(destino('/\n/evil.com')).toBe(DESTINO_POR_DEFECTO)
  })

  it('rechaza otro esquema', () => {
    expect(destino('javascript:alert(1)')).toBe(DESTINO_POR_DEFECTO)
    expect(destino('data:text/html,<h1>falso</h1>')).toBe(DESTINO_POR_DEFECTO)
  })

  it('no se deja engañar por un dominio que empieza igual', () => {
    expect(destino('https://portafolio.test.evil.com/x')).toBe(DESTINO_POR_DEFECTO)
  })
})
