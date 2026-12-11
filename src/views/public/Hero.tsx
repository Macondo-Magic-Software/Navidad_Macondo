import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCMSController } from '../../controllers/useCMSController';
import { SmartImage } from '../components/SmartImage';
import { scrollToSection } from './scroll';

const INTERVAL = 7000;

export function Hero() {
  const { content, hero } = useCMSController();
  const slides = hero?.slides ?? [];
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const index = slides.length ? current % slides.length : 0;
  const slide = slides[index];
  const step = (delta: number) => setCurrent((index + delta + slides.length) % slides.length);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = setTimeout(() => setCurrent((index + 1) % slides.length), INTERVAL);
    return () => clearTimeout(timer);
  }, [index, paused, slides.length]);

  const stats = [
    [content.hero.stat1Value, content.hero.stat1Label],
    [content.hero.stat2Value, content.hero.stat2Label],
    [content.hero.stat3Value, content.hero.stat3Label],
  ];

  return (
    <section id="inicio" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-forest" aria-roledescription="carrusel">
      <AnimatePresence initial={false}>
        {slide && (
          <motion.div key={slide.id} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4 }}>
            <motion.div className="h-full w-full" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: INTERVAL / 1000 + 2, ease: 'linear' }}>
              <SmartImage src={slide.image} alt={slide.alt} className="h-full w-full object-cover" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest/80 to-transparent" />

      <div className="container-lux relative pb-10 pt-32">
        <p className="eyebrow">{content.hero.eyebrow}</p>
        <div className="min-h-[17rem] sm:min-h-[19rem]">
          <AnimatePresence mode="wait">
            {slide && (
              <motion.div key={slide.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.6 }}>
                <h1 className="mt-5 max-w-4xl font-display text-5xl font-medium leading-[1.02] sm:text-7xl lg:text-8xl">{slide.title}</h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg">{slide.subtitle}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="btn-gold" onClick={() => scrollToSection('reservas')}>{content.hero.primaryCta}</button>
          <button type="button" className="btn-ghost" onClick={() => scrollToSection('portafolio')}>{content.hero.secondaryCta}</button>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-champagne/20 pt-6 md:flex-row md:items-end md:justify-between">
          <dl className="flex flex-wrap gap-x-10 gap-y-4">
            {stats.map(([value, label], i) => (
              <div key={i} className="flex flex-col-reverse">
                <dt className="text-[10px] uppercase tracking-[0.25em] text-ivory/50">{label}</dt>
                <dd className="font-display text-3xl text-champagne">{value}</dd>
              </div>
            ))}
          </dl>
          {slides.length > 1 && (
            <div className="flex items-center gap-3">
              <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Diapositiva anterior"><ChevronLeft className="h-4 w-4" /></button>
              <div className="flex gap-2">
                {slides.map((s, i) => (
                  <button key={s.id} type="button" onClick={() => setCurrent(i)} aria-label={`Ir a la diapositiva ${i + 1}`} aria-current={i === index} className={`h-1.5 rounded-full transition-all ${i === index ? 'w-8 bg-champagne' : 'w-3 bg-ivory/30'}`} />
                ))}
              </div>
              <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Diapositiva siguiente"><ChevronRight className="h-4 w-4" /></button>
              <button type="button" className="icon-btn" onClick={() => setPaused(!paused)} aria-label={paused ? 'Reanudar carrusel' : 'Pausar carrusel'}>
                {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
