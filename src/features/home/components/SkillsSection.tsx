import { DrawOnView } from '../../../components/ui/DrawOnView'
import { SectionTitle } from '../../../components/ui/SectionTitle'
import { PROFILE } from '../../../data/profile'
import { useInView } from '../../../hooks/useInView'
import { SkillsBlock } from './SkillsBlock'

export function SkillsSection() {
  const { ref, isInView } = useInView<HTMLElement>()

  return (
    <section
      ref={ref}
      className={`flex flex-col gap-8 transition-[opacity,transform] duration-300 lg:flex-row lg:items-start lg:gap-10 ${
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="flex flex-col gap-4 lg:w-2/5">
        <SectionTitle>Habilidades</SectionTitle>
        <p className="font-daughter text-lg leading-relaxed">{PROFILE.skills.intro}</p>
      </div>

      <DrawOnView className="w-full lg:w-3/5">
        <SkillsBlock className="w-full" />
      </DrawOnView>
    </section>
  )
}
