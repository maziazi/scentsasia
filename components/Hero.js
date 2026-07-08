'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/model.jpg"
        alt="Editorial fashion portrait"
        fill
        priority
        className="object-cover object-center"
      />
      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      <div className="grain absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 lg:px-10">
        <div className="max-w-2xl pt-24">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 text-[0.7rem] uppercase tracking-luxe text-gold"
          >
            L'Expérience Olfactive · Édition 2026
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35 }}
            className="font-serif text-6xl leading-[0.92] text-cream sm:text-7xl lg:text-8xl"
          >
            Scent
            <span className="block italic text-gold-soft">—sation</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="mt-8 max-w-md text-base leading-relaxed text-cream/80"
          >
            Setiap jiwa menyimpan aromanya sendiri. Jawab beberapa pertanyaan, dan
            biarkan kecerdasan kami meracik parfum yang ditakdirkan untuk Anda —
            lengkap dengan resepnya.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <a
              href="#finder"
              className="group relative overflow-hidden bg-gold px-9 py-4 text-[0.72rem] uppercase tracking-[0.22em] text-ink transition-colors"
            >
              <span className="relative z-10">Mulai Penemuan Aroma</span>
              <span className="absolute inset-0 origin-left scale-x-0 bg-gold-soft transition-transform duration-500 group-hover:scale-x-100" />
            </a>
            <a
              href="#editorial"
              className="text-[0.72rem] uppercase tracking-[0.22em] text-cream/70 underline-offset-8 transition-colors hover:text-gold hover:underline"
            >
              Jelajahi Maison
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[0.6rem] uppercase tracking-[0.3em] text-cream/50"
      >
        <span className="block text-center">Scroll</span>
        <span className="mx-auto mt-2 block h-10 w-px animate-pulse bg-gold/60" />
      </motion.div>
    </section>
  );
}
