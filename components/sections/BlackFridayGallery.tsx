import Image from 'next/image';

const campaignImages = [
  {
    src: '/black-1.png',
    alt: 'Tu tienda online más una ventaja: sesión de fotos bonificada.',
    mobileClassName: '',
  },
  {
    src: '/black-2.png',
    alt: 'Black Friday en Gaia Studio: no es un descuento, es una ventaja.',
    mobileClassName: 'hidden md:block',
  },
  {
    src: '/black-3.png',
    alt: 'Marketing digital con estrategia de contenido, campañas, briefs y plantillas.',
    mobileClassName: '',
  },
] as const;

export function BlackFridayGallery() {
  return (
    <section aria-label="Propuestas de Black Friday" className="bg-[var(--gaia-black)] pb-12 md:pb-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-1 px-1 md:grid-cols-3 md:gap-5 md:px-8">
        {campaignImages.map((image) => (
          <div key={image.src} className={image.mobileClassName}>
            <Image
              src={image.src}
              alt={image.alt}
              width={1080}
              height={1350}
              sizes="(max-width: 767px) 50vw, 360px"
              className="block h-auto w-full"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
