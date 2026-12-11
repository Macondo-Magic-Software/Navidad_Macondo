import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { useRef, useState } from 'react';
import { useCMSController } from '../../controllers/useCMSController';
import type { Carousel } from '../../models/types';
import { Lightbox } from '../components/Lightbox';
import { Reveal, SectionHeading } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';

function Gallery({ gallery, category }: { gallery: Carousel; category: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const scroll = (direction: number) =>
    track.current?.scrollBy({ left: direction * track.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <Reveal className="mb-16 last:mb-0">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          {category && <p className="text-[10px] uppercase tracking-[0.3em] text-champagne/80">{category}</p>}
          <h3 className="font-display text-3xl">{gallery.title}</h3>
          <p className="text-sm text-ivory/50">{gallery.description}</p>
        </div>
        <div className="flex gap-2">
          <button type="button" className="icon-btn" onClick={() => scroll(-1)} aria-label={`Anterior en ${gallery.title}`}><ChevronLeft className="h-4 w-4" /></button>
          <button type="button" className="icon-btn" onClick={() => scroll(1)} aria-label={`Siguiente en ${gallery.title}`}><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
      <div ref={track} className="scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto">
        {gallery.slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            data-sparkle
            onClick={() => setOpen(i)}
            className="group relative aspect-[4/3] w-[85%] shrink-0 snap-start overflow-hidden rounded-xl sm:w-[48%] lg:w-[38%]"
          >
            <SmartImage src={slide.image} alt={slide.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            <span className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/10" />
            <Expand className="absolute right-4 top-4 h-5 w-5 text-champagne opacity-0 transition group-hover:opacity-100" />
            <span className="absolute bottom-0 left-0 p-5 text-left">
              <span className="block font-display text-2xl">{slide.title}</span>
              <span className="text-xs text-ivory/60">{slide.subtitle}</span>
            </span>
          </button>
        ))}
      </div>
      {open !== null && <Lightbox slides={gallery.slides} index={open} onIndexChange={setOpen} onClose={() => setOpen(null)} />}
    </Reveal>
  );
}

export function Portfolio() {
  const { content, galleries } = useCMSController();
  return (
    <section id="portafolio" className="scroll-mt-20 bg-gradient-to-b from-obsidian via-forest to-obsidian py-24">
      <div className="container-lux">
        <SectionHeading eyebrow={content.portfolio.eyebrow} title={content.portfolio.title} subtitle={content.portfolio.subtitle} />
        <p className="mb-10 text-center text-xs text-ivory/40">{content.portfolio.hint}</p>
        {galleries.filter((g) => g.slides.length > 0).map((gallery) => (
          <Gallery key={gallery.id} gallery={gallery} category={gallery.category ? content.categories[gallery.category] : ''} />
        ))}
      </div>
    </section>
  );
}
