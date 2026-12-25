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
 * y `componentDidCatch` no tienen equivalente en hooks
 *
 * **Lo que NO atrapa**, y conviene saberlo antes de confiarse: errores dentro de
 * un manejador de eventos (un `onClick`), código asíncrono (`setTimeout`, una
 * promesa suelta) y lo que falle al renderizar en el servidor.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hayError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hayError: true }
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    /*
     * En desarrollo, el error completo con el árbol de componentes, porque el
     * fallback no enseña nada técnico a propósito.
     *
     * En producción este método no registra nada, pero **React sí**: desde la
     * 19 manda a `console.error` todo lo que atrapa un boundary, salvo que se
     * le pase `onCaughtError` a `createRoot`. Comprobado sobre el build de
     * producción (25 dic 2026): el error sale en la consola con el stack
     * minificado, sin pasar por aquí.
     *
     * Sí queda registro, pero muere en el navegador de quien tuvo el
     * fallo: no llega a ningún sitio que podamos mirar. Ese es el hueco que
     * taparía Sentry.
     */
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary atrapó un error de render:', error, info.componentStack)
    }
  }

  override render() {
    return this.state.hayError ? this.props.fallback : this.props.children
  }
}
