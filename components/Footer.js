import Image from 'next/image';
import Reveal from './Reveal';

export default function Footer() {
  return (
    <>
      {/* CTA band */}
      <section id="about" className="relative overflow-hidden py-32">
        <Image src="/images/cta.jpg" alt="" fill className="object-cover" />
        <div className="absolute inset-0 bg-ink/75" />
        <div className="grain absolute inset-0" />
        <Reveal className="relative mx-auto max-w-2xl px-6 text-center">
          <p className="mb-5 text-[0.7rem] uppercase tracking-luxe text-gold">Maison Scentsasia</p>
          <h2 className="font-serif text-4xl leading-tight text-cream sm:text-5xl">
            Aroma Anda <span className="italic text-gold-soft">Menanti.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md leading-relaxed text-cream/75">
            Sebuah eksperimen olfaktori bertenaga AI — di mana setiap formula
            ditulis ulang untuk Anda, dan hanya Anda.
          </p>
          <a
            href="#finder"
            className="mt-9 inline-block bg-gold px-9 py-4 text-[0.72rem] uppercase tracking-[0.22em] text-ink transition-colors hover:bg-gold-soft"
          >
            Temukan Aroma Saya
          </a>
        </Reveal>
      </section>

      <footer className="border-t border-gold/15 bg-ink py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="font-serif text-lg tracking-[0.3em] text-cream">
              SCENT<span className="text-gold">SASIA</span>
            </p>
            <p className="mt-2 text-xs text-muted">
              © 2026 · Parfum personal bertenaga AI untuk Muslim modern.
            </p>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-muted">
            Resep bersifat ilustratif. Gunakan bahan fragrance-grade dan ikuti
            panduan keamanan IFRA saat meracik parfum sungguhan.
          </p>
        </div>
      </footer>
    </>
  );
}
