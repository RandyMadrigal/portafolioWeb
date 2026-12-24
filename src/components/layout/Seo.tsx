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
 *
 * No usa ninguna librería: desde React 19 estas etiquetas se pueden escribir en
 * cualquier componente y React las sube sola al `<head>`. Por eso aquí no hay
 * react-helmet.
 *
 * **Esto solo lo aprovechan Google y la pestaña del navegador.** Quien
 * previsualiza un enlace (WhatsApp, LinkedIn, Slack) no ejecuta JavaScript y
 * nunca llega a ver esto: para esos, lo que vale son los metatags escritos a
 * mano en `index.html`.
 */
export function Seo({ titulo, descripcion, ruta, noIndex = false }: SeoProps) {
  /*
   * El título se cambia a mano, y no con un `<title>` en el JSX de abajo.
   *
   * React sí sabe subirlo al `<head>`, pero **no reemplaza el que ya está en
   * index.html**: deja los dos. Medido el 24 dic 2026 en /proyectos: el head
   * acababa con dos `<title>`, y salía bien solo porque React pone el suyo
   * delante y el navegador usa el primero. Eso es un detalle que nadie promete,
   * y un documento con dos títulos no es HTML válido.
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
