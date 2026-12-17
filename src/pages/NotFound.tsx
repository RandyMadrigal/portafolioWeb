import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section>
      <h1 className="font-marker text-4xl">404</h1>
      <p className="font-daughter mt-4">Esta página no existe.</p>
      <Link to="/" className="font-daughter text-red mt-4 inline-block underline">
        Volver al inicio
      </Link>
    </section>
  )
}

export default NotFound
