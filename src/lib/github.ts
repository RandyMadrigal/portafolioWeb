const USUARIO = 'RandyMadrigal'
const PERFIL = `https://github.com/${USUARIO}`

/** Nombre de repo de GitHub: letras, números, punto, guion y guion bajo. */
const NOMBRE_DE_REPO = /^[A-Za-z0-9._-]+$/

/**
 * La URL entera de un repo **tuyo**. Lleva el usuario escrito porque un literal
 * de expresión regular no admite interpolación: si algún día cambia `USUARIO`,
 * hay que cambiarlo aquí también.
 */
const URL_DE_REPO = /^https?:\/\/github\.com\/RandyMadrigal\/([A-Za-z0-9._-]+)$/i

/**
 * URL del repositorio a partir de la columna `repo`.
 *
 * Acepta las dos formas porque las dos están guardadas: siete proyectos tienen
 * solo el nombre y tres la URL entera (medido el 24 dic 2026). Dar por sentada
 * una de las dos produce enlaces como
 * github.com/RandyMadrigal/https://github.com/RandyMadrigal/repo
 *
 * Lo que **no** acepta es una dirección de otro sitio. Antes devolvía tal cual
 * cualquier cosa que empezara por `http`, así que un `repo` equivocado mandaba
 * el botón «Ver código» a donde fuera. Ahora, lo que no reconoce cae en tu
 * perfil: un destino honesto, y tuyo.
 *
 * Es la segunda línea de defensa. La primera son el esquema Zod y el CHECK de
 * Postgres, que ya no dejan guardar otra cosa.
 */
export function repoUrl(repo: string): string {
  const limpio = repo.trim().replace(/\/+$/, '')

  if (NOMBRE_DE_REPO.test(limpio)) return `${PERFIL}/${limpio}`

  const nombre = URL_DE_REPO.exec(limpio)?.[1]
  return nombre ? `${PERFIL}/${nombre}` : PERFIL
}
