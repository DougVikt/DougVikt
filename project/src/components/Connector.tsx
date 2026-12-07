import { useInView } from '@/hooks/useInView';

/** Terminal-style connector: a command "runs" and the next section builds in. */
export function Connector({ label }: { label?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.5);

  return (
    <div ref={ref} className="relative flex flex-col items-center py-6" aria-hidden="true">
      <div
        className={`flex items-center gap-2 border-2 border-black bg-ink-900 px-4 py-2 font-screen text-[11px] tracking-widest transition-all duration-500 ${
          inView ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
        }`}
      >
        <span className="text-brick-green">$</span>
        <span className="text-slate-300">{label}</span>
        <span className="text-brick-green">✓</span>
      </div>
      <span
        className={`w-1.5 border-x-2 border-black bg-ink-600 transition-all duration-500 ${
          inView ? 'h-8' : 'h-0'
        }`}
        style={{ transitionDelay: '300ms' }}
      />
      <span
        className={`-mt-0.5 transition-all duration-500 ${
          inView ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
        } h-3 w-10 border-2 border-black bg-brick-green`}
        style={{ transitionDelay: '600ms' }}
      />
    </div>
  );
}
