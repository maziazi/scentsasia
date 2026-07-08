import { GoogleGenerativeAI } from '@google/generative-ai';

const MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';

// Gemini structured-output schema (types as lowercase strings).
const scentSchema = {
  type: 'object',
  properties: {
    nama_parfum: { type: 'string', description: 'Nama puitis & menjual untuk aroma ini.' },
    tagline: { type: 'string', description: 'Satu kalimat evokatif yang menangkap karakter aroma.' },
    keluarga_aroma: { type: 'string', description: 'mis. "Floral Oriental", "Woody Aromatic".' },
    deskripsi: { type: 'string', description: 'Deskripsi naratif 2-3 kalimat.' },
    bebas_alkohol: { type: 'boolean', description: 'true bila formula ini berbasis minyak/attar tanpa alkohol.' },
    piramida_aroma: {
      type: 'object',
      properties: {
        top: { type: 'array', items: { type: 'string' } },
        heart: { type: 'array', items: { type: 'string' } },
        base: { type: 'array', items: { type: 'string' } },
      },
      required: ['top', 'heart', 'base'],
    },
    resep: {
      type: 'object',
      properties: {
        total_volume: { type: 'string' },
        bahan: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              bahan: { type: 'string' },
              takaran: { type: 'string' },
              peran: { type: 'string' },
            },
            required: ['bahan', 'takaran', 'peran'],
          },
        },
        langkah: { type: 'array', items: { type: 'string' } },
        waktu_maturasi: { type: 'string' },
      },
      required: ['total_volume', 'bahan', 'langkah', 'waktu_maturasi'],
    },
    tips_pemakaian: { type: 'array', items: { type: 'string' } },
  },
  required: [
    'nama_parfum',
    'tagline',
    'keluarga_aroma',
    'deskripsi',
    'bebas_alkohol',
    'piramida_aroma',
    'resep',
    'tips_pemakaian',
  ],
};

const responseSchema = {
  type: 'object',
  properties: {
    rekomendasi: {
      type: 'array',
      description: 'Tepat 4 rekomendasi: indeks 0 adalah pilihan UTAMA, sisanya alternatif.',
      items: scentSchema,
    },
  },
  required: ['rekomendasi'],
};

function buildPrompt(p = {}) {
  const notes = Array.isArray(p.notes) && p.notes.length ? p.notes.join(', ') : 'tidak ditentukan';
  return [
    'Anda adalah seorang perfumer (peracik parfum) kelas atas untuk Scentsasia,',
    'sebuah maison parfum yang menyasar audiens MUSLIM modern.',
    '',
    'Preferensi pengguna:',
    `• Gender aroma: ${p.gender || 'tidak ditentukan'}`,
    `• Acara / kegunaan: ${p.occasion || 'tidak ditentukan'}`,
    `• Mood yang diinginkan: ${p.mood || 'tidak ditentukan'}`,
    `• Musim / cuaca: ${p.season || 'tidak ditentukan'}`,
    `• Intensitas yang disukai: ${p.intensity || 'tidak ditentukan'}`,
    `• Keluarga/notes yang disukai: ${notes}`,
    `• Catatan tambahan: ${p.freeText || 'tidak ada'}`,
    '',
    'Buat TEPAT 4 rekomendasi parfum yang berbeda namun semuanya selaras dengan',
    'preferensi di atas: indeks ke-0 adalah pilihan UTAMA yang paling pas, lalu 3',
    'alternatif menarik dengan karakter sedikit berbeda. Untuk setiap aroma sertakan',
    'resep DIY yang realistis (bahan fragrance/essential oil, pelarut, fiksatif).',
    '',
    'Karena audiens Muslim: utamakan formula RAMAH-MUSLIM. Sediakan minimal beberapa',
    'opsi BEBAS ALKOHOL berbasis minyak/attar (gunakan carrier oil seperti jojoba/',
    'fractionated coconut oil sebagai pengganti alkohol), dan hindari bahan yang tidak',
    'halal. Tandai dengan benar field "bebas_alkohol" untuk tiap aroma.',
    '',
    'Tulis seluruhnya dalam Bahasa Indonesia yang elegan.',
  ].join('\n');
}

function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch {
    const m = text.match(/\{[\s\S]*\}/);
    if (m) return JSON.parse(m[0]);
    throw new Error('Respons model bukan JSON yang valid.');
  }
}

export async function POST(req) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: 'Server belum dikonfigurasi. Set GEMINI_API_KEY di file .env.' },
      { status: 500 }
    );
  }

  try {
    const prefs = await req.json();
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: MODEL,
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema,
        temperature: 1,
        maxOutputTokens: 8192,
      },
    });

    const result = await model.generateContent(buildPrompt(prefs));
    const data = safeParse(result.response.text());

    if (!data || !Array.isArray(data.rekomendasi) || data.rekomendasi.length === 0) {
      return Response.json({ error: 'Model tidak mengembalikan rekomendasi.' }, { status: 502 });
    }
    return Response.json({ rekomendasi: data.rekomendasi.slice(0, 4) });
  } catch (err) {
    console.error('Recommendation error:', err);
    return Response.json(
      { error: err?.message || 'Terjadi kesalahan saat membuat rekomendasi.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return Response.json({ ok: true, configured: Boolean(process.env.GEMINI_API_KEY), model: MODEL });
}
