import Image from 'next/image';
import Reveal from './Reveal';

const families = [
  {
    img: '/images/note-floral.jpg',
    name: 'Floral',
    fr: 'Florale',
    desc: 'Mawar, melati, dan peoni — kelembutan yang abadi dan romantis.',
  },
  {
    img: '/images/note-woody.jpg',
    name: 'Woody',
    fr: 'Boisée',
    desc: 'Cendana, vetiver, dan cedar — kehangatan yang membumi dan tenang.',
  },
  {
    img: '/images/note-citrus.jpg',
    name: 'Citrus',
    fr: 'Hespéridée',
    desc: 'Bergamot, jeruk, dan neroli — percikan segar yang membangkitkan.',
  },
  {
    img: '/images/note-amber.jpg',
    name: 'Amber',
    fr: 'Orientale',
    desc: 'Amber, vanila, dan rempah — sensualitas yang dalam dan misterius.',
  },
];

export default function NotesGallery() {
  return (
    <section id="notes" className="relative overflow-hidden bg-ink py-28 grain">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="mb-16 text-center">
            <p className="mb-5 text-[0.7rem] uppercase tracking-luxe text-gold">Les Familles Olfactives</p>
            <h2 className="font-serif text-4xl text-cream sm:text-5xl">
              Empat Keluarga, <span className="italic text-gold-soft">Tak Terhingga Cerita</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {families.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.1}>
              <article className="group relative h-[26rem] overflow-hidden">
                <Image
                  src={f.img}
                  alt={`${f.name} notes`}
                  fill
                  className="object-cover transition-transform duration-[1.1s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-serif text-xs italic text-gold-soft">{f.fr}</p>
                  <h3 className="mt-1 font-serif text-2xl text-cream">{f.name}</h3>
                  <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-cream/70 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">
                    {f.desc}
                  </p>
                </div>
                <span className="absolute right-4 top-4 font-serif text-sm text-gold/70">
                  0{i + 1}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
