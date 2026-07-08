import Image from 'next/image';
import Reveal from './Reveal';

export default function Editorial() {
  return (
    <section id="editorial" className="relative bg-noir py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
        {/* Image with frame */}
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-3 border border-gold/25" />
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/hero.jpg"
                alt="A bottle of perfume surrounded by roses"
                fill
                className="object-cover transition-transform duration-[1.2s] hover:scale-105"
              />
            </div>
            <span className="absolute -bottom-5 left-6 bg-gold px-4 py-2 font-serif text-sm italic text-ink">
              Édition Couture
            </span>
          </div>
        </Reveal>

        {/* Text */}
        <Reveal delay={0.15}>
          <div className="lg:pl-8">
            <p className="mb-6 text-[0.7rem] uppercase tracking-luxe text-gold">Savoir-Faire</p>
            <h2 className="font-serif text-4xl leading-tight text-cream sm:text-5xl">
              Seni Parfum,
              <span className="block italic text-gold-soft">Ditenun oleh Kecerdasan.</span>
            </h2>
            <p className="mt-7 leading-relaxed text-cream/75">
              Scentsasia memadukan tradisi peracikan aroma dunia dengan kecerdasan
              buatan modern, untuk Muslim modern yang mendambakan keindahan dalam
              setiap detail. Setiap rekomendasi bukan dari katalog,
              melainkan dikomposisikan secara unik dari imajinasi yang dipandu
              oleh keinginan Anda sendiri.
            </p>
            <p className="mt-4 leading-relaxed text-cream/60">
              Dari top note yang berkilau hingga base note yang membekas, kami
              menyusun piramida aroma — dan menyerahkan resepnya ke tangan Anda.
            </p>

            <div className="mt-10 flex gap-10">
              <div>
                <p className="font-serif text-4xl text-gold">12%+</p>
                <p className="mt-1 text-[0.68rem] uppercase tracking-[0.2em] text-muted">
                  Konsentrasi Parfum
                </p>
              </div>
              <div>
                <p className="font-serif text-4xl text-gold">∞</p>
                <p className="mt-1 text-[0.68rem] uppercase tracking-[0.2em] text-muted">
                  Komposisi Personal
                </p>
              </div>
              <div>
                <p className="font-serif text-4xl text-gold">3</p>
                <p className="mt-1 text-[0.68rem] uppercase tracking-[0.2em] text-muted">
                  Lapis Piramida
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
