import Image from 'next/image';
import { TrackedWhatsAppLink } from '@/components/ui/TrackedWhatsAppLink';

export function BlackFridayBanner() {
  return (
    <section id="black-friday" aria-label="Promoción Black Friday 2026" className="scroll-mt-32 bg-[var(--gaia-black)] px-4 pb-7 pt-10 md:scroll-mt-40 md:px-8 md:pb-10 md:pt-14">
      <div className="mx-auto w-full max-w-[640px]">
        <Image
          src="/BLACK%20FRIDAY.svg?v=2"
          alt="Black Friday 2026 de Gaia Studio. No es un descuento, es una ventaja."
          width={2835}
          height={1417}
          sizes="(max-width: 767px) 100vw, 640px"
          className="block h-auto w-full"
        />
      </div>
      <div className="flex justify-center pt-3 md:pt-5">
        <TrackedWhatsAppLink
          source="home_black_friday_banner"
          message="Hola Gaia, quiero consultar por la promo de Black Friday: tienda online con sesión de fotos bonificada por 490."
          className="inline-flex min-h-12 items-center justify-center bg-[#FFEA63] px-7 py-3 font-sans text-sm font-semibold text-[var(--gaia-black)] transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFEA63]"
        >
          Hablemos por WhatsApp
        </TrackedWhatsAppLink>
      </div>
    </section>
  );
}
