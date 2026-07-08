import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Editorial from '@/components/Editorial';
import NotesGallery from '@/components/NotesGallery';
import BottleShowcase from '@/components/BottleShowcase';
import ScentFinder from '@/components/ScentFinder';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Editorial />
      <NotesGallery />
      <BottleShowcase />
      <ScentFinder />
      <Footer />
    </main>
  );
}
