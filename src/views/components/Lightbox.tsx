import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { Slide } from '../../models/types';
import { useOverlay } from './Modal';
import { SmartImage } from './SmartImage';

interface Props {
  slides: Slide[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

export function Lightbox({ slides, index, onIndexChange, onClose }: Props) {
  const ref = useOverlay(true, onClose);
  const slide = slides[index];
  const step = useCallback(
    (delta: number) => onIndexChange((index + delta + slides.length) % slides.length),
    [index, slides.length, onIndexChange],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  if (!slide) return null;

  return createPortal(
    <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Galería a pantalla completa" className="fixed inset-0 z-50 flex flex-col bg-obsidian/95 outline-none">
      <div className="flex items-center justify-between p-4">
        <span className="text-xs tracking-[0.3em] text-champagne">{index + 1} / {slides.length}</span>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar"><X className="h-4 w-4" /></button>
      </div>
      <div className="relative min-h-0 flex-1 px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            className="flex h-full items-center justify-center"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => Math.abs(info.offset.x) > 60 && step(info.offset.x < 0 ? 1 : -1)}
          >
            <SmartImage src={slide.image} alt={slide.alt} draggable={false} className="max-h-full min-h-[240px] w-auto min-w-[240px] max-w-full rounded-lg object-contain" />
          </motion.div>
        </AnimatePresence>
        {slides.length > 1 && (
          <>
            <button type="button" className="icon-btn absolute left-4 top-1/2 -translate-y-1/2 bg-obsidian/70" onClick={() => step(-1)} aria-label="Anterior"><ChevronLeft className="h-5 w-5" /></button>
            <button type="button" className="icon-btn absolute right-4 top-1/2 -translate-y-1/2 bg-obsidian/70" onClick={() => step(1)} aria-label="Siguiente"><ChevronRight className="h-5 w-5" /></button>
          </>
        )}
      </div>
      <div className="p-5 text-center">
        <p className="font-display text-2xl">{slide.title}</p>
        <p className="mt-1 text-sm text-ivory/60">{slide.subtitle}</p>
      </div>
    </div>,
    document.body,
  );
}
