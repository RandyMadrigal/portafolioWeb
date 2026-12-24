import { Outlet } from 'react-router-dom'
import { useScrollOnNavigate } from '../../hooks/useScrollOnNavigate'
import { BackToTopButton } from './BackToTopButton'
import { BottomNav } from './BottomNav'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { SkipLink } from './SkipLink'

/** Marco del sitio público: navegación, contenido y pie. */
export function PublicLayout() {
  useScrollOnNavigate()

  return (
    // El relleno de abajo es el alto de BottomNav, para que no tape el pie.
    <div className="text-ink flex min-h-screen flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <SkipLink />
      <Navbar />
      {/* tabIndex -1: destino de SkipLink. Sin esto el foco no se mueve. */}
      <main
        id="contenido"
        tabIndex={-1}
        className="focus-ring mx-auto w-full max-w-320 flex-1 px-4 pt-1 pb-6 md:pt-6 lg:px-17.5"
      >
        <Outlet />
      </main>
      <Footer />
      <BackToTopButton />
      <BottomNav />
    </div>
  )
}
