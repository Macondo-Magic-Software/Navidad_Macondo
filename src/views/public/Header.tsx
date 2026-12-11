import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCMSController } from '../../controllers/useCMSController';
import { Logo } from '../components/Logo';
import { scrollToSection } from './scroll';

export function Header() {
  const { content } = useCMSController();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    ['nosotros', content.nav.about],
    ['servicios', content.nav.services],
    ['portafolio', content.nav.portfolio],
    ['reservas', content.nav.booking],
    ['contacto', content.nav.contact],
  ];
  const go = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-30 transition-colors duration-500 ${solid || open ? 'border-b border-champagne/15 bg-obsidian/90 backdrop-blur-md' : 'bg-gradient-to-b from-obsidian/80 to-transparent'}`}>
      <div className="container-lux flex h-20 items-center justify-between gap-4">
        <button type="button" onClick={() => go('inicio')} aria-label="Ir al inicio">
          <Logo name={content.brand.name} tagline={content.brand.tagline} />
        </button>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {links.map(([id, label]) => (
            <button key={id} type="button" onClick={() => go(id)} className="text-xs uppercase tracking-[0.2em] text-ivory/75 transition hover:text-champagne">
              {label}
            </button>
          ))}
          <button type="button" className="btn-gold btn-sm" onClick={() => go('reservas')}>{content.nav.cta}</button>
        </nav>
        <button type="button" className="icon-btn lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menú">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      {open && (
        <nav className="container-lux flex flex-col gap-1 pb-6 lg:hidden" aria-label="Móvil">
          {links.map(([id, label]) => (
            <button key={id} type="button" onClick={() => go(id)} className="py-3 text-left text-sm uppercase tracking-[0.2em] text-ivory/80">
              {label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
