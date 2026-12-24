import { NavLink } from 'react-router-dom'
import { PROFILE } from '../../data/profile'
import { Highlight } from '../ui/Highlight'
import { ThemeToggle } from './ThemeToggle'
import { NAV_LINKS } from './nav-links'

export function Navbar() {
  return (
    <header>
      <div className="mx-auto flex max-w-320 items-center justify-between gap-4 px-5 py-3 md:pt-4 md:pb-8 lg:px-17.5">
        {/* La marca y no el nombre: el hero, justo debajo, ya dice «Randy
            Madrigal» en grande, y repetirlo aquí no añade nada. */}
        <NavLink to="/" className="focus-ring font-marker flex min-h-11 items-center text-xl">
          {PROFILE.brand}
        </NavLink>

        {/* En móvil la navegación está abajo, en BottomNav. */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className="font-daughter text-ink hover:text-red focus-ring flex min-h-11 items-center text-lg"
            >
              {({ isActive }) => (isActive ? <Highlight>{link.label}</Highlight> : link.label)}
            </NavLink>
          ))}
        </nav>

        <ThemeToggle />
      </div>
    </header>
  )
}
