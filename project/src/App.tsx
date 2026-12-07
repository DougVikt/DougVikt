import { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { Connector } from '@/components/Connector';
import { ScrollProgress } from '@/components/ScrollProgress';

function App() {
  const [building, setBuilding] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setBuilding(false), 700);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!window.location.hash) return;

    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;

    const scrollToSection = () => {
      const target = document.getElementById(id);
      if (!target) return;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    };

    const frame = requestAnimationFrame(scrollToSection);
    const timeout = window.setTimeout(scrollToSection, 150);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:border-2 focus:border-black focus:bg-brick-yellow focus:px-4 focus:py-2 focus:font-screen focus:text-sm focus:text-ink-950"
      >
        PULAR PARA O CONTEÚDO
      </a>
      <ScrollProgress />
      <Header />
      <main id="conteudo" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Connector label="git log --about" />
        <About />
        <Connector label="ls ~/projetos" />
        <Projects />
        <Connector label="cat skills.json" />
        <Skills />
        <Connector label="./deploy --contato" />
        <Contact />
      </main>
      <Footer />
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[70] flex items-center justify-center bg-ink-950 transition-opacity duration-300 ${
          building ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex gap-1.5">
          {['bg-brick-red', 'bg-brick-yellow', 'bg-brick-blue'].map((c, i) => (
            <span
              key={c}
              style={{ animationDelay: `${i * 120}ms` }}
              className={`h-5 w-8 animate-drop-in border-2 border-black ${c}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
