import { PencilRuler, ShieldCheck, Wrench } from 'lucide-react';
import { useCMSController } from '../../controllers/useCMSController';
import { Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';

export function About() {
  const { content: { about } } = useCMSController();
  const pillars = [
    { icon: PencilRuler, title: about.pillar1Title, text: about.pillar1Text },
    { icon: ShieldCheck, title: about.pillar2Title, text: about.pillar2Text },
    { icon: Wrench, title: about.pillar3Title, text: about.pillar3Text },
  ];
  return (
    <section id="nosotros" className="scroll-mt-20 bg-gradient-to-b from-obsidian via-forest to-obsidian py-24">
      <div className="container-lux grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="absolute -inset-4 rounded-t-full border border-champagne/20" />
          <SmartImage src={about.image} alt={about.imageAlt} loading="lazy" className="relative aspect-[4/5] w-full rounded-t-full object-cover" />
        </Reveal>
        <Reveal delay={0.15}>
          <p className="eyebrow">{about.eyebrow}</p>
          <h2 className="heading mt-4">{about.title}</h2>
          <p className="mt-6 whitespace-pre-line leading-relaxed text-ivory/65">{about.body}</p>
          <ul className="mt-10 space-y-6">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-champagne/30 text-champagne"><Icon className="h-5 w-5" /></span>
                <div>
                  <h3 className="font-display text-xl">{title}</h3>
                  <p className="mt-1 text-sm text-ivory/55">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
