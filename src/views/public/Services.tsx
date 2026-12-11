import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Sparkle } from 'lucide-react';
import { useState } from 'react';
import { useCMSController } from '../../controllers/useCMSController';
import { CATEGORY_IDS, type CategoryId } from '../../models/types';
import { toLines } from '../../models/utils';
import { SectionHeading } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';

export function Services({ onQuote }: { onQuote: (category: CategoryId) => void }) {
  const { content, services, serviceAttributes } = useCMSController();
  const [filter, setFilter] = useState<CategoryId | 'all'>('all');
  const visible = services.filter((s) => filter === 'all' || s.category === filter);

  return (
    <section id="servicios" className="scroll-mt-20 py-24">
      <div className="container-lux">
        <SectionHeading eyebrow={content.services.eyebrow} title={content.services.title} subtitle={content.services.subtitle} />
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {(['all', ...CATEGORY_IDS] as const).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={`rounded-full border px-5 py-2 text-xs tracking-wide transition ${filter === id ? 'border-champagne bg-champagne text-obsidian' : 'border-champagne/25 text-ivory/70 hover:border-champagne'}`}
            >
              {id === 'all' ? content.services.filterAll : content.categories[id]}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((service) => {
              const extras = serviceAttributes.filter((a) => service.attributes[a.id]?.trim());
              return (
                <motion.article
                  layout
                  key={service.id}
                  data-sparkle
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-champagne/15 bg-forest/70 transition-colors hover:border-champagne/50 hover:shadow-glow"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <SmartImage src={service.image} alt={service.imageAlt || service.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest via-transparent" />
                    <span className="absolute bottom-3 left-5 rounded-full border border-champagne/40 bg-obsidian/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-champagne">
                      {content.categories[service.category]}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-3xl">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ivory/60">{service.summary}</p>
                    <ul className="mt-5 space-y-2">
                      {toLines(service.features).map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-ivory/80">
                          <Sparkle className="mt-1 h-3 w-3 shrink-0 text-champagne" /> {feature}
                        </li>
                      ))}
                    </ul>
                    {extras.length > 0 && (
                      <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-champagne/15 pt-4">
                        {extras.map((attr) => (
                          <div key={attr.id}>
                            <dt className="text-[10px] uppercase tracking-[0.2em] text-ivory/40">{attr.label}</dt>
                            <dd className="mt-1 text-sm text-champagne-light">{service.attributes[attr.id]}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <button type="button" onClick={() => onQuote(service.category)} className="mt-auto inline-flex items-center gap-2 self-start pt-6 text-xs font-semibold uppercase tracking-[0.2em] text-champagne hover:text-champagne-light">
                      {content.services.cardCta} <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
        {visible.length === 0 && <p className="text-center text-sm text-ivory/50">Pronto publicaremos servicios en esta categoría.</p>}
      </div>
    </section>
  );
}
