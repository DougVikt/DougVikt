import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { CodeTerminal } from '@/components/CodeTerminal';
import { profile, marqueeItems, achievements } from '@/data/portfolio';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 inline-block border-2 border-black bg-ink-700 px-3 py-1.5 font-screen text-xs tracking-widest text-brick-green shadow-brick-sm">
              <span className="mr-2 inline-block h-2 w-2 animate-blink bg-brick-green align-middle" />
              OPEN TO WORK · GMT-3
            </p>

            <h1 className="font-pixel text-2xl leading-relaxed text-white sm:text-4xl sm:leading-relaxed">
              <span
                className="inline-block animate-drop-in text-brick-blue text-glow"
                style={{ animationDelay: '0ms' }}
              >
                ALEX
              </span>{' '}
              <span
                className="inline-block animate-drop-in text-brick-yellow"
                style={{ animationDelay: '150ms' }}
              >
                BRICK
              </span>
            </h1>

            <p
              className="mt-6 font-screen text-base tracking-widest text-slate-400 sm:text-lg"
              style={{ animation: 'drop-in 0.6s 300ms both' }}
            >
              {profile.role}
            </p>

            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-300 sm:text-lg">
              {profile.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 font-body text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brick-red" />
                {profile.location}
              </span>
              <a
                href={`https://github.com`}
                className="flex items-center gap-2 transition-colors hover:text-brick-blue"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={`https://linkedin.com`}
                className="flex items-center gap-2 transition-colors hover:text-brick-cyan"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 transition-colors hover:text-brick-green"
              >
                <Mail className="h-4 w-4" />
                {profile.email}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {achievements.map((a) => (
                <span
                  key={a.label}
                  className="border-2 border-black bg-ink-800 px-3 py-1.5 font-screen text-[11px] tracking-widest text-slate-300 shadow-brick-sm"
                >
                  <span className="mr-2 inline-block h-2 w-2 bg-brick-green align-middle" />
                  {a.label}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projetos"
                className="border-2 border-black bg-brick-blue px-6 py-3 font-screen font-bold tracking-wider text-white shadow-brick transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brick-lg active:translate-x-0.5 active:translate-y-0.5 active:shadow-brick-sm"
              >
                VER PROJETOS
              </a>
              <a
                href="#contato"
                className="border-2 border-black bg-ink-700 px-6 py-3 font-screen font-bold tracking-wider text-brick-yellow shadow-brick transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brick-lg active:translate-x-0.5 active:translate-y-0.5 active:shadow-brick-sm"
              >
                CONTATO
              </a>
            </div>
          </div>

          <div className="hidden select-none lg:block">
            <div className="animate-float-slow">
              <CodeTerminal />
            </div>
          </div>
        </div>
      </div>

      <div
        className="mt-20 overflow-hidden border-y-2 border-black bg-ink-900 py-3"
        aria-hidden="true"
      >
        <div className="flex w-max animate-marquee">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-8 pr-8 font-pixel text-xs text-slate-500"
            >
              {item}
              <span className="h-2 w-2 bg-brick-blue" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
