import { RotateCcw } from 'lucide-react';
import { notify } from '../../controllers/toast';
import { useCMSController } from '../../controllers/useCMSController';
import { useSEOController } from '../../controllers/useSEOController';
import { SmartImage } from '../components/SmartImage';
import { ImageDropzone, PageHeader, TextField } from './ui';

const clip = (text: string, max: number) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);
const counter = (value: string, max: number) =>
  `${value.length} / ${max} caracteres${value.length > max ? ' · Google podría recortarlo' : ''}`;
const hostname = (url: string) => {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
};

export default function SeoPage() {
  const { seo, jsonLd, update, restoreFactory } = useSEOController();
  const { processImage } = useCMSController();

  const restore = async () => {
    if (!window.confirm('Se borrarán todos tus cambios (textos, imágenes, campos y reservas) y volverá la demo original. ¿Continuar?')) return;
    await restoreFactory();
    notify('Datos de fábrica restaurados.');
  };

  return (
    <>
      <PageHeader title="SEO y redes sociales" description="Título, descripción, Open Graph y datos estructurados LocalBusiness del sitio público." />
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <div className="panel space-y-4">
          <TextField label="Meta título" value={seo.title} onChange={(title) => update({ title })} hint={counter(seo.title, 60)} />
          <TextField label="Meta descripción" multiline value={seo.description} onChange={(description) => update({ description })} hint={counter(seo.description, 160)} />
          <TextField label="Palabras clave" value={seo.keywords} onChange={(keywords) => update({ keywords })} hint="Separadas por comas." />
          <TextField label="URL del sitio" value={seo.siteUrl} onChange={(siteUrl) => update({ siteUrl })} />
          <TextField label="Rango de precios (JSON-LD)" value={seo.priceRange} onChange={(priceRange) => update({ priceRange })} />
          <TextField label="Imagen para redes (URL)" value={seo.ogImage.startsWith('data:') ? '' : seo.ogImage} onChange={(ogImage) => update({ ogImage })}
            hint={seo.ogImage.startsWith('data:') ? 'Hay una imagen local: se ve en la vista previa, pero las redes necesitan una URL pública.' : undefined} />
          <ImageDropzone label="O sube una imagen para la vista previa" onFiles={async ([file]) => {
            const ogImage = await processImage(file);
            if (ogImage) update({ ogImage });
          }} />
        </div>

        <div className="space-y-6">
          <section>
            <h2 className="label">Vista previa en Google</h2>
            <div className="rounded-xl bg-white p-5 font-[Arial,sans-serif] text-left">
              <p className="text-xs text-[#202124]">{hostname(seo.siteUrl)}</p>
              <p className="mt-1 text-xl leading-snug text-[#1a0dab]">{clip(seo.title, 60)}</p>
              <p className="mt-1 text-sm text-[#4d5156]">{clip(seo.description, 160)}</p>
            </div>
          </section>
          <section>
            <h2 className="label">Vista previa en redes sociales</h2>
            <div className="max-w-md overflow-hidden rounded-xl border border-ivory/15 bg-[#18191a]">
              <SmartImage src={seo.ogImage} alt="" className="aspect-[1.91/1] w-full object-cover" />
              <div className="p-3">
                <p className="text-[11px] uppercase text-ivory/40">{hostname(seo.siteUrl)}</p>
                <p className="font-semibold">{clip(seo.title, 70)}</p>
                <p className="text-sm text-ivory/55">{clip(seo.description, 110)}</p>
              </div>
            </div>
          </section>
          <details className="panel">
            <summary className="cursor-pointer text-sm">Datos estructurados (JSON-LD)</summary>
            <pre className="mt-3 overflow-x-auto text-xs text-champagne-light">{JSON.stringify(jsonLd, null, 2)}</pre>
          </details>
          <section className="rounded-2xl border border-crimson-light/30 p-5">
            <h2 className="font-display text-2xl">Restaurar la demo</h2>
            <p className="mb-4 mt-1 text-sm text-ivory/55">Devuelve textos, imágenes, campos, animaciones, SEO y buzón a su estado inicial.</p>
            <button type="button" className="btn-danger" onClick={restore}><RotateCcw className="h-3.5 w-3.5" /> Restaurar datos de fábrica de la Demo</button>
          </section>
        </div>
      </div>
    </>
  );
}
