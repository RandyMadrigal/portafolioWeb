import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
  /** Lo que se pinta en lugar de `children` cuando algo revienta. */
  fallback: ReactNode
}

interface ErrorBoundaryState {
  hayError: boolean
}

/**
 * Atrapa los errores de render para que el visitante nunca vea una pantalla en
 * blanco. Sin esto, cualquier excepción dentro de un componente desmonta el
 * árbol entero y deja el `<div id="root">` vacío: sin mensaje, sin salida y sin
 * pista de qué pasó.
 *
 * Es una clase porque **React no ofrece otra forma**: `getDerivedStateFromError`
 * y `componentDidCatch` no tienen equivalente en hooks, ni siquiera en React 19.
 * No es código heredado; no lo "modernices" a función.
 *
 * **Lo que NO atrapa**, y conviene saberlo antes de confiarse: errores dentro de
 * un manejador de eventos (un `onClick`), código asíncrono (`setTimeout`, una
 * promesa suelta) y lo que falle al renderizar en el servidor. Aquí no hay
 * servidor, y los fallos de red de las consultas los maneja TanStack Query con
 * sus propios estados de error, así que lo que queda para esto son los errores
 * de render: justamente los que dejan la pantalla vacía.
 *
 * Tampoco se resetea solo: una vez en estado de error, ahí se queda hasta que se
 * desmonte. Por eso el botón de `ErrorFallback` recarga en vez de navegar.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hayError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hayError: true }
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    /*
     * En desarrollo, el error completo con el árbol de componentes: es la única
     * copia que queda, porque el fallback no enseña nada técnico a propósito.
     *
     * En producción no se registra nada. Es el hueco que taparía Sentry el día
     * que se monte (ver «Manejo de errores por capas» en CLAUDE.md): hoy, si a
     * alguien le revienta la página, nadie se entera.
     */
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary atrapó un error de render:', error, info.componentStack)
    }
  }

  override render() {
    return this.state.hayError ? this.props.fallback : this.props.children
  }
}
