import { PseudocodeBlock } from '../../../components/ui/PseudocodeBlock'
import { SectionTitle } from '../../../components/ui/SectionTitle'
import { PROFILE } from '../../../data/profile'
import { useInView } from '../../../hooks/useInView'

const SKILLS_CODE = [
  'habilidades = {',
  ...Object.entries(PROFILE.skills.layers).map(
    ([layer, tools]) => `  ${layer}: ${tools.join(', ')}`,
  ),
  '}',
].join('\n')

export function SkillsSection() {
  const { ref, isInView } = useInView<HTMLElement>()

  return (
    <section
      ref={ref}
      className={`flex flex-col gap-8 transition-all duration-300 lg:flex-row lg:items-start lg:gap-10 ${
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="flex flex-col gap-4 lg:w-2/5">
        <SectionTitle>Habilidades</SectionTitle>
        <p className="font-daughter text-lg leading-relaxed">{PROFILE.skills.intro}</p>
      </div>

      <PseudocodeBlock
        id="skills-pseudocode"
        filename={PROFILE.skills.pseudoFilename}
        code={SKILLS_CODE}
        className="w-full lg:w-3/5"
      />
    </section>
  )
}
