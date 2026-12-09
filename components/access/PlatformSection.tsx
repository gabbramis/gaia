'use client';

import { useState } from 'react';
import { Check, ChevronDown, Eye, EyeOff, type LucideIcon } from 'lucide-react';

export type Platform = { id: string; title: string; icon: LucideIcon };
export type PlatformEntry = { username: string; password: string };
export const emptyEntry = (): PlatformEntry => ({ username: '', password: '' });
export const isComplete = (entry: PlatformEntry) => Boolean(entry.username.trim() && entry.password.trim());

type Props = {
  platform: Platform;
  entry: PlatformEntry;
  onChange: (entry: PlatformEntry) => void;
};

const fieldClass = 'h-11 w-full border border-[var(--gaia-pink)]/25 bg-transparent px-3 text-sm text-[var(--gaia-beige)] placeholder:text-[var(--gaia-beige)]/35 outline-none transition-colors focus:border-[var(--gaia-pink)]';

export function PlatformSection({ platform, entry, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const Icon = platform.icon;
  const complete = isComplete(entry);
  const panelId = `access-panel-${platform.id}`;

  return (
    <section className="border-b border-[var(--gaia-pink)]/20">
      <h2>
        <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)} className="flex min-h-14 w-full items-center gap-3 py-2 text-left transition-colors hover:text-[var(--gaia-pink)]">
          <Icon size={18} strokeWidth={1.5} className="shrink-0 text-[var(--gaia-pink)]" aria-hidden="true" />
          <span className="flex-1 font-serif text-lg sm:text-xl">{platform.title}</span>
          {complete && <span className="inline-flex items-center gap-1 text-[11px] text-[var(--gaia-pink)]"><Check size={14} /> <span className="hidden sm:inline">Completado</span></span>}
          <ChevronDown size={17} className={`shrink-0 text-[var(--gaia-pink)] transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </h2>
      {open && (
        <div id={panelId} className="grid gap-3 pb-4 sm:grid-cols-2">
          <label className="block text-xs text-[var(--gaia-beige)]/70">Usuario o correo
            <input type="text" autoComplete="off" spellCheck={false} value={entry.username} onChange={(event) => onChange({ ...entry, username: event.target.value })} placeholder="Usuario o correo" className={`mt-1.5 ${fieldClass}`} />
          </label>
          <label className="block text-xs text-[var(--gaia-beige)]/70">Contraseña
            <span className="relative mt-1.5 block">
              <input type={showPassword ? 'text' : 'password'} autoComplete="new-password" spellCheck={false} value={entry.password} onChange={(event) => onChange({ ...entry, password: event.target.value })} placeholder="Contraseña" className={`${fieldClass} pr-11`} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? `Ocultar contraseña de ${platform.title}` : `Mostrar contraseña de ${platform.title}`} className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-[var(--gaia-pink)] focus-visible:outline-2 focus-visible:outline-[var(--gaia-pink)]">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
            </span>
          </label>
        </div>
      )}
    </section>
  );
}
