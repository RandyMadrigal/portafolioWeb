/** A dónde se va tras entrar si el `?next=` falta o no es de este sitio. */
export const DESTINO_POR_DEFECTO = '/admin'

/**
 * Decide a dónde volver tras iniciar sesión, a partir del `?next=` de la URL.
 *
 * Tiene que ser una ruta de este mismo sitio. Comprobar que empieza por `/` no
 * basta: `//evil.com` y `/\evil.com` también empiezan por barra, y el navegador
 * los resuelve como otro dominio. Tampoco basta con prohibir esos dos, porque
 * el navegador borra tabuladores y saltos de línea de las URL, así que
 * `/<tab>/evil.com` se convierte en `//evil.com` después de la comprobación.
 *
 * Por eso no se mira el texto: se deja que el navegador lo resuelva con la
 * misma regla que usará luego, y se compara el origen. Lo que no salga del
 * sitio, pasa.
 *
 * Importa porque React Router, cuando `pushState` falla por ser otro origen,
 * cae en `location.assign` y navega igualmente (react-router 7.18.8,
 * chunk-RDDDY3DX.mjs:310-316). El salto sí ocurre.
 */
export function destinoSeguro(next: string | null, origen: string): string {
  if (!next) return DESTINO_POR_DEFECTO

  try {
    const url = new URL(next, origen)
    if (url.origin !== origen) return DESTINO_POR_DEFECTO
    return `${url.pathname}${url.search}${url.hash}`
  } catch {
    // Un `next` que ni siquiera es una URL válida: al panel.
    return DESTINO_POR_DEFECTO
  }
}
