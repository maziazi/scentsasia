'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScentCard from './ScentCard';

const STORAGE_KEY = 'scentsasia:saved';

const QUESTIONS = [
  { name: 'gender', label: 'Untuk siapa aroma ini?', options: ['Feminin', 'Maskulin', 'Unisex'] },
  {
    name: 'occasion',
    label: 'Untuk momen apa?',
    options: ['Sehari-hari', 'Kerja / Kantor', 'Kencan romantis', 'Pesta malam', 'Acara formal', 'Olahraga / aktif'],
  },
  {
    name: 'mood',
    label: 'Suasana hati yang ingin dipancarkan?',
    options: ['Percaya diri & berani', 'Lembut & romantis', 'Segar & energik', 'Misterius & sensual', 'Tenang & elegan'],
  },
  { name: 'season', label: 'Musim / cuaca favorit Anda?', options: ['Tropis / panas', 'Sejuk / hujan', 'Sepanjang tahun'] },
  {
    name: 'intensity',
    label: 'Seberapa kuat aroma yang Anda suka?',
    options: ['Ringan & menempel dekat', 'Sedang & seimbang', 'Kuat & meninggalkan jejak'],
  },
  {
    name: 'notes',
    label: 'Notes yang Anda cintai',
    hint: '(boleh lebih dari satu)',
    multi: true,
    options: [
      'Floral (mawar, melati)',
      'Citrus (jeruk, bergamot)',
      'Woody (cendana, vetiver)',
      'Oriental / amber',
      'Gourmand (vanila, karamel)',
      'Rempah (kayu manis)',
      'Musk',
      'Aquatic / fresh',
    ],
  },
];

