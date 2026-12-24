/**
 * La dirección del sitio, sin barra final.
 *
 * Está aquí porque la necesitan dos sitios que no se hablan: el componente
 * `Seo`, que arma la dirección canónica de cada página, y el generador del
 * sitemap, que corre al construir. El tercero es `index.html`, que no puede
 * importar nada: si algún día cambia el dominio, hay que tocar ese archivo
 * también (los metatags de Open Graph llevan la dirección escrita).
 */
export const SITE_URL = 'https://rmadrigal.dev'

/** Las rutas públicas fijas, las que no dependen de la base de datos. */
export const RUTAS_PUBLICAS = ['/', '/proyectos', '/sobre-mi'] as const
