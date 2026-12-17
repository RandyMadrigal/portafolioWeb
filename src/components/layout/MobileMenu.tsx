import { NavLink } from 'react-router-dom'
import { RoughBox } from '../ui/RoughBox'

export interface NavLinkItem {
  to: string
  label: string
}

interface MobileMenuProps {
  isOpen: boolean
  links: NavLinkItem[]
  onNavigate: () => void
}

export function MobileMenu({ isOpen, links, onNavigate }: MobileMenuProps) {
  if (!isOpen) return null

  return (
    <RoughBox
      id="mobile-menu-panel"
      className="w-full md:hidden"
      contentClassName="flex flex-col items-stretch gap-1 p-2"
    >
      <nav aria-label="Principal, móvil">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              `font-daughter flex min-h-11 items-center px-3 text-lg ${isActive ? 'text-red' : 'text-ink'}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </RoughBox>
  )
}
