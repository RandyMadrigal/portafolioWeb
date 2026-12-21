import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Highlight } from '../ui/Highlight'
import { HamburgerIcon } from './HamburgerIcon'
import { MobileMenu, type NavLinkItem } from './MobileMenu'
import { ThemeToggle } from './ThemeToggle'

const NAV_LINKS: NavLinkItem[] = [
  { to: '/', label: 'Inicio' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/sobre-mi', label: 'Sobre mí' },
]

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header>
      <div className="mx-auto flex max-w-285 items-center justify-between gap-4 px-5 py-4 lg:px-17.5">
        <NavLink
          to="/"
          className="focus-ring font-marker text-xl"
          onClick={() => setIsMenuOpen(false)}
        >
          Randy Madrigal
        </NavLink>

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

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="focus-ring flex h-11 w-11 items-center justify-center md:hidden"
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <HamburgerIcon />
          </button>
        </div>
      </div>

      <div className="px-5 pb-4 lg:px-17.5">
        <MobileMenu isOpen={isMenuOpen} links={NAV_LINKS} onNavigate={() => setIsMenuOpen(false)} />
      </div>
    </header>
  )
}
