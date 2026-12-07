import { useEffect, useState } from 'react';

/** Pixel "stud" progress bar fixed at the top, filling as the user scrolls. */
export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(window.scrollY / total, 1) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filled = Math.round(progress * 40);

  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-1.5 items-stretch gap-0.5 bg-ink-950/80 px-1 py-0.5" aria-hidden="true">
      {Array.from({ length: 40 }).map((_, i) => (
        <span
          key={i}
          className={`flex-1 transition-colors duration-150 ${
            i < filled
              ? ['bg-brick-red', 'bg-brick-orange', 'bg-brick-yellow', 'bg-brick-green', 'bg-brick-blue', 'bg-brick-cyan'][
                  Math.floor((i / 40) * 6)
                ]
              : 'bg-ink-700'
          }`}
        />
      ))}
    </div>
  );
}
