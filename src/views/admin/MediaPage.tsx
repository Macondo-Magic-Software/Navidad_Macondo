import { GripVertical, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useCMSController } from '../../controllers/useCMSController';
import { CATEGORY_IDS, HERO_CAROUSEL_ID, type CategoryId, type Slide } from '../../models/types';
import { SmartImage } from '../components/SmartImage';
import { ImageDropzone, PageHeader, RowActions, SelectField, TextField } from './ui';

const DRAG_TYPE = 'application/x-slide-index';

function SlideEditor({ carouselId, slide, index, total }: { carouselId: string; slide: Slide; index: number; total: number }) {
  const { updateSlide, removeSlide, moveSlide, processImage } = useCMSController();
  const set = (patch: Partial<Slide>) => updateSlide(carouselId, slide.id, patch);
  const name = slide.title || `Diapositiva ${index + 1}`;

  return (
    <li
      className="panel space-y-3"
      onDragOver={(e) => e.dataTransfer.types.includes(DRAG_TYPE) && e.preventDefault()}
      onDrop={(e) => {
        if (!e.dataTransfer.types.includes(DRAG_TYPE)) return;
        e.preventDefault();
        moveSlide(carouselId, Number(e.dataTransfer.getData(DRAG_TYPE)), index);
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span draggable onDragStart={(e) => e.dataTransfer.setData(DRAG_TYPE, String(index))} className="flex cursor-grab items-center gap-1 text-xs text-champagne" title="Arrastra para reordenar">
          <GripVertical className="h-4 w-4" /> {index + 1}
        </span>
        <RowActions index={index} total={total} name={name} onMove={(from, to) => moveSlide(carouselId, from, to)} onDelete={() => removeSlide(carouselId, slide.id)} />
      </div>
      <SmartImage src={slide.image} alt={slide.alt} draggable={false} className="aspect-video w-full rounded-lg object-cover" />
      <ImageDropzone label="Reemplazar imagen" onFiles={async ([file]) => {
        const image = await processImage(file);
        if (image) set({ image });
      }} />
      <TextField label="Título" value={slide.title} onChange={(title) => set({ title })} />
      <TextField label="Subtítulo" value={slide.subtitle} onChange={(subtitle) => set({ subtitle })} />
      <TextField label="Atributo alt (SEO)" value={slide.alt} onChange={(alt) => set({ alt })} hint={slide.alt.trim() ? undefined : 'Recomendado: describe la imagen.'} />
    </li>
  );
}

export default function MediaPage() {
  const { content, carousels, addCarousel, updateCarousel, removeCarousel, addSlides } = useCMSController();
  const [selectedId, setSelectedId] = useState(HERO_CAROUSEL_ID);
  const carousel = carousels.find((c) => c.id === selectedId) ?? carousels[0];
  const isHero = carousel?.id === HERO_CAROUSEL_ID;

  return (
    <>
      <PageHeader
        title="Imágenes y carruseles"
        description="Las fotos se redimensionan y comprimen en tu navegador antes de guardarse."
        actions={<button type="button" className="btn-gold btn-sm" onClick={() => setSelectedId(addCarousel())}><Plus className="h-4 w-4" /> Nueva galería</button>}
      />
      <div className="mb-6 flex flex-wrap gap-2">
        {carousels.map((c) => (
          <button key={c.id} type="button" aria-pressed={c.id === carousel?.id} onClick={() => setSelectedId(c.id)} className={`rounded-full border px-4 py-1.5 text-xs ${c.id === carousel?.id ? 'border-champagne bg-champagne text-obsidian' : 'border-champagne/25 text-ivory/65'}`}>
            {c.title || 'Sin título'} ({c.slides.length})
          </button>
        ))}
      </div>

      {carousel && (
        <div key={carousel.id} className="space-y-5">
          {!isHero && (
            <div className="panel grid items-end gap-4 md:grid-cols-[1fr_1.5fr_1fr_auto]">
              <TextField label="Nombre de la galería" value={carousel.title} onChange={(title) => updateCarousel(carousel.id, { title })} />
              <TextField label="Descripción" value={carousel.description} onChange={(description) => updateCarousel(carousel.id, { description })} />
              <SelectField label="Categoría" value={carousel.category ?? ''} onChange={(v) => updateCarousel(carousel.id, { category: (v || null) as CategoryId | null })}
                options={[{ value: '', label: 'Sin categoría' }, ...CATEGORY_IDS.map((c) => ({ value: c as string, label: content.categories[c] }))]} />
              <button type="button" className="btn-danger mb-1" onClick={() => window.confirm(`¿Eliminar la galería "${carousel.title}" y sus fotos?`) && removeCarousel(carousel.id)}>
                <Trash2 className="h-3.5 w-3.5" /> Eliminar
              </button>
            </div>
          )}
          <ImageDropzone multiple label="Arrastra fotos desde tu computador o haz clic para crear diapositivas" onFiles={(files) => addSlides(carousel.id, files)} />
          <ul className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
            {carousel.slides.map((slide, i) => <SlideEditor key={slide.id} carouselId={carousel.id} slide={slide} index={i} total={carousel.slides.length} />)}
          </ul>
          {carousel.slides.length === 0 && <p className="text-center text-sm text-ivory/45">Este carrusel aún no tiene diapositivas y no se muestra en el sitio.</p>}
        </div>
      )}
    </>
  );
}
