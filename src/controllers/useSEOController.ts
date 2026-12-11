import { useMemo } from 'react';
import { StorageService } from '../models/storage/StorageService';
import type { SeoSettings } from '../models/types';
import { useStore } from './useStore';

const update = (patch: Partial<SeoSettings>) =>
  void StorageService.set('seo', (current) => ({ ...current, ...patch }));

const restoreFactory = () => StorageService.reset();

export function useSEOController() {
  const seo = useStore('seo');
  const content = useStore('content');

  /** Las imágenes subidas (data URL) no sirven para redes sociales: solo URLs públicas. */
  const shareImage = /^https?:\/\//.test(seo.ogImage) ? seo.ogImage : '';

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: content.brand.name,
      slogan: content.brand.tagline,
      description: seo.description,
      url: seo.siteUrl,
      ...(shareImage ? { image: shareImage } : {}),
      telephone: content.contact.phone,
      email: content.contact.email,
      priceRange: seo.priceRange,
      address: { '@type': 'PostalAddress', streetAddress: content.contact.address, addressLocality: content.contact.city },
      keywords: seo.keywords,
    }),
    [content, seo, shareImage],
  );

  return { seo, jsonLd, shareImage, brandName: content.brand.name, update, restoreFactory };
}
