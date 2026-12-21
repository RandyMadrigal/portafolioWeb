import { NavLink } from 'react-router-dom'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="mt-10">
      <div className="mx-auto flex max-w-285 flex-col items-center gap-3 px-5 py-6 text-center lg:px-17.5">
        <p className="font-daughter text-soft text-sm">© {CURRENT_YEAR} Randy Madrigal</p>
        <nav className="flex gap-4" aria-label="Pie de página">
          <NavLink
            to="/"
            end
            className="font-daughter decoration-red focus-ring flex min-h-11 items-center underline underline-offset-4"
          >
            Inicio
          </NavLink>
          <NavLink
            to="/sobre-mi"
            className="font-daughter decoration-red focus-ring flex min-h-11 items-center underline underline-offset-4"
          >
            Sobre mí
          </NavLink>
        </nav>
      </div>
    </footer>
  )
}
