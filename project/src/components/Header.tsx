import { useEffect, useRef, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { profile } from '@/data/portfolio';

const links = [
  { href: '#sobre', label: 'SOBRE' },
  { href: '#projetos', label: 'PROJETOS' },
  { href: '#habilidades', label: 'HABILIDADES' },
  { href: '#contato', label: 'CONTATO' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ink-950/95 border-b-2 border-black' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-7 items-end gap-0.5" aria-hidden="true">
            <span className="h-3 w-2.5 bg-brick-red" />
            <span className="h-5 w-2.5 bg-brick-yellow" />
            <span className="h-4 w-2.5 bg-brick-blue" />
          </span>
          <span className="font-screen text-lg font-bold tracking-wider text-white">
            {profile.name.split(' ')[0]}.<span className="text-brick-blue">BRICKS</span>
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="border-2 border-transparent px-4 py-2 font-screen text-sm tracking-wider text-slate-300 transition-colors hover:border-black hover:bg-ink-700 hover:text-brick-yellow"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            className="ml-2 flex items-center gap-2 border-2 border-black bg-brick-green px-4 py-2 font-screen text-sm font-bold tracking-wider text-ink-950 shadow-brick-sm transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brick"
          >
            <Download className="h-4 w-4" />
            CV
          </a>
        </nav>

        <button
          ref={menuButtonRef}
          onClick={() => setOpen((current) => !current)}
          className="border-2 border-black bg-ink-700 p-2 shadow-brick-sm lg:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X className="h-5 w-5 text-white" /> : <Menu className="h-5 w-5 text-white" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Navegação mobile"
          className="border-t-2 border-black bg-ink-900 px-4 py-4 lg:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block px-2 py-3 font-screen text-sm tracking-wider text-slate-200 hover:bg-ink-700 hover:text-brick-yellow"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center gap-2 border-2 border-black bg-brick-green px-2 py-3 font-screen text-sm font-bold tracking-wider text-ink-950 shadow-brick-sm"
          >
            <Download className="h-4 w-4" />
            CV
          </a>
        </nav>
      )}
    </header>
  );
}
