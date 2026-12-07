import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import { Brick, SectionTitle } from '@/components/Brick';
import { Reveal } from '@/components/Reveal';
import { profile } from '@/data/portfolio';

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export function Contact() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const successRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  function validate() {
    const next: FieldErrors = {};

    if (!name.trim()) next.name = 'Informe seu nome.';
    if (!email.trim()) {
      next.email = 'Informe seu e-mail.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Informe um e-mail válido.';
    }
    if (!message.trim()) next.message = 'Escreva uma mensagem.';

    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    // TODO: conectar a um endpoint real (API/Formspree) antes do lançamento.
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else messageRef.current?.focus();
      return;
    }

    setSent(true);
  }

  function clearError(field: keyof FieldErrors) {
    setErrors((current) => {
      if (!current[field]) return current;
      return { ...current, [field]: undefined };
    });
  }

  const inputClass =
    'w-full border-2 border-black bg-ink-900 px-4 py-3 font-body text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brick-blue aria-invalid:border-brick-red';

  return (
    <section id="contato" className="scroll-mt-24 bg-ink-900/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle color="red">{'// VAMOS CONSTRUIR JUNTOS'}</SectionTitle>
        <p className="mt-4 max-w-lg text-slate-400">
          Tem um projeto ou vaga onde eu possa somar? Abre uma issue comigo —
          respondo em até 24 horas.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="h-full">
          <Brick color="red" className="p-8">
            <p className="font-screen text-sm font-bold tracking-widest text-brick-red">
              CANAL DIRETO · SLA 24H
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-6 flex items-center gap-3 text-slate-200 transition-colors hover:text-white"
            >
              <Mail className="h-5 w-5 text-brick-red" />
              {profile.email}
            </a>
            <div className="mt-8 space-y-2 font-body text-sm leading-relaxed text-slate-400">
              <p>Prefere algo mais rápido?</p>
              <p>
                Chame no LinkedIn — o perfil está linkado lá em cima, no topo da
                página.
              </p>
            </div>
            <div className="mt-8 flex gap-1" aria-hidden="true">
              <span className="h-3 w-3 bg-brick-red" />
              <span className="h-3 w-3 bg-brick-orange" />
              <span className="h-3 w-3 bg-brick-yellow" />
              <span className="h-3 w-3 bg-brick-green" />
              <span className="h-3 w-3 bg-brick-blue" />
              <span className="h-3 w-3 bg-brick-cyan" />
            </div>
          </Brick>
          </Reveal>

          <Reveal delay={150} className="h-full">
          <Brick color="blue" className="p-8">
            {sent ? (
              <div
                ref={successRef}
                role="status"
                aria-live="polite"
                aria-atomic="true"
                tabIndex={-1}
                className="flex h-full min-h-72 flex-col items-center justify-center text-center focus:outline-none"
              >
                <CheckCircle2 className="h-14 w-14 text-brick-green" aria-hidden="true" />
                <h3 className="mt-6 font-pixel text-sm text-white">DEPLOY CONCLUÍDO!</h3>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
                  Mensagem de {name.split(' ')[0] || 'visitante'} entregue com
                  sucesso. Retorno em breve no seu e-mail.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                    setErrors({});
                    requestAnimationFrame(() => nameRef.current?.focus());
                  }}
                  className="mt-8 border-2 border-black bg-ink-700 px-5 py-2.5 font-screen text-xs tracking-wider text-brick-yellow shadow-brick-sm transition-all hover:-translate-y-0.5 hover:shadow-brick"
                >
                  ENVIAR OUTRA
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      Nome
                    </label>
                    <input
                      ref={nameRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        clearError('name');
                      }}
                      placeholder="NOME_DO_AUTOR"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={inputClass}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-2 font-body text-xs text-brick-red"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      E-mail
                    </label>
                    <input
                      ref={emailRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearError('email');
                      }}
                      placeholder="EMAIL@DOMINIO.COM"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={inputClass}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-2 font-body text-xs text-brick-red"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    Mensagem
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    autoComplete="off"
                    required
                    rows={6}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      clearError('message');
                    }}
                    placeholder="// DESCREVA O PROJETO, A VAGA OU A IDEIA..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`${inputClass} resize-none`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-2 font-body text-xs text-brick-red"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="flex items-center gap-3 border-2 border-black bg-brick-green px-6 py-3 font-screen text-sm font-bold tracking-wider text-ink-950 shadow-brick transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brick-lg active:translate-x-0.5 active:translate-y-0.5 active:shadow-brick-sm"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  ENVIAR · git push
                </button>
              </form>
            )}
          </Brick>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
