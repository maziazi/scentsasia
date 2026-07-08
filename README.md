# Scentsasia — Scent-sation ✦

Penemu aroma bertenaga **AI (Google Gemini)** dengan tampilan **editorial / majalah
mode**, dibuat untuk **Muslim modern**. Pengguna menjawab beberapa pertanyaan (untuk
siapa, momen apa, mood, notes favorit, dll), lalu Gemini meracik **4 rekomendasi
parfum** — **1 pilihan utama + 3 alternatif** — masing-masing dalam bentuk **kartu**
lengkap dengan **piramida aroma**, **resep DIY**, dan tips. Setiap aroma bisa
**disimpan** ke koleksi pribadi (localStorage). Tersedia opsi **bebas alkohol /
berbasis minyak (attar)** yang ramah-Muslim.

## Teknologi

- **Next.js 15** (App Router) + **React 19**
- **Tailwind CSS v4** — tema mewah hitam–emas
- **Framer Motion** — animasi reveal sinematik
- **Google Gemini** (`@google/generative-ai`) dengan *structured output* (JSON schema)
  agar jawaban selalu terstruktur
- Gambar editorial wanita berhijab dari Unsplash (`public/images`)

## Fitur

- Hero sinematik, galeri **Les Familles Olfactives**, showcase botol
- **Scent Finder** — kuis chip interaktif + catatan bebas
- **4 rekomendasi** sebagai kartu: 1 utama (ter-highlight) + 3 alternatif yang bisa
  diperluas untuk melihat resep
- **Simpan / hapus** tiap aroma → **Koleksi Tersimpan** yang persisten di browser
- Badge **Bebas Alkohol** untuk formula attar/oil-based

## Cara Menjalankan

```bash
# 1. Install dependencies
npm install

# 2. Salin env example & isi Gemini API key Anda
cp .env.example .env
#   lalu edit .env → GEMINI_API_KEY=AIza...

# 3. Jalankan dalam mode dev
npm run dev          # http://localhost:3000

# atau build produksi
npm run build && npm start
```

Dapatkan Gemini API key gratis di <https://aistudio.google.com/apikey>.

## Variabel Environment

Lihat [`.env.example`](.env.example):

| Variabel         | Wajib | Keterangan                                                       |
| ---------------- | :---: | ---------------------------------------------------------------- |
| `GEMINI_API_KEY` |  ✅   | API key dari <https://aistudio.google.com/apikey>                |
| `GEMINI_MODEL`   |  —    | Default `gemini-2.0-flash`. Bisa `gemini-2.5-flash` / `gemini-2.5-pro`. |

## Struktur

```
Scentsasia/
├── app/
│   ├── layout.js              # font (Playfair + Jost) & metadata
│   ├── page.js                # menyusun seluruh section
│   ├── globals.css            # tema Tailwind v4
│   └── api/recommend/route.js # endpoint Gemini (4 rekomendasi, structured output)
├── components/
│   ├── Header.js  Hero.js  Editorial.js  NotesGallery.js
│   ├── BottleShowcase.js  ScentFinder.js  ScentCard.js
│   ├── Footer.js  Reveal.js
├── public/images/             # gambar editorial (Unsplash)
├── .env.example
├── package.json
└── README.md
```

## Endpoint API

- `POST /api/recommend` — body JSON preferensi → `{ rekomendasi: [4 aroma] }`.
- `GET /api/recommend` — cek status & apakah API key sudah terkonfigurasi.

---

> Catatan: resep DIY bersifat ilustratif/eksperimental. Gunakan bahan
> *fragrance-grade* dan ikuti panduan keamanan IFRA saat meracik parfum sungguhan.
> Gambar berasal dari Unsplash dan dipakai untuk keperluan demo.
