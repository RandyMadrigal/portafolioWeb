import { FlowCard } from '../../../components/ui/FlowCard'
import { RoughArrow } from '../../../components/ui/RoughArrow'
import { RoughDiamond } from '../../../components/ui/RoughDiamond'
import { RoughOval } from '../../../components/ui/RoughOval'
import { PROFILE } from '../../../data/profile'

const LOGIN = PROFILE.admin.login

/**
 * Columna izquierda del login: inicio → visitar(/admin) → ¿hay sesión?, con la
 * salida "sí" dibujada como camino no tomado. Solo en escritorio: por debajo
 * de xl no cabe ni en vertical y se muestra solo la tarjeta de entrada.
 */
export function LoginFlow({ className }: { className?: string }) {
  return (
    <div className={`flex flex-col items-start ${className ?? ''}`}>
      <RoughOval id="login-start" className="h-16 w-32">
        inicio
      </RoughOval>
      <RoughArrow id="login-arrow-1" direction="down" className="ml-10 h-10 w-10" />

      <FlowCard id="login-visitar" title={LOGIN.visitar.title} className="h-auto w-64">
        {LOGIN.visitar.detail}
      </FlowCard>
      <RoughArrow id="login-arrow-2" direction="down" className="ml-10 h-10 w-10" />

      <div className="flex items-center">
        <RoughDiamond id="login-decision" className="h-32 w-48">
          {LOGIN.question}
        </RoughDiamond>
        <span className="font-marker text-red text-[19px]">no</span>
        <RoughArrow id="login-arrow-no" direction="right" className="h-8 w-10" />
      </div>

      <div className="flex flex-col items-start pl-16">
        <div className="flex items-center gap-1">
          <RoughArrow
            id="login-arrow-yes"
            direction="down"
            variant="not-taken"
            className="h-12 w-8"
          />
          <span className="font-marker text-soft text-[19px]">sí</span>
        </div>
        <FlowCard
          id="login-not-taken"
          title={LOGIN.notTaken.title}
          variant="not-taken"
          className="h-auto w-48"
        >
          {LOGIN.notTaken.detail}
        </FlowCard>
      </div>
    </div>
  )
}
