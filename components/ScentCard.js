'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

function Pills({ items }) {
  return (
    <div className="flex flex-wrap gap-2">
      {(items || []).map((n, i) => (
        <span key={i} className="rounded-full border border-gold/25 px-3 py-1 text-xs text-cream/85">
          {n}
        </span>
      ))}
    </div>
  );
}

function SaveButton({ saved, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={saved ? 'Hapus dari koleksi' : 'Simpan ke koleksi'}
      className={`flex items-center gap-2 rounded-full border px-4 py-2 text-[0.62rem] uppercase tracking-[0.18em] transition-all ${
        saved
          ? 'border-gold bg-gold text-ink'
          : 'border-gold/40 text-gold-soft hover:border-gold hover:bg-gold/10'
      }`}
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
      {saved ? 'Tersimpan' : 'Simpan'}
    </button>
  );
}

function Detail({ scent }) {
  const p = scent.piramida_aroma || {};
  const r = scent.resep || {};
  return (
    <div className="mt-6 space-y-8 border-t border-gold/15 pt-6">
      {/* Pyramid */}
      <div>
        <p className="mb-4 text-[0.68rem] uppercase tracking-[0.26em] text-gold">Piramida Aroma</p>
        <div className="space-y-4">
          {[
            ['Top', p.top],
            ['Heart', p.heart],
            ['Base', p.base],
          ].map(([label, items]) => (
            <div key={label} className="flex flex-col gap-2 sm:flex-row sm:items-baseline">
              <span className="w-20 shrink-0 text-[0.66rem] uppercase tracking-[0.18em] text-gold/80">{label}</span>
              <Pills items={items} />
            </div>
          ))}
        </div>
      </div>

      {/* Recipe */}
      <div>
        <p className="mb-1 text-[0.68rem] uppercase tracking-[0.26em] text-gold">Resep DIY</p>
        <p className="mb-5 font-serif text-base italic text-gold-soft">{r.total_volume}</p>
        <div className="divide-y divide-gold/10">
          {(r.bahan || []).map((b, i) => (
            <div key={i} className="flex items-start justify-between gap-4 py-2.5">
              <div>
                <p className="text-sm text-cream/90">{b.bahan}</p>
                <p className="text-xs text-muted">{b.peran}</p>
              </div>
              <p className="shrink-0 text-sm font-medium text-gold">{b.takaran}</p>
            </div>
          ))}
        </div>
        <ol className="mt-6 space-y-3">
          {(r.langkah || []).map((s, i) => (
            <li key={i} className="flex gap-3 text-sm text-cream/80">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold text-[0.65rem] text-gold">
                {i + 1}
              </span>
              <span className="pt-0.5 leading-relaxed">{s}</span>
            </li>
          ))}
        </ol>
        {r.waktu_maturasi && (
          <p className="mt-6 border-l-2 border-gold bg-gold/[0.06] px-4 py-2.5 text-sm text-gold-soft">
            <span className="font-medium">Maturasi:</span> {r.waktu_maturasi}
          </p>
        )}
      </div>

      {/* Tips */}
      {scent.tips_pemakaian?.length > 0 && (
        <div>
          <p className="mb-3 text-[0.68rem] uppercase tracking-[0.26em] text-gold">Tips Pemakaian</p>
          <ul className="space-y-2">
            {scent.tips_pemakaian.map((t, i) => (
              <li key={i} className="flex gap-3 text-sm text-cream/80">
                <span className="text-gold">✦</span>
                <span className="leading-relaxed">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function ScentCard({ scent, featured = false, saved = false, onToggleSave, index }) {
  const [open, setOpen] = useState(featured);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: (index || 0) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex flex-col overflow-hidden border bg-gradient-to-b from-char to-ink p-7 ${
        featured ? 'border-gold/40 shadow-[0_0_60px_-30px_rgba(196,160,90,0.6)]' : 'border-gold/15'
      }`}
    >
      {featured && (
        <span className="absolute right-0 top-0 bg-gold px-4 py-1.5 text-[0.6rem] uppercase tracking-[0.2em] text-ink">
          Pilihan Utama
        </span>
      )}

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[0.64rem] uppercase tracking-[0.28em] text-gold">{scent.keluarga_aroma}</p>
          <h3 className={`mt-2 font-serif text-gold-soft ${featured ? 'text-4xl' : 'text-2xl'}`}>
            {scent.nama_parfum}
          </h3>
        </div>
        {scent.bebas_alkohol && (
          <span className="mt-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[0.6rem] uppercase tracking-[0.16em] text-emerald-300">
            Bebas Alkohol
          </span>
        )}
      </div>

      <p className="mt-3 font-serif text-base italic text-cream/80">“{scent.tagline}”</p>
      <p className="mt-3 text-sm leading-relaxed text-cream/70">{scent.deskripsi}</p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <SaveButton saved={saved} onClick={() => onToggleSave?.(scent)} />
        {!featured && (
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="text-[0.64rem] uppercase tracking-[0.18em] text-cream/60 underline-offset-4 transition-colors hover:text-gold hover:underline"
          >
            {open ? 'Sembunyikan detail' : 'Lihat resep & detail'}
          </button>
        )}
      </div>

      {open && <Detail scent={scent} />}
    </motion.article>
  );
}
