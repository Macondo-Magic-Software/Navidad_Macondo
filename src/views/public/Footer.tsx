import { Clock, Instagram, Lock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCMSController } from '../../controllers/useCMSController';
import { Logo } from '../components/Logo';
import { Reveal, SectionHeading } from '../components/Reveal';

export function Contact() {
  const { content: { contact } } = useCMSController();
  const items = [
    { icon: Phone, label: 'Teléfono', value: contact.phone, href: `tel:${contact.phone.replace(/[^+\d]/g, '')}` },
    { icon: MessageCircle, label: 'WhatsApp', value: contact.whatsapp, href: `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}` },
    { icon: Mail, label: 'Correo', value: contact.email, href: `mailto:${contact.email}` },
    { icon: MapPin, label: 'Estudio', value: `${contact.address}, ${contact.city}` },
    { icon: Clock, label: 'Horario', value: contact.hours },
    { icon: Instagram, label: 'Instagram', value: contact.instagram },
  ];
  return (
    <section id="contacto" className="scroll-mt-20 bg-forest py-24">
      <div className="container-lux">
        <SectionHeading eyebrow={contact.eyebrow} title={contact.title} subtitle={contact.subtitle} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, label, value, href }, i) => (
            <Reveal key={label} delay={i * 0.05} className="rounded-2xl border border-champagne/15 bg-obsidian/40 p-6">
              <Icon className="h-5 w-5 text-champagne" />
              <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-ivory/40">{label}</p>
              {href
                ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="mt-1 block break-words font-display text-xl hover:text-champagne">{value}</a>
                : <p className="mt-1 break-words font-display text-xl">{value}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { content } = useCMSController();
  return (
    <footer className="border-t border-champagne/20 py-12">
      <div className="container-lux flex flex-col items-center gap-5 text-center">
        <Logo name={content.brand.name} tagline={content.brand.tagline} />
        <p className="max-w-md text-sm text-ivory/55">{content.footer.description}</p>
        <p className="text-xs text-ivory/40">{content.footer.copyright}</p>
        <p className="max-w-lg text-[11px] text-ivory/30">{content.footer.disclaimer}</p>
        <Link to="/admin" className="inline-flex items-center gap-2 text-xs text-ivory/40 hover:text-champagne">
          <Lock className="h-3 w-3" /> Panel administrativo
        </Link>
      </div>
    </footer>
  );
}
