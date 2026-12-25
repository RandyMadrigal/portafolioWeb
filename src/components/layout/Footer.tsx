import { NavLink } from 'react-router-dom'
import { PROFILE } from '../../data/profile'
import { NAV_LINKS } from './nav-links'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="mt-10">
      <div className="mx-auto flex max-w-320 flex-col items-center gap-3 px-5 py-6 text-center lg:px-17.5">
        <p className="font-daughter text-soft text-sm">
          © {CURRENT_YEAR} {PROFILE.name} · {PROFILE.brand}
        </p>
        {/* En móvil estos enlaces ya están siempre a la vista, en BottomNav. */}
        <nav className="hidden gap-4 md:flex" aria-label="Pie de página">
          {/* La misma lista que la cabecera y la barra de abajo: tres copias a
              mano eran tres sitios donde olvidarse de una página nueva. */}
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className="font-daughter decoration-red focus-ring flex min-h-11 min-w-11 items-center justify-center underline underline-offset-4"
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </footer>
  )
}
