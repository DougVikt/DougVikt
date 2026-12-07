import { useEffect, useState } from 'react';
import { useInView } from '@/hooks/useInView';

type Line = { text: string; color: string  };

const codeLines: Line[] = [
  { text: 'engenheiro = {', color: 'text-brick-blue' },
  { text: '  nome: "Alex Brick",', color: 'text-slate-200' },
  { text: '  cargo: "Full-Stack",', color: 'text-slate-200' },
  { text: '  stack: ["Python", "Django", "Node"],', color: 'text-slate-200' },
  { text: '  // codigo limpo ou nada', color: 'text-slate-500' },
  { text: '  cafeina: 0.98,', color: 'text-slate-200' },
  { text: '  sono: 20.0', color: 'text-slate-200' },
  { text: '}', color: 'text-brick-blue' },
  { text: 'def', color: 'text-brick-red', },
  { text: 'projeto():', color: 'text-brick-yellow' },
];

const CODE_TOTAL = codeLines.reduce((sum, line) => sum + line.text.length + 1, 0);

/** Terminal window styled as a brick, typing out code when scrolled into view. */
export function CodeTerminal() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (!inView) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setChars(CODE_TOTAL);
      return;
    }

    const interval = setInterval(() => {
      setChars((c) => {
        if (c >= CODE_TOTAL) {
          clearInterval(interval);
          return c;
        }
        return c + 1;
      });
    }, 34);
    return () => clearInterval(interval);
  }, [inView]);

  let remaining = chars;

  return (
    <div className="flex flex-col">
      <div className="flex justify-center gap-2 -mt-3 mb-3" aria-hidden="true">
        <span className="h-2.5 w-5 rounded-t-sm border border-black/60 border-b-0 bg-brick-blue" />
        <span className="h-2.5 w-5 rounded-t-sm border border-black/60 border-b-0 bg-brick-blue" />
      </div>
      <div ref={ref} className="border-2 border-black bg-ink-900 shadow-brick-lg">
        <div className="flex items-center gap-2 border-b-2 border-black bg-ink-800 px-4 py-2.5">
          <span className="h-3 w-3 bg-brick-red" aria-hidden="true" />
          <span className="h-3 w-3 bg-brick-yellow" aria-hidden="true" />
          <span className="h-3 w-3 bg-brick-green" aria-hidden="true" />
          <span className="ml-3 font-screen text-[11px] tracking-widest text-slate-500">
            engenheiro.ts
          </span>
        </div>
        <div className="min-h-64 p-5 font-screen text-[13px] leading-loose sm:text-sm">
          {codeLines.map((line, i) => {
            const visible = Math.max(0, Math.min(line.text.length, remaining));
            remaining -= line.text.length + 1;
            const done = visible >= line.text.length;
            return (
              <p key={i} className={`${line.color} whitespace-pre`}>
                {line.text.slice(0, visible)}
                {!done && visible > 0 && (
                  <span className="animate-blink text-brick-green">_</span>
                )}
                {done && line.text.length === 0 && ' '}
              </p>
            );
          })}
          {chars >= CODE_TOTAL && (
            <p className="text-brick-green">
              $ <span className="animate-blink">▊</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
