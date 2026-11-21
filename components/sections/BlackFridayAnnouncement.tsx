'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { blackFridayEndsAt } from '@/lib/black-friday';

function formatCountdown(milliseconds: number) {
  const seconds = Math.floor(Math.max(0, milliseconds) / 1000);
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  return `${days}d ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(remainingSeconds).padStart(2, '0')}s`;
}

export function BlackFridayAnnouncement() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setRemaining(Math.max(0, blackFridayEndsAt - Date.now()));
    const frame = window.requestAnimationFrame(update);
    const interval = window.setInterval(update, 1000);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-[var(--gaia-announcement-height)] items-center justify-center bg-[var(--gaia-black)] px-2 text-[var(--gaia-beige)] shadow-[0_1px_0_rgba(240,255,117,0.16)] sm:px-3">
      <div className="flex w-full max-w-7xl items-center justify-center gap-1.5 font-sans text-[11px] font-medium sm:gap-3 sm:text-xs">
        <span className="shrink-0 rounded-full border border-[var(--gaia-campaign-yellow)]/40 px-1.5 py-1 font-semibold uppercase tracking-[0.06em] text-[var(--gaia-campaign-yellow)] sm:px-3 sm:tracking-[0.08em]">
          Black Friday
        </span>
        <span className="hidden whitespace-nowrap text-[var(--gaia-beige)]/90 md:inline">Tienda online + sesión de fotos bonificada</span>
        <span className="hidden text-[var(--gaia-beige)]/35 md:inline" aria-hidden="true">·</span>
        <span className="shrink-0 whitespace-nowrap tabular-nums text-[var(--gaia-beige)]/90" aria-label={remaining === null ? 'Cargando cuenta regresiva' : `La promoción termina en ${formatCountdown(remaining)}`}>
          <span className="hidden sm:inline">Termina en </span>
          <span aria-hidden="true">{remaining === null ? '--d --h --m --s' : formatCountdown(remaining)}</span>
        </span>
        <a href="#black-friday" className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-full bg-[var(--gaia-campaign-yellow)] px-2.5 font-semibold text-[var(--gaia-black)] transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gaia-beige)] sm:px-4">
          Ver promo <ArrowRight size={12} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
