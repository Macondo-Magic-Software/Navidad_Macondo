import type { SectionKey } from './types';

export interface ContentFieldSchema { key: string; label: string; multiline?: boolean; image?: boolean }
export interface ContentSectionSchema { key: SectionKey; label: string; fields: ContentFieldSchema[] }

const f = (key: string, label: string, multiline = false): ContentFieldSchema => ({ key, label, multiline });

export const CONTENT_SCHEMA: ContentSectionSchema[] = [
  { key: 'brand', label: 'Marca', fields: [f('name', 'Nombre'), f('tagline', 'Lema')] },
  {
    key: 'nav', label: 'Navegación',
    fields: [f('about', 'Enlace Nosotros'), f('services', 'Enlace Servicios'), f('portfolio', 'Enlace Portafolio'),
      f('booking', 'Enlace Cotizar'), f('contact', 'Enlace Contacto'), f('cta', 'Botón destacado')],
  },
  {
    key: 'hero', label: 'Hero',
    fields: [f('eyebrow', 'Antetítulo'), f('primaryCta', 'Botón principal'), f('secondaryCta', 'Botón secundario'),
      f('stat1Value', 'Cifra 1'), f('stat1Label', 'Texto cifra 1'), f('stat2Value', 'Cifra 2'), f('stat2Label', 'Texto cifra 2'),
      f('stat3Value', 'Cifra 3'), f('stat3Label', 'Texto cifra 3')],
  },
  {
    key: 'about', label: 'Nosotros',
    fields: [f('eyebrow', 'Antetítulo'), f('title', 'Título'), f('body', 'Texto', true),
      { key: 'image', label: 'Imagen', image: true }, f('imageAlt', 'Texto alternativo (SEO)'),
      f('pillar1Title', 'Pilar 1'), f('pillar1Text', 'Texto pilar 1', true), f('pillar2Title', 'Pilar 2'),
      f('pillar2Text', 'Texto pilar 2', true), f('pillar3Title', 'Pilar 3'), f('pillar3Text', 'Texto pilar 3', true)],
  },
  {
    key: 'services', label: 'Servicios (encabezado)',
    fields: [f('eyebrow', 'Antetítulo'), f('title', 'Título'), f('subtitle', 'Subtítulo', true),
      f('filterAll', 'Filtro "Todos"'), f('cardCta', 'Botón de tarjeta')],
  },
  {
    key: 'categories', label: 'Categorías',
    fields: [f('malls', 'Centros comerciales'), f('public', 'Espacios públicos'), f('residential', 'Residencial'),
      f('corporate', 'Corporativo')],
  },
  {
    key: 'portfolio', label: 'Portafolio',
    fields: [f('eyebrow', 'Antetítulo'), f('title', 'Título'), f('subtitle', 'Subtítulo', true), f('hint', 'Ayuda de galería')],
  },
  {
    key: 'booking', label: 'Reservas',
    fields: [f('eyebrow', 'Antetítulo'), f('title', 'Título'), f('subtitle', 'Subtítulo', true), f('submit', 'Botón enviar'),
      f('sending', 'Texto al enviar'), f('successTitle', 'Título de confirmación'), f('successBody', 'Mensaje de confirmación', true),
      f('successButton', 'Botón tras confirmar'), f('privacy', 'Nota de privacidad', true)],
  },
  {
    key: 'contact', label: 'Contacto',
    fields: [f('eyebrow', 'Antetítulo'), f('title', 'Título'), f('subtitle', 'Subtítulo', true), f('phone', 'Teléfono'),
      f('whatsapp', 'WhatsApp'), f('email', 'Correo'), f('address', 'Dirección'), f('city', 'Ciudad'), f('hours', 'Horario'),
      f('instagram', 'Instagram')],
  },
  {
    key: 'footer', label: 'Pie de página',
    fields: [f('description', 'Descripción', true), f('copyright', 'Derechos'), f('disclaimer', 'Aviso legal', true)],
  },
];
