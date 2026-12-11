export const CATEGORY_IDS = ['malls', 'public', 'residential', 'corporate'] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

export interface SiteContent {
  brand: { name: string; tagline: string };
  nav: { about: string; services: string; portfolio: string; booking: string; contact: string; cta: string };
  hero: {
    eyebrow: string; primaryCta: string; secondaryCta: string;
    stat1Value: string; stat1Label: string; stat2Value: string; stat2Label: string; stat3Value: string; stat3Label: string;
  };
  about: {
    eyebrow: string; title: string; body: string; image: string; imageAlt: string;
    pillar1Title: string; pillar1Text: string; pillar2Title: string; pillar2Text: string; pillar3Title: string; pillar3Text: string;
  };
  services: { eyebrow: string; title: string; subtitle: string; filterAll: string; cardCta: string };
  categories: Record<CategoryId, string>;
  portfolio: { eyebrow: string; title: string; subtitle: string; hint: string };
  booking: {
    eyebrow: string; title: string; subtitle: string; submit: string; sending: string;
    successTitle: string; successBody: string; successButton: string; privacy: string;
  };
  contact: {
    eyebrow: string; title: string; subtitle: string; phone: string; whatsapp: string; email: string;
    address: string; city: string; hours: string; instagram: string;
  };
  footer: { description: string; copyright: string; disclaimer: string };
}

export type SectionKey = keyof SiteContent;

export interface AttributeDefinition {
  id: string;
  label: string;
  type: 'text' | 'number' | 'select';
  options: string[];
}

export interface Service {
  id: string;
  category: CategoryId;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  /** Una característica por línea. */
  features: string;
  attributes: Record<string, string>;
}

export type FieldType = 'text' | 'textarea' | 'email' | 'tel' | 'number' | 'select' | 'date' | 'budget' | 'category';

/** Campos que el buzón necesita: se pueden renombrar y reordenar, pero no eliminar. */
export type SystemField = 'name' | 'email' | 'phone' | 'category';

export interface FieldDefinition {
  id: string;
  label: string;
  type: FieldType;
  required: boolean;
  placeholder: string;
  options: string[];
  width: 'half' | 'full';
  system?: SystemField;
}

export interface Slide {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  alt: string;
}

export interface Carousel {
  id: string;
  title: string;
  description: string;
  category: CategoryId | null;
  slides: Slide[];
}

export const HERO_CAROUSEL_ID = 'hero';

export const BOOKING_STATUSES = ['new', 'quoting', 'approved', 'archived'] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const STATUS_LABELS: Record<BookingStatus, string> = {
  new: 'Nueva',
  quoting: 'En Cotización',
  approved: 'Aprobada',
  archived: 'Archivada',
};

export interface BookingAnswer {
  fieldId: string;
  /** Copia de la etiqueta: el historial no cambia si luego se renombra o borra el campo. */
  label: string;
  type: FieldType;
  value: string;
}

export interface BookingNote { id: string; text: string; createdAt: string }
export interface BookingReply { id: string; channel: 'whatsapp' | 'email'; message: string; createdAt: string }

export interface Booking {
  id: string;
  createdAt: string;
  status: BookingStatus;
  read: boolean;
  name: string;
  email: string;
  phone: string;
  category: CategoryId;
  answers: BookingAnswer[];
  notes: BookingNote[];
  replies: BookingReply[];
}

export type AnimationMode = 'snow' | 'gold' | 'mixed' | 'off';

export interface AnimationSettings {
  mode: AnimationMode;
  count: number;
  speed: number;
  glow: number;
  garland: boolean;
  hoverSparkles: boolean;
  respectReducedMotion: boolean;
}

export interface SeoSettings {
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
  siteUrl: string;
  priceRange: string;
}

export interface AppState {
  content: SiteContent;
  services: Service[];
  serviceAttributes: AttributeDefinition[];
  formFields: FieldDefinition[];
  carousels: Carousel[];
  bookings: Booking[];
  animation: AnimationSettings;
  seo: SeoSettings;
}

export type StateKey = keyof AppState;