export default function ScentFinder() {
  const [answers, setAnswers] = useState({ notes: [] });
  const [freeText, setFreeText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [recs, setRecs] = useState(null);
  const [saved, setSaved] = useState([]);
  const [showSaved, setShowSaved] = useState(false);
  const resultRef = useRef(null);
  const loadingRef = useRef(null);

  // Load saved collection from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSaved(JSON.parse(raw));
    } catch {}
  }, []);

  const persist = (next) => {
    setSaved(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };

  const isSaved = (scent) => saved.some((s) => s.nama_parfum === scent.nama_parfum);

  const toggleSave = (scent) => {
    if (isSaved(scent)) persist(saved.filter((s) => s.nama_parfum !== scent.nama_parfum));
    else persist([...saved, scent]);
  };

  const pick = (name, value, multi) => {
    setAnswers((prev) => {
      if (multi) {
        const cur = prev[name] || [];
        return { ...prev, [name]: cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value] };
      }
      return { ...prev, [name]: prev[name] === value ? '' : value };
    });
  };

  const isActive = (name, value, multi) =>
    multi ? (answers[name] || []).includes(value) : answers[name] === value;

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setRecs(null);
    setLoading(true);
    requestAnimationFrame(() => loadingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }));

    try {
      const res = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...answers, freeText }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal membuat rekomendasi.');
      setRecs(data.rekomendasi || []);
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const main = recs?.[0];
  const alts = recs?.slice(1) || [];

  return (
    <section id="finder" className="relative bg-ink py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10 text-center">
          <p className="mb-5 text-[0.7rem] uppercase tracking-luxe text-gold">Le Scent Finder</p>
          <h2 className="font-serif text-4xl text-cream sm:text-5xl">
            Ceritakan Tentang <span className="italic text-gold-soft">Aroma Impian</span> Anda
          </h2>
        </div>

        {/* Saved collection toggle */}
        {saved.length > 0 && (
          <div className="mb-10 flex justify-center">
            <button
              onClick={() => setShowSaved((s) => !s)}
              className="flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-[0.66rem] uppercase tracking-[0.18em] text-gold-soft transition-all hover:bg-gold/10"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
              Koleksi Tersimpan · {saved.length}
              <span className="text-cream/50">{showSaved ? '▲' : '▼'}</span>
            </button>
          </div>
        )}

        <AnimatePresence>
          {showSaved && saved.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-14 overflow-hidden"
            >
              <div className="grid gap-6 md:grid-cols-2">
                {saved.map((s, i) => (
                  <ScentCard key={s.nama_parfum} scent={s} index={i} saved onToggleSave={toggleSave} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={submit} className="mx-auto max-w-3xl space-y-10">
          {QUESTIONS.map((q, qi) => (
            <div key={q.name}>
              <label className="mb-4 flex items-baseline gap-2 text-cream/90">
                <span className="font-serif text-lg text-gold">0{qi + 1}</span>
                <span>{q.label}</span>
                {q.hint && <span className="text-xs text-muted">{q.hint}</span>}
              </label>
              <div className="flex flex-wrap gap-2.5">
                {q.options.map((opt) => {
                  const active = isActive(q.name, opt, q.multi);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => pick(q.name, opt, q.multi)}
                      className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
                        active
                          ? 'border-gold bg-gold text-ink'
                          : 'border-gold/25 text-cream/80 hover:border-gold hover:text-gold-soft'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div>
            <label className="mb-4 flex items-baseline gap-2 text-cream/90">
              <span className="font-serif text-lg text-gold">07</span>
              <span>Ada cerita atau permintaan khusus?</span>
              <span className="text-xs text-muted">(opsional)</span>
            </label>
            <textarea
              value={freeText}
              onChange={(e) => setFreeText(e.target.value)}
              rows={3}
              placeholder="mis. Aroma bebas alkohol yang lembut untuk dipakai ke kajian…"
              className="w-full rounded-lg border border-gold/25 bg-noir px-4 py-3 text-cream placeholder:text-muted/70 focus:border-gold focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group relative w-full overflow-hidden bg-gold py-4 text-[0.74rem] uppercase tracking-[0.24em] text-ink transition-colors disabled:opacity-50"
          >
            <span className="relative z-10">{loading ? 'Sedang meracik…' : 'Racik Aroma Saya'}</span>
            {!loading && (
              <span className="absolute inset-0 origin-left scale-x-0 bg-gold-soft transition-transform duration-500 group-hover:scale-x-100" />
            )}
          </button>
        </form>

        {/* Loading */}
        <AnimatePresence>
          {loading && (
            <motion.div
              ref={loadingRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center py-16"
            >
              <div className="relative h-20 w-14 overflow-hidden rounded-b-lg rounded-t-md border-2 border-gold">
                <span className="absolute -top-3 left-1/2 h-3 w-5 -translate-x-1/2 rounded-sm bg-gold" />
                <motion.span
                  className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-gold to-gold-soft"
                  animate={{ height: ['25%', '80%', '25%'] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
              <p className="mt-5 text-[0.7rem] uppercase tracking-[0.24em] text-gold-soft">Meracik 4 aroma untuk Anda…</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error */}
        {error && (
          <div className="mt-8 rounded-lg border border-wine/60 bg-wine/15 px-5 py-4 text-sm text-rose-200">✦ {error}</div>
        )}

        {/* Results */}
        <div ref={resultRef} className="scroll-mt-28">
          {main && (
            <div className="mt-16">
              <p className="mb-6 text-center text-[0.7rem] uppercase tracking-luxe text-gold">Rekomendasi Untuk Anda</p>
              <ScentCard scent={main} featured saved={isSaved(main)} onToggleSave={toggleSave} index={0} />

              {alts.length > 0 && (
                <>
                  <p className="mb-6 mt-14 text-center text-[0.7rem] uppercase tracking-luxe text-gold">
                    Tiga Alternatif Lainnya
                  </p>
                  <div className="grid gap-6 md:grid-cols-3">
                    {alts.map((s, i) => (
                      <ScentCard
                        key={s.nama_parfum}
                        scent={s}
                        saved={isSaved(s)}
                        onToggleSave={toggleSave}
                        index={i + 1}
                      />
                    ))}
                  </div>
                </>
              )}

              <div className="mt-12 text-center">
                <button
                  onClick={() => {
                    setRecs(null);
                    document.getElementById('finder')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="border border-gold px-8 py-3.5 text-[0.7rem] uppercase tracking-[0.22em] text-gold-soft transition-all hover:bg-gold hover:text-ink"
                >
                  Racik Ulang
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
