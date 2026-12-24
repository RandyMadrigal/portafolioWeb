export interface NavLinkItem {
  to: string
  label: string
}

/**
 * Las páginas del sitio. Las usan la cabecera (desde `md`) y la barra de abajo
 * (en móvil), para que no haya dos listas que se puedan desincronizar.
 *
 * No hay entrada de «Contacto»: no es una página, y la única vía de contacto
 * del sitio es el botón de WhatsApp.
 */
export const NAV_LINKS: NavLinkItem[] = [
  { to: '/', label: 'Inicio' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/sobre-mi', label: 'Sobre mí' },
]
