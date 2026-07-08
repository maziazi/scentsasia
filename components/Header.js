'use client';

import { useEffect, useState } from 'react';

const links = [
  { href: '#editorial', label: 'The House' },
  { href: '#notes', label: 'The Notes' },
  { href: '#finder', label: 'Scent Finder' },
  { href: '#about', label: 'Maison' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink/85 backdrop-blur-md border-b border-gold/15 py-3'
          : 'bg-gradient-to-b from-black/60 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#top" className="font-serif text-lg tracking-[0.3em] text-cream">
          SCENT<span className="text-gold">SASIA</span>
        </a>
        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.7rem] uppercase tracking-[0.22em] text-cream/75 transition-colors hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#finder"
          className="hidden border border-gold/50 px-5 py-2 text-[0.65rem] uppercase tracking-[0.22em] text-gold-soft transition-all hover:bg-gold hover:text-ink md:inline-block"
        >
          Discover
        </a>
      </div>
    </header>
  );
}
