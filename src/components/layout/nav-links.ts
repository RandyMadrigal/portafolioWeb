export interface NavLinkItem {
  to: string
  label: string
}

/**
 * Las páginas del sitio. Las usan la cabecera (desde `md`), la barra de abajo
 * (en móvil) y el pie, para que no haya tres listas que se puedan
 * desincronizar. El pie las repetía a mano hasta el 25 dic 2026.
 */
export const NAV_LINKS: NavLinkItem[] = [
  { to: '/', label: 'Inicio' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/sobre-mi', label: 'Sobre mí' },
]
