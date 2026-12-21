import { PseudocodeBlock } from '../../../components/ui/PseudocodeBlock'
import { SectionTitle } from '../../../components/ui/SectionTitle'
import { PROFILE } from '../../../data/profile'
import { useInView } from '../../../hooks/useInView'

const PRACTICE = PROFILE.projectsPage.practice

const PRACTICE_CODE = [
  'para cada proyecto en práctica:',
  ...PRACTICE.items.map((item) => `  ${item.name} // ${item.comment}`),
  '  mostrar(demo, código)',
  'fin para',
].join('\n')

export function PracticeProjectsSection() {
  const { ref, isInView } = useInView<HTMLElement>()

  return (
    <section
      ref={ref}
      className={`flex flex-col gap-8 transition-all duration-300 lg:flex-row lg:items-start lg:gap-10 ${
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="flex flex-col gap-4 lg:w-2/5">
        <SectionTitle>{PRACTICE.title}</SectionTitle>
        <p className="font-daughter max-w-[60ch] text-[17px] leading-relaxed md:text-xl">
          {PRACTICE.intro}
        </p>
      </div>

      <PseudocodeBlock
        id="practice-pseudocode"
        filename={PRACTICE.pseudoFilename}
        code={PRACTICE_CODE}
        className="w-full lg:w-3/5"
      />
    </section>
  )
}
