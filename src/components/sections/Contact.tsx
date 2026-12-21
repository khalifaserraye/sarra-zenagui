'use client';

import { useState } from 'react';
import { Check, Copy, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { person } from '@/content/profile';
import { FORM_ENDPOINT } from '@/lib/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { CvDownload } from '@/components/ui/CvDownload';
import { LinkedinIcon } from '@/components/ui/LinkedinIcon';
import { MedicineBox } from '@/components/ui/MedicineBox';
import { cn } from '@/lib/cn';

type Status = { type: 'idle' | 'sending' | 'success' | 'error' | 'mailto'; message?: string };

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>({ type: 'idle' });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('website')) return; // pot de miel anti-spam
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const organization = String(data.get('organization') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const subject = `Prise de contact${organization ? ` — ${organization}` : ''} (portfolio)`;

    if (FORM_ENDPOINT) {
      setStatus({ type: 'sending' });
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, organization, message, _subject: subject }),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus({ type: 'success', message: 'Merci, votre message a bien été envoyé. Je vous réponds dès que possible.' });
      } catch {
        setStatus({
          type: 'error',
          message: `L’envoi a échoué. Vous pouvez m’écrire directement à ${person.email}.`,
        });
      }
      return;
    }

    // Sans service d'envoi configuré : ouverture de la messagerie avec le message prérempli.
    const body = `${message}\n\n—\n${name}${organization ? `\n${organization}` : ''}\n${email}`;
    window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus({
      type: 'mailto',
      message: 'Votre messagerie s’ouvre avec le message prérempli. Il ne reste plus qu’à l’envoyer.',
    });
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-[32rem] w-[60rem] -translate-x-1/2 rounded-full bg-mint/20 blur-3xl" />
        {/* motif de petites croix, comme un carrelage d'officine */}
        <div
          className="absolute inset-0 opacity-[0.07] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='44'%3E%3Cpath d='M19 15h6v4h4v6h-4v4h-6v-4h-4v-6h4z' fill='%230d7a3e'/%3E%3C/svg%3E\")",
          }}
        />
      </div>
      <div className="container-x">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              id="contact-title"
              index="07"
              eyebrow="Contact"
              title={
                <>
                  Vous recherchez une <em className="text-teal-ink">pharmacienne adjointe ?</em>
                </>
              }
              intro="Pharmaciens titulaires, directeurs d’officine, cabinets de recrutement : je serai ravie d’échanger sur votre officine, votre équipe et vos besoins."
            />

            <Reveal delay={0.1}>
              <ul className="mt-10 space-y-3">
                <li>
                  <div className="flex items-center gap-4 rounded-2xl border border-ink/[0.07] bg-white/70 p-4 pr-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink text-mint">
                      <Mail className="size-5" aria-hidden="true" />
                    </span>
                    <a href={`mailto:${person.email}`} className="min-w-0 flex-1 break-all text-[0.95rem] font-bold text-ink hover:text-teal-ink sm:text-base">
                      {person.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copier l’adresse e-mail"
                      className="inline-flex size-10 shrink-0 items-center justify-center gap-1.5 rounded-full border border-ink/10 text-xs font-bold text-ink transition-colors hover:border-teal hover:text-teal-ink sm:size-auto sm:px-3 sm:py-2"
                    >
                      {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                      <span aria-hidden="true" className="hidden sm:inline">{copied ? 'Copié' : 'Copier'}</span>
                    </button>
                    <span role="status" className="sr-only">
                      {copied ? 'Adresse e-mail copiée' : ''}
                    </span>
                  </div>
                </li>
                <li>
                  <a
                    href={person.phoneHref}
                    className="flex items-center gap-4 rounded-2xl border border-ink/[0.07] bg-white/70 p-4 font-bold text-ink transition-colors hover:border-teal/40 hover:text-teal-ink"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sage-100 text-teal-ink">
                      <Phone className="size-5" aria-hidden="true" />
                    </span>
                    {person.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={person.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-2xl border border-ink/[0.07] bg-white/70 p-4 font-bold text-ink transition-colors hover:border-teal/40 hover:text-teal-ink"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sage-100 text-teal-ink">
                      <LinkedinIcon className="size-5" />
                    </span>
                    {person.linkedinLabel}
                    <span className="sr-only"> (ouvre un nouvel onglet)</span>
                  </a>
                </li>
                <li className="flex items-center gap-4 p-4 font-semibold text-muted">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sage-50 text-teal-ink">
                    <MapPin className="size-5" aria-hidden="true" />
                  </span>
                  {person.location} · Île-de-France
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="on-dark mt-10 overflow-hidden rounded-[1.75rem] bg-ink p-7 text-ivory">
                <MedicineBox className="-mx-2 -mt-3 mb-2" />
                <p className="display text-2xl">Mon CV, en un clic</p>
                <p className="mt-2 text-sm text-sage-200">
                  Version standard, optimisée pour les logiciels de recrutement (ATS), ou version design d’une page.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <CvDownload variant="light" />
                  <CvDownload version="premium" variant="onDark" />
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              className="relative rounded-[2rem] border border-ink/[0.07] bg-white/80 p-7 shadow-[0_40px_90px_-60px_rgba(15,46,39,0.55)] backdrop-blur sm:p-10"
              aria-describedby="form-help"
            >
              <h3 className="display text-3xl text-ink">Écrire un message</h3>
              <p id="form-help" className="mt-2 text-sm text-muted">
                {FORM_ENDPOINT
                  ? 'Les champs marqués d’un astérisque sont obligatoires.'
                  : 'Les champs marqués d’un astérisque sont obligatoires. À l’envoi, votre messagerie s’ouvre avec le message prérempli.'}
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <Field label="Nom" name="name" autoComplete="name" required />
                <Field label="E-mail" name="email" type="email" autoComplete="email" required />
                <div className="sm:col-span-2">
                  <Field label="Officine ou structure" name="organization" autoComplete="organization" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="f-message" className="text-sm font-bold text-ink">
                    Message <span aria-hidden="true" className="text-teal-ink">*</span>
                  </label>
                  <textarea
                    id="f-message"
                    name="message"
                    required
                    rows={5}
                    className="mt-2 w-full resize-y rounded-2xl border border-ink/15 bg-ivory/60 px-4 py-3 text-ink outline-none transition-[border-color,box-shadow] placeholder:text-muted/70 focus:border-teal focus:shadow-[0_0_0_4px_rgba(79,224,194,0.2)]"
                    placeholder="Poste, type d’officine, horaires, date de prise de poste…"
                  />
                </div>
                {/* pot de miel (invisible) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="f-website">Site web</label>
                  <input id="f-website" name="website" tabIndex={-1} autoComplete="off" />
                </div>
              </div>

              <button
                type="submit"
                disabled={status.type === 'sending'}
                className="group mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-4 font-bold text-ivory transition-all duration-300 hover:bg-forest disabled:opacity-60 sm:w-auto"
              >
                {status.type === 'sending' ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                )}
                {status.type === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}
              </button>

              <p
                role="status"
                aria-live="polite"
                className={cn(
                  'mt-5 min-h-[1.5rem] text-sm font-semibold',
                  status.type === 'error' ? 'text-red-700' : 'text-teal-ink',
                )}
              >
                {status.message}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required = false,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  const id = `f-${name}`;
  return (
    <div>
      <label htmlFor={id} className="text-sm font-bold text-ink">
        {label} {required && <span aria-hidden="true" className="text-teal-ink">*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="mt-2 w-full rounded-2xl border border-ink/15 bg-ivory/60 px-4 py-3 text-ink outline-none transition-[border-color,box-shadow] focus:border-teal focus:shadow-[0_0_0_4px_rgba(79,224,194,0.2)]"
      />
    </div>
  );
}
