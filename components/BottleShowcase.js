import Image from 'next/image';
import Reveal from './Reveal';

export default function BottleShowcase() {
  return (
    <section className="relative overflow-hidden bg-noir py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
        <Reveal className="lg:col-span-7">
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image src="/images/bottle-1.jpg" alt="Luxury perfume bottle" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-noir/60 to-transparent" />
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-5">
          <p className="mb-5 text-[0.7rem] uppercase tracking-luxe text-gold">Le Flacon</p>
          <h2 className="font-serif text-4xl leading-tight text-cream sm:text-5xl">
            Sebuah Aroma yang
            <span className="block italic text-gold-soft">Hanya Milik Anda.</span>
          </h2>
          <p className="mt-6 leading-relaxed text-cream/75">
            Tak ada dua kulit yang sama, tak ada dua kisah yang serupa. Mesin aroma
            kami menafsirkan suasana hati, momen, dan kenangan Anda menjadi sebuah
            formula — siap untuk diwujudkan dalam flacon Anda sendiri.
          </p>
          <a
            href="#finder"
            className="mt-9 inline-block border border-gold px-8 py-3.5 text-[0.7rem] uppercase tracking-[0.22em] text-gold-soft transition-all hover:bg-gold hover:text-ink"
          >
            Ciptakan Aroma Saya
          </a>
        </Reveal>
      </div>
    </section>
  );
}
