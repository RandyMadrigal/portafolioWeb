import { siGithub } from 'simple-icons'

/**
 * El logotipo de GitHub, de `simple-icons` (CC0), igual que [WhatsappIcon].
 *
 * **No usa el color de marca a propósito.** El de GitHub es `#181717`, casi
 * negro: sobre la pizarra del modo oscuro desaparece, y este archivo prohíbe
 * el negro puro. Hereda `currentColor`, así que sale en `ink` y se ve en los
 * dos modos. GitHub en monocromo es su presentación habitual, de modo que no
 * se pierde nada reconocible.
 */
export function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`h-7 w-7 ${className ?? ''}`}
      fill="currentColor"
    >
      <path d={siGithub.path} />
    </svg>
  )
}
