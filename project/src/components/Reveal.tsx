import { useInView } from '@/hooks/useInView';

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

/** Fades + drops content in the first time it scrolls into view. */
export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.55s ease ${delay}ms, transform 0.55s cubic-bezier(0.34, 1.4, 0.64, 1) ${delay}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}
