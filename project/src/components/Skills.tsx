import { Brick, SectionTitle } from '@/components/Brick';
import { Reveal } from '@/components/Reveal';
import { useInView } from '@/hooks/useInView';
import { skills } from '@/data/portfolio';

const barColors = {
  red: 'bg-brick-red',
  orange: 'bg-brick-orange',
  yellow: 'bg-brick-yellow',
  green: 'bg-brick-green',
  blue: 'bg-brick-blue',
  cyan: 'bg-brick-cyan',
} as const;

export function Skills() {
  const { ref: barsRef, inView: barsInView } = useInView<HTMLDivElement>(0.2);

  return (
    <section id="habilidades" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle color="cyan">{'// SKILL TREE'}</SectionTitle>
        <p className="mt-4 max-w-lg text-slate-400">
          Árvore de habilidades com níveis desbloqueados — cada branch
          representa horas de prática, projetos reais e produção em ambiente
          de verdade.
        </p>

        <div ref={barsRef} className="mt-12 grid gap-8 sm:grid-cols-2">
          {skills.map((skill, idx) => {
            const filled = barsInView ? Math.round(skill.level / 10) : 0;
            return (
              <Reveal key={skill.name} delay={idx * 80} className="h-full">
              <Brick color={skill.color} className="p-6">
                <div className="flex items-center justify-between">
                  <span className="font-pixelread text-lg font-semibold tracking-wide text-white sm:text-xl">
                    {skill.name}
                  </span>
                  <span className="font-pixelread text-sm font-semibold text-slate-300">
                    {skill.level}%
                  </span>
                </div>
                <div className="mt-4 flex gap-1" aria-hidden="true">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <span
                      key={i}
                      style={{ transitionDelay: `${i * 70}ms` }}
                      className={`h-4 flex-1 border border-black/60 transition-colors duration-300 ${
                        i < filled
                          ? barColors[skill.color]
                          : 'bg-ink-600'
                      }`}
                    />
                  ))}
                </div>
              </Brick>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
