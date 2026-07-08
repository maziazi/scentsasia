import './globals.css';
import { Playfair_Display, Jost } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
  display: 'swap',
});

export const metadata = {
  title: 'Scentsasia — Scent-sation',
  description:
    'Penemu aroma editorial bertenaga AI untuk Muslim modern. Jawab beberapa pertanyaan dan terima rekomendasi parfum personal beserta resepnya.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${playfair.variable} ${jost.variable}`}>
      <body className="bg-ink text-cream antialiased">{children}</body>
    </html>
  );
}
