const USUARIO = 'https://github.com/RandyMadrigal'

/**
 * URL del repositorio a partir de la columna `repo`.
 *
 * Acepta las dos formas porque las dos circulan: CLAUDE.md dice que ahí va el
 * nombre del repo, pero el formulario del diseño enseña la URL entera. Dar por
 * sentada una de las dos produce enlaces como
 * github.com/RandyMadrigal/https://github.com/RandyMadrigal/repo
 */
export function repoUrl(repo: string): string {
  const limpio = repo.trim().replace(/\/+$/, '')
  if (/^https?:\/\//i.test(limpio)) return limpio
  return `${USUARIO}/${limpio}`
}
