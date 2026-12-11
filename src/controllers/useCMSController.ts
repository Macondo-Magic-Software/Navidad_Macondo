import { useMemo } from 'react';
import { compressImage } from '../models/imageProcessing';
import { StorageService } from '../models/storage/StorageService';
import {
  HERO_CAROUSEL_ID, type AttributeDefinition, type Carousel, type FieldDefinition, type SectionKey,
  type Service, type Slide,
} from '../models/types';
import { moveItem, uid } from '../models/utils';
import { notify } from './toast';
import { useStore } from './useStore';

type Patch<T> = Partial<Omit<T, 'id'>>;

const patchById = <T extends { id: string }>(list: T[], id: string, patch: Patch<T>) =>
  list.map((item) => (item.id === id ? { ...item, ...patch } : item));

const mapCarousel = (id: string, fn: (c: Carousel) => Carousel) =>
  StorageService.set('carousels', (list) => list.map((c) => (c.id === id ? fn(c) : c)));

/** Acciones estables (no dependen del render). */
const actions = {
  updateContent(section: SectionKey, key: string, value: string) {
    void StorageService.set('content', (c) => ({ ...c, [section]: { ...c[section], [key]: value } }));
  },

  /** Comprime un archivo local y devuelve su data URL, o `null` si falla. */
  async processImage(file: File): Promise<string | null> {
    try {
      const result = await compressImage(file);
      const kb = (n: number) => `${Math.round(n / 1024)} KB`;
      notify(`Imagen optimizada: ${kb(result.originalBytes)} → ${kb(result.bytes)}`);
      return result.dataUrl;
    } catch (error) {
      notify(error instanceof Error ? error.message : 'No se pudo procesar la imagen.', 'error');
      return null;
    }
  },

  // ---- Tarjetas de servicio ----
  addService() {
    const service: Service = {
      id: uid('srv'), category: 'malls', title: 'Nuevo servicio', summary: 'Describe aquí el servicio.',
      image: '', imageAlt: '', features: '', attributes: {},
    };
    void StorageService.set('services', (list) => [...list, service]);
    return service.id;
  },
  updateService: (id: string, patch: Patch<Service>) =>
    void StorageService.set('services', (list) => patchById(list, id, patch)),
  removeService: (id: string) => void StorageService.set('services', (list) => list.filter((s) => s.id !== id)),
  moveService: (from: number, to: number) => void StorageService.set('services', (list) => moveItem(list, from, to)),

  // ---- Atributos extra de las tarjetas ----
  addAttribute() {
    const attribute: AttributeDefinition = { id: uid('attr'), label: 'Nuevo atributo', type: 'text', options: [] };
    void StorageService.set('serviceAttributes', (list) => [...list, attribute]);
  },
  updateAttribute: (id: string, patch: Patch<AttributeDefinition>) =>
    void StorageService.set('serviceAttributes', (list) => patchById(list, id, patch)),
  removeAttribute(id: string) {
    void StorageService.set('serviceAttributes', (list) => list.filter((a) => a.id !== id));
    void StorageService.set('services', (list) =>
      list.map((service) => {
        const attributes = { ...service.attributes };
        delete attributes[id];
        return { ...service, attributes };
      }),
    );
  },
  moveAttribute: (from: number, to: number) =>
    void StorageService.set('serviceAttributes', (list) => moveItem(list, from, to)),

  // ---- Campos del formulario ----
  addField() {
    const field: FieldDefinition = {
      id: uid('fld'), label: 'Nuevo campo', type: 'text', required: false, placeholder: '', options: [], width: 'half',
    };
    void StorageService.set('formFields', (list) => [...list, field]);
  },
  updateField: (id: string, patch: Patch<FieldDefinition>) =>
    void StorageService.set('formFields', (list) => patchById(list, id, patch)),
  removeField: (id: string) =>
    void StorageService.set('formFields', (list) => list.filter((f) => f.id !== id || f.system)),
  moveField: (from: number, to: number) => void StorageService.set('formFields', (list) => moveItem(list, from, to)),

  // ---- Carruseles y diapositivas ----
  addCarousel() {
    const carousel: Carousel = { id: uid('gal'), title: 'Nueva galería', description: '', category: 'malls', slides: [] };
    void StorageService.set('carousels', (list) => [...list, carousel]);
    return carousel.id;
  },
  updateCarousel: (id: string, patch: Patch<Carousel>) => void mapCarousel(id, (c) => ({ ...c, ...patch })),
  removeCarousel(id: string) {
    if (id === HERO_CAROUSEL_ID) return;
    void StorageService.set('carousels', (list) => list.filter((c) => c.id !== id));
  },
  async addSlides(carouselId: string, files: File[]) {
    for (const file of files) {
      const image = await actions.processImage(file);
      if (!image) continue;
      const name = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
      const slide: Slide = { id: uid('sl'), image, title: name, subtitle: '', alt: name };
      await mapCarousel(carouselId, (c) => ({ ...c, slides: [...c.slides, slide] }));
    }
  },
  updateSlide: (carouselId: string, slideId: string, patch: Patch<Slide>) =>
    void mapCarousel(carouselId, (c) => ({ ...c, slides: patchById(c.slides, slideId, patch) })),
  removeSlide: (carouselId: string, slideId: string) =>
    void mapCarousel(carouselId, (c) => ({ ...c, slides: c.slides.filter((s) => s.id !== slideId) })),
  moveSlide: (carouselId: string, from: number, to: number) =>
    void mapCarousel(carouselId, (c) => ({ ...c, slides: moveItem(c.slides, from, to) })),
};

export function useCMSController() {
  const content = useStore('content');
  const services = useStore('services');
  const serviceAttributes = useStore('serviceAttributes');
  const formFields = useStore('formFields');
  const carousels = useStore('carousels');

  const { hero, galleries } = useMemo(
    () => ({
      hero: carousels.find((c) => c.id === HERO_CAROUSEL_ID),
      galleries: carousels.filter((c) => c.id !== HERO_CAROUSEL_ID),
    }),
    [carousels],
  );

  return { content, services, serviceAttributes, formFields, carousels, hero, galleries, ...actions };
}
