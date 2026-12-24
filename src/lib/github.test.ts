import { describe, expect, it } from 'vitest'
import { repoUrl } from './github'

const PERFIL = 'https://github.com/RandyMadrigal'

describe('repoUrl', () => {
  it('arma la URL a partir del nombre del repo', () => {
    expect(repoUrl('life_goes_on')).toBe(`${PERFIL}/life_goes_on`)
    expect(repoUrl('Markdown-Previewer')).toBe(`${PERFIL}/Markdown-Previewer`)
    expect(repoUrl('random-quote-react')).toBe(`${PERFIL}/random-quote-react`)
  })

  /** Tres proyectos guardan la URL entera; no se puede romper ese caso. */
  it('acepta la URL entera y la deja igual', () => {
    expect(repoUrl('https://github.com/RandyMadrigal/jtvMultiserviceApp')).toBe(
      `${PERFIL}/jtvMultiserviceApp`,
    )
    expect(repoUrl('https://github.com/RandyMadrigal/LoveList')).toBe(`${PERFIL}/LoveList`)
  })

  it('limpia espacios y barras del final', () => {
    expect(repoUrl('  encrypt  ')).toBe(`${PERFIL}/encrypt`)
    expect(repoUrl('https://github.com/RandyMadrigal/game//')).toBe(`${PERFIL}/game`)
  })

  /*
   * El motivo de todo esto: antes, cualquier cosa que empezara por http se
   * devolvía tal cual y el botón «Ver código» llevaba ahí.
   */
  it('NUNCA lleva fuera de github.com/RandyMadrigal', () => {
    const intentos = [
      'https://evil.com/phishing',
      'http://github.com.evil.com/RandyMadrigal/x',
      'https://github.com/otro-usuario/repo',
      'https://github.com/RandyMadrigal/../otro-usuario/repo',
      'https://raw.githubusercontent.com/RandyMadrigal/x',
      'javascript:alert(1)',
      '//evil.com',
      '',
    ]
    for (const intento of intentos) {
      const url = repoUrl(intento)
      expect(url === PERFIL || url.startsWith(`${PERFIL}/`)).toBe(true)
    }
  })

  it('manda al perfil lo que no reconoce, en vez de inventar un enlace', () => {
    expect(repoUrl('https://evil.com/x')).toBe(PERFIL)
    expect(repoUrl('')).toBe(PERFIL)
  })
})
