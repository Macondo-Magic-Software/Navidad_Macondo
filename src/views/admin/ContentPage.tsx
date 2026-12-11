import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useCMSController } from '../../controllers/useCMSController';
import { CONTENT_SCHEMA } from '../../models/contentSchema';
import { CATEGORY_IDS, type Service } from '../../models/types';
import { SmartImage } from '../components/SmartImage';
import { ImageDropzone, PageHeader, RowActions, SelectField, TextField } from './ui';

function ServiceEditor({ service, index, total }: { service: Service; index: number; total: number }) {
  const { content, serviceAttributes, updateService, removeService, moveService, processImage } = useCMSController();
  const set = (patch: Partial<Service>) => updateService(service.id, patch);
  const setAttribute = (id: string, value: string) => set({ attributes: { ...service.attributes, [id]: value } });

  return (
    <section className="panel" aria-label={service.title}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="truncate font-display text-2xl">{service.title || 'Sin título'}</h3>
        <RowActions index={index} total={total} name={service.title} onMove={moveService} onDelete={() => removeService(service.id)} />
      </div>
      <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
        <div className="space-y-3">
          <SmartImage src={service.image} alt={service.imageAlt} className="aspect-[4/3] w-full rounded-lg object-cover" />
          <ImageDropzone label="Arrastra o elige una foto" onFiles={async ([file]) => {
            const image = await processImage(file);
            if (image) set({ image });
          }} />
          <TextField label="Texto alternativo (SEO)" value={service.imageAlt} onChange={(imageAlt) => set({ imageAlt })} />
        </div>
        <div className="space-y-4">
          <TextField label="Título" value={service.title} onChange={(title) => set({ title })} />
          <SelectField label="Categoría" value={service.category} onChange={(category) => set({ category })}
            options={CATEGORY_IDS.map((c) => ({ value: c, label: content.categories[c] }))} />
          <TextField label="Resumen" multiline value={service.summary} onChange={(summary) => set({ summary })} />
          <TextField label="Características" multiline value={service.features} onChange={(features) => set({ features })} hint="Una por línea." />
          <div className="grid gap-4 sm:grid-cols-2">
            {serviceAttributes.map((attr) =>
              attr.type === 'select' ? (
                <SelectField key={attr.id} label={attr.label} value={service.attributes[attr.id] ?? ''} onChange={(v) => setAttribute(attr.id, v)}
                  options={[{ value: '', label: '—' }, ...attr.options.filter((o) => o.trim()).map((o) => ({ value: o.trim(), label: o.trim() }))]} />
              ) : (
                <div key={attr.id}>
                  <label className="label" htmlFor={`${service.id}-${attr.id}`}>{attr.label}</label>
                  <input id={`${service.id}-${attr.id}`} type={attr.type} className="input" value={service.attributes[attr.id] ?? ''} onChange={(e) => setAttribute(attr.id, e.target.value)} />
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ContentPage() {
  const { content, services, updateContent, addService, processImage } = useCMSController();
  const [tab, setTab] = useState<string>('hero');
  const section = CONTENT_SCHEMA.find((s) => s.key === tab);
  const values = section ? (content[section.key] as Record<string, string>) : {};
  const tabs = [...CONTENT_SCHEMA.map((s) => ({ key: s.key as string, label: s.label })), { key: 'cards', label: 'Tarjetas de servicio' }];

  return (
    <>
      <PageHeader title="Editor de contenido" description="Cada cambio se guarda al instante y se refleja en el sitio público. Los títulos de las diapositivas se editan en Imágenes." />
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t.key} type="button" aria-pressed={tab === t.key} onClick={() => setTab(t.key)} className={`rounded-full border px-4 py-1.5 text-xs ${tab === t.key ? 'border-champagne bg-champagne text-obsidian' : 'border-champagne/25 text-ivory/65 hover:border-champagne'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {section && (
        <div className="panel grid max-w-4xl gap-5 sm:grid-cols-2">
          {section.fields.map((field) => {
            const value = values[field.key] ?? '';
            const onChange = (v: string) => updateContent(section.key, field.key, v);
            return (
              <div key={`${section.key}.${field.key}`} className={field.multiline || field.image ? 'sm:col-span-2' : ''}>
                {field.image ? (
                  <>
                    <span className="label">{field.label}</span>
                    <div className="grid gap-3 sm:grid-cols-[200px_1fr]">
                      <SmartImage src={value} alt="" className="aspect-[4/3] w-full rounded-lg object-cover" />
                      <ImageDropzone label="Arrastra o elige una imagen" onFiles={async ([file]) => {
                        const image = await processImage(file);
                        if (image) onChange(image);
                      }} />
                    </div>
                  </>
                ) : (
                  <TextField label={field.label} value={value} multiline={field.multiline} onChange={onChange} />
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'cards' && (
        <div className="max-w-5xl space-y-5">
          <button type="button" className="btn-gold btn-sm" onClick={addService}><Plus className="h-4 w-4" /> Nueva tarjeta</button>
          {services.map((service, i) => <ServiceEditor key={service.id} service={service} index={i} total={services.length} />)}
        </div>
      )}
    </>
  );
}
