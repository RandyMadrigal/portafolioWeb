import { useEffect } from 'react'
import { SITE_URL } from '../../lib/site'

type SeoProps = {
  /** Lo que se lee en la pestaña y en el resultado de Google. */
  titulo: string
  /** El párrafo gris bajo el título en Google. Entre 120 y 160 caracteres. */
  descripcion: string
  /** La ruta de esta página, empezando por `/`. Se vuelve dirección absoluta. */
  ruta: string
  /** Para páginas que no deben salir en buscadores (404, panel). */
  noIndex?: boolean
}

/**
 * El título y la descripción de una página.
 */
export function Seo({ titulo, descripcion, ruta, noIndex = false }: SeoProps) {
  /*
   * El título se cambia a mano, y no con un `<title>` en el JSX de abajo.
   *
   * Con `<meta>` y `<link>` no hace falta: se quitaron de index.html, así que
   * los de aquí son los únicos y pueden ir en el JSX.
   *
   * Efecto secundario conocido: una página sin `<Seo>` (las tres del panel)
   * se queda con el título de la página anterior. Es solo la pestaña, en una
   * ruta privada.
   */
  useEffect(() => {
    document.title = titulo
  }, [titulo])

  return (
    <>
      <meta name="description" content={descripcion} />
      <link rel="canonical" href={`${SITE_URL}${ruta}`} />
      {noIndex ? <meta name="robots" content="noindex" /> : null}
    </>
  )
}
