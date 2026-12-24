import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import { Button } from '../../components/ui/Button'
import { FormField } from '../../components/ui/FormField'
import { PseudocodeBlock } from '../../components/ui/PseudocodeBlock'
import { RedNote } from '../../components/ui/RedNote'
import { RoughArrow } from '../../components/ui/RoughArrow'
import { RoughBox } from '../../components/ui/RoughBox'
import { RoughCheckbox } from '../../components/ui/RoughCheckbox'
import { RoughInput } from '../../components/ui/RoughInput'
import { RoughOval } from '../../components/ui/RoughOval'
import { PROFILE } from '../../data/profile'
import { LoginFlow } from '../../features/admin/components/LoginFlow'
import { destinoSeguro } from '../../features/admin/lib/destino-seguro'
import { useSession } from '../../features/admin/hooks/useSession'
import { signIn } from '../../features/admin/services/authService'
import { AppError } from '../../lib/errors'
import { setRecordarSesion } from '../../lib/supabase'

const LOGIN = PROFILE.admin.login

const esquema = z.object({
  correo: z.email('Escribe un correo válido.'),
  clave: z.string().min(1, 'Escribe tu contraseña.'),
})

type Credenciales = z.infer<typeof esquema>

function Login() {
  const [parametros] = useSearchParams()
  const { session, cargando } = useSession()
  const [verClave, setVerClave] = useState(false)
  const [recordar, setRecordar] = useState(true)
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    resetField,
    formState: { errors, isSubmitting },
  } = useForm<Credenciales>({ resolver: zodResolver(esquema) })

  // Solo rutas de este sitio: ver por qué no basta con `startsWith('/')`.
  const destino = destinoSeguro(parametros.get('next'), window.location.origin)

  // El camino "sí" del diagrama: con sesión abierta no hay nada que preguntar.
  if (!cargando && session) return <Navigate to={destino} replace />

  const entrar = async ({ correo, clave }: Credenciales) => {
    setErrorGeneral(null)
    setRecordarSesion(recordar)

    try {
      await signIn(correo, clave)
      // La redirección la hace el <Navigate> de arriba al llegar la sesión.
    } catch (error) {
      setErrorGeneral(error instanceof AppError ? error.message : 'No se pudo entrar.')
      resetField('clave')
    }
  }

  return (
    <div className="flex flex-col gap-8 xl:flex-row xl:items-start xl:gap-6">
      <LoginFlow className="hidden xl:flex" />

      <section className="flex flex-col items-center gap-3 xl:flex-1">
        <RoughBox
          id="login-box"
          className="h-auto w-full xl:max-w-[31rem]"
          contentClassName="flex flex-col items-start gap-4 p-6 text-left sm:p-8"
        >
          <p className="font-daughter text-soft text-lg">{LOGIN.eyebrow}</p>
          <h1 className="font-marker text-3xl md:text-[40px]">{LOGIN.title}</h1>
          <p className="font-daughter text-soft max-w-[48ch] text-lg leading-relaxed">
            {LOGIN.lead}
          </p>

          <form onSubmit={handleSubmit(entrar)} className="flex w-full flex-col gap-4" noValidate>
            <FormField htmlFor="correo" label="Correo" error={errors.correo?.message}>
              <RoughInput
                id="correo"
                type="email"
                autoComplete="email"
                invalid={Boolean(errors.correo)}
                {...register('correo')}
              />
            </FormField>

            <FormField htmlFor="clave" label="Contraseña" error={errors.clave?.message}>
              <RoughInput
                id="clave"
                type={verClave ? 'text' : 'password'}
                autoComplete="current-password"
                invalid={Boolean(errors.clave)}
                action={
                  <button
                    type="button"
                    onClick={() => setVerClave((visible) => !visible)}
                    /* min-h-11: 44 px de área táctil. Cabe dentro de la caja del
                       campo, que mide 52, así que no cambia la altura del formulario. */
                    className="font-daughter text-soft hover:text-ink focus-ring min-h-11 shrink-0 px-2 text-base"
                  >
                    {verClave ? 'ocultar' : 'mostrar'}
                  </button>
                }
                {...register('clave')}
              />
            </FormField>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <RoughCheckbox
                id="recordar"
                label="Recordarme"
                checked={recordar}
                onChange={setRecordar}
              />
              <a
                href="https://supabase.com/dashboard/project/_/auth/users"
                target="_blank"
                rel="noreferrer"
                className="font-daughter decoration-red focus-ring flex min-h-11 items-center text-base underline underline-offset-4"
              >
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            {/* El error de credenciales no es de un campo: va sobre el botón. */}
            {errorGeneral && (
              <p role="alert" className="font-daughter text-red text-base">
                · {errorGeneral}
              </p>
            )}

            <Button id="login-submit" type="submit" disabled={isSubmitting} className="self-start">
              {isSubmitting ? 'Entrando…' : 'Entrar →'}
            </Button>
          </form>
        </RoughBox>

        <RoughArrow id="login-arrow-end" direction="down" className="h-10 w-10" />
        <RoughOval id="login-end" variant="end" className="h-16 w-44">
          {LOGIN.end}
        </RoughOval>
      </section>

      <aside className="flex flex-col items-start gap-2 xl:w-56">
        <PseudocodeBlock
          id="login-pseudocode"
          filename={LOGIN.pseudoFilename}
          code={LOGIN.pseudocode}
          className="w-full"
        />
        <RedNote>{LOGIN.note}</RedNote>
        <RoughArrow
          id="login-arrow-note"
          direction="curve-down-left"
          className="hidden h-20 w-40 xl:block"
        />
      </aside>
    </div>
  )
}

export default Login
