import { NavLink } from 'react-router-dom'
import { NavIcon, type NavIconShape } from './NavIcon'
import { NAV_LINKS } from './nav-links'

const ICONS: Record<string, NavIconShape> = {
  '/': 'oval',
  '/proyectos': 'box',
  '/sobre-mi': 'face',
}

const ITEM =
  'font-daughter text-ink focus-ring flex min-h-14 flex-col items-center justify-center gap-0.5 pt-1 text-base leading-none'

/**
 * Raya de la página actual. Ocupa su sitio siempre, también cuando no está
 * marcada, para que las etiquetas no se muevan al cambiar de página.
 */
function Underline({ isActive }: { isActive: boolean }) {
  return (
    <span
      className={`h-1 w-12 rounded-full ${isActive ? 'bg-hl' : 'bg-transparent'}`}
      aria-hidden="true"
    />
  )
}

/**
 * Navegación fija abajo, solo en móvil. Desde `md` la sustituye la cabecera.
 *
 * Sustituye al menú de hamburguesa: tres destinos siempre a la vista y al
 * alcance del pulgar, en vez de dos toques y un panel que tapa la página.
 *
 * El `env(safe-area-inset-bottom)` deja sitio a la raya de inicio del iPhone;
 * solo tiene valor si `index.html` lleva `viewport-fit=cover`.
 */
export function BottomNav() {
  return (
    <nav
      aria-label="Principal, móvil"
      className="border-ink bg-card fixed inset-x-0 bottom-0 z-30 border-t-3 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-3">
        {NAV_LINKS.map((link) => (
          <li key={link.to}>
            <NavLink to={link.to} end={link.to === '/'} className={ITEM}>
              {({ isActive }) => (
                <>
                  <NavIcon shape={ICONS[link.to] ?? 'box'} />
                  {link.label}
                  <Underline isActive={isActive} />
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
