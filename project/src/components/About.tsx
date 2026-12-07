import { useEffect, useState } from 'react';
import { Brick, SectionTitle } from '@/components/Brick';
import { Reveal } from '@/components/Reveal';
import { useInView } from '@/hooks/useInView';
import { profile } from '@/data/portfolio';

function CountUp({ target, suffix = '', started }: { target: number; suffix?: string; started: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }
    const duration = 900;
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, target]);

  return (
    <span>
      {value}
      {suffix}
    </span>
  );
}

export function About() {
  const { ref: statsRef, inView: statsInView } = useInView<HTMLDivElement>(0.3);

  const stats = [
    { value: 6, suffix: '+', label: 'ANOS DE XP', color: 'bg-brick-blue' },
    { value: 12, suffix: 'K', label: 'COMMITS', color: 'bg-brick-green' },
    { value: 99, suffix: '.9%', label: 'UPTIME', color: 'bg-brick-cyan' },
    { value: 32, suffix: '', label: 'DEPLOYS/ANO', color: 'bg-brick-yellow' },
  ];

  return (
    <section id="sobre" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle color="yellow">{'// SOBRE MIM'}</SectionTitle>
        <p className="mt-3 font-screen text-xs tracking-widest text-slate-500">
          README.md — engenheiro full-stack · 6 anos de experiência
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">
          <Reveal className="h-full">
          <Brick color="yellow" className="p-8 sm:p-10">
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              {profile.about}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Arquitetura limpa', 'Testes automatizados', 'Code review', 'Docs vivas', 'DX first'].map((p) => (
                <span
                  key={p}
                  className="border border-brick-green/40 px-2.5 py-1 font-body text-xs font-medium text-brick-green"
                >
                  ✓ {p}
                </span>
              ))}
            </div>
          </Brick>
          </Reveal>

          <div ref={statsRef} className="grid grid-cols-2 gap-6">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="h-full"
                style={{
                  opacity: statsInView ? 1 : 0,
                  transform: statsInView ? 'translateY(0)' : 'translateY(-28px)',
                  transition: `opacity 0.5s ease ${i * 130}ms, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 130}ms`,
                }}
              >
              <Brick color="slate" className="h-full p-5 text-center">
                <div
                  className={`mx-auto mb-3 h-3 w-10 ${stat.color}`}
                  aria-hidden="true"
                />
                <p className="font-pixel text-lg text-white sm:text-xl">
                  <CountUp target={stat.value} suffix={stat.suffix} started={statsInView} />
                </p>
                <p className="mt-3 font-screen text-[11px] tracking-widest text-slate-400">
                  {stat.label}
                </p>
              </Brick>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
