import { Helmet } from 'react-helmet-async';
import { useSEOController } from '../../controllers/useSEOController';

export function SeoHead() {
  const { seo, jsonLd, shareImage, brandName } = useSEOController();
  // Escapar "<" evita que un texto editado cierre la etiqueta <script>.
  const json = JSON.stringify(jsonLd).replace(/</g, '\\u003c');

  return (
    <Helmet>
      <html lang="es" />
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="keywords" content={seo.keywords} />
      <link rel="canonical" href={seo.siteUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={brandName} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:url" content={seo.siteUrl} />
      {shareImage && <meta property="og:image" content={shareImage} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      {shareImage && <meta name="twitter:image" content={shareImage} />}
      <script type="application/ld+json">{json}</script>
    </Helmet>
  );
}
