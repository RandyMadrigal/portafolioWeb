import { RoughBox } from '../../../components/ui/RoughBox'
import { TechBadge } from '../../../components/ui/TechBadge'
import { PROFILE } from '../../../data/profile'

const SKILLS = PROFILE.skills
/** Sangría de un nivel, la misma que usa PseudocodeBlock. */
const SANGRIA = 'pl-5'

/**
 * El stack escrito como pseudocódigo, con cada tecnología en su etiqueta.
 *
 * No usa `PseudocodeBlock` porque aquí las tecnologías no son texto sino
 * etiquetas dibujadas, y ese componente pinta líneas de texto plano. Comparte
 * con él el marco, el nombre de archivo y la sangría; si cambias el aspecto de
 * uno, mira el otro.
 */
export function SkillsBlock({ className }: { className?: string }) {
  return (
    <RoughBox
      id="skills-pseudocode"
      className={className}
      contentClassName="flex h-full flex-col p-4 text-left"
    >
      {/* Marker rojo a 14px no llega a 4.5:1 de contraste: se deja en ink. */}
      <p className="font-marker text-ink text-sm">{SKILLS.pseudoFilename}</p>

      <div className="font-daughter flex flex-col gap-2 text-[17px] leading-relaxed">
        <p>habilidades = {'{'}</p>

        {Object.entries(SKILLS.layers).map(([capa, tecnologias]) => (
          <div key={capa} className={`flex flex-wrap items-center gap-2 ${SANGRIA}`}>
            <span className="text-soft">{capa}:</span>
            {tecnologias.map((tecnologia) => (
              <TechBadge key={tecnologia}>{tecnologia}</TechBadge>
            ))}
          </div>
        ))}

        <p className={`text-soft max-w-[60ch] ${SANGRIA}`}>enfoque: {SKILLS.enfoque}</p>

        <p>{'}'}</p>
      </div>
    </RoughBox>
  )
}
