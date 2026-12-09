'use client';

import { useLayoutEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import posthog from 'posthog-js';
import { ArrowRight, Check, Facebook, Instagram, Linkedin, Megaphone, Music2, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlatformSection, emptyEntry, isComplete, type Platform, type PlatformEntry } from './PlatformSection';

const request = {
  platforms: [
    { id: 'instagram', title: 'Instagram', icon: Instagram },
    { id: 'facebook', title: 'Facebook', icon: Facebook },
    { id: 'tiktok', title: 'TikTok', icon: Music2 },
    { id: 'linkedin', title: 'LinkedIn', icon: Linkedin },
    { id: 'google-ads', title: 'Google Ads', icon: Megaphone },
  ] satisfies Platform[],
};

function initialEntries(): Record<string, PlatformEntry> {
  return Object.fromEntries(request.platforms.map((platform) => [platform.id, emptyEntry()]));
}

export function AccessPortal() {
  const [clientName, setClientName] = useState('');
  const [entries, setEntries] = useState<Record<string, PlatformEntry>>(initialEntries);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  useLayoutEffect(() => {
    if (posthog.__loaded) {
      posthog.opt_out_capturing();
      posthog.stopSessionRecording();
    }
    return () => {
      if (posthog.__loaded) posthog.opt_in_capturing();
    };
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const incomplete = request.platforms.some((platform) => {
      const entry = entries[platform.id];
      return (entry.username.trim() || entry.password.trim()) && !isComplete(entry);
    });
    if (incomplete) {
      setError('Completá usuario y contraseña en cada plataforma que hayas empezado.');
      return;
    }
    const selected = request.platforms
      .filter((platform) => isComplete(entries[platform.id]))
      .map((platform) => ({ platform: platform.id, ...entries[platform.id] }));
    if (!clientName.trim() || selected.length === 0) {
      setError('Ingresá el nombre del cliente y completá al menos una plataforma.');
      return;
    }
    setSending(true);
    setError('');
    try {
      const response = await fetch('/api/access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientName: clientName.trim(), entries: selected }),
        cache: 'no-store',
      });
      if (!response.ok) throw new Error('send_failed');
      setEntries(initialEntries());
      setClientName('');
      setSubmitted(true);
    } catch {
      setError('No pudimos enviar los accesos. Revisá la conexión e intentá de nuevo.');
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--gaia-burgundy)] text-[var(--gaia-beige)]">
      <header className="border-b border-[var(--gaia-pink)]/20 px-5 py-3 sm:px-8">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          <Link href="/" aria-label="Gaia Studio, inicio" className="flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gaia-pink)]">
            <Image src="/logo-pink.png" alt="" width={40} height={40} className="h-9 w-auto" />
            <span className="font-serif text-lg">Gaia Studio</span>
          </Link>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--gaia-pink)]">Access Portal</span>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 pb-12 pt-8 sm:px-8 sm:pt-12">
        {submitted ? (
          <section className="border border-[var(--gaia-pink)]/30 px-6 py-12 text-center" aria-live="polite">
            <Check size={28} className="mx-auto text-[var(--gaia-pink)]" aria-hidden="true" />
            <h1 className="mt-4 font-serif text-3xl sm:text-4xl">Gracias por completar tus accesos.</h1>
            <p className="mt-3 text-sm text-[var(--gaia-beige)]/65">El equipo de Gaia recibió la información y la revisará pronto.</p>
            <Button type="button" onClick={() => setSubmitted(false)} className="mt-6 h-auto rounded-none border border-[var(--gaia-pink)] bg-transparent px-5 py-3 text-xs text-[var(--gaia-pink)] hover:bg-[var(--gaia-pink)] hover:text-[var(--gaia-burgundy)]">Volver</Button>
          </section>
        ) : (
          <>
            <div className="border-b border-[var(--gaia-pink)]/20 pb-6">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--gaia-pink)]">Gaia Access</p>
              <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">Compartí tus <em className="font-normal text-[var(--gaia-pink)]">accesos.</em></h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--gaia-beige)]/65">Un espacio privado para compartir los accesos necesarios para comenzar a trabajar con tu marca.</p>
            </div>

            <form onSubmit={handleSubmit} autoComplete="off" className="mt-5">
              <label className="mb-5 block text-xs text-[var(--gaia-beige)]/70">Nombre del cliente o marca
                <input type="text" name="clientName" value={clientName} onChange={(event) => { setClientName(event.target.value); setError(''); }} maxLength={120} required placeholder="Nombre del cliente o marca" className="mt-1.5 h-11 w-full border border-[var(--gaia-pink)]/25 bg-transparent px-3 text-sm text-[var(--gaia-beige)] placeholder:text-[var(--gaia-beige)]/35 outline-none focus:border-[var(--gaia-pink)]" />
              </label>
              <p className="text-xs text-[var(--gaia-beige)]/65">Completá solo las plataformas que correspondan.</p>
              <div className="mt-3 border-t border-[var(--gaia-pink)]/20">
                {request.platforms.map((platform) => <PlatformSection key={platform.id} platform={platform} entry={entries[platform.id]} onChange={(entry) => setEntries((current) => ({ ...current, [platform.id]: entry }))} />)}
              </div>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <p className="inline-flex max-w-xs items-center gap-2 text-xs leading-relaxed text-[var(--gaia-beige)]/70"><ShieldCheck size={17} className="shrink-0 text-[var(--gaia-pink)]" aria-hidden="true" />Tus accesos viajan protegidos hasta el equipo de Gaia.</p>
                <Button type="submit" disabled={sending} className="h-11 w-full rounded-none bg-[var(--gaia-pink)] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--gaia-burgundy)] hover:bg-[var(--gaia-beige)] sm:w-auto">{sending ? 'Enviando…' : 'Compartir accesos'} <ArrowRight size={15} /></Button>
              </div>
              {error && <p role="alert" className="mt-3 text-sm text-[var(--gaia-pink)]">{error}</p>}
            </form>
          </>
        )}
      </div>
    </main>
  );
}
