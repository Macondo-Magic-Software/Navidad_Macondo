import { Lock, Plus } from 'lucide-react';
import { useState } from 'react';
import { useCMSController } from '../../controllers/useCMSController';
import type { AttributeDefinition, FieldDefinition, FieldType } from '../../models/types';
import { PageHeader, RowActions, SelectField, Switch, TextField } from './ui';

const TYPE_LABELS: Record<Exclude<FieldType, 'category'>, string> = {
  text: 'Texto', textarea: 'Texto largo', email: 'Correo', tel: 'Teléfono', number: 'Número',
  select: 'Selector', date: 'Fecha', budget: 'Presupuesto (COP)',
};

const optionsField = (options: string[], onChange: (options: string[]) => void) => (
  <TextField label="Opciones" multiline value={options.join('\n')} onChange={(v) => onChange(v.split('\n'))} hint="Una opción por línea." />
);

function FormFieldRow({ field, index, total }: { field: FieldDefinition; index: number; total: number }) {
  const { updateField, removeField, moveField } = useCMSController();
  const set = (patch: Partial<FieldDefinition>) => updateField(field.id, patch);
  return (
    <li className="panel space-y-4">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-xs text-ivory/45">
          {field.system ? <><Lock className="h-3.5 w-3.5" /> Campo esencial (no se elimina)</> : 'Campo personalizado'}
        </span>
        <RowActions index={index} total={total} name={field.label} onMove={moveField} onDelete={field.system ? undefined : () => removeField(field.id)} />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <TextField label="Nombre del campo" value={field.label} onChange={(label) => set({ label })} />
        {field.system ? (
          <div><span className="label">Tipo</span><p className="input opacity-50">{field.type === 'category' ? 'Categoría' : TYPE_LABELS[field.type]}</p></div>
        ) : (
          <SelectField label="Tipo" value={field.type} onChange={(type) => set({ type })}
            options={(Object.keys(TYPE_LABELS) as (keyof typeof TYPE_LABELS)[]).map((t) => ({ value: t, label: TYPE_LABELS[t] }))} />
        )}
        <SelectField label="Ancho" value={field.width} onChange={(width) => set({ width })}
          options={[{ value: 'half', label: 'Media columna' }, { value: 'full', label: 'Fila completa' }]} />
      </div>
      {field.type !== 'date' && <TextField label="Texto de ayuda (placeholder)" value={field.placeholder} onChange={(placeholder) => set({ placeholder })} />}
      {field.type === 'select' && optionsField(field.options, (options) => set({ options }))}
      {!field.system && <Switch label="Obligatorio" checked={field.required} onChange={(required) => set({ required })} />}
    </li>
  );
}

function AttributeRow({ attribute, index, total }: { attribute: AttributeDefinition; index: number; total: number }) {
  const { updateAttribute, removeAttribute, moveAttribute } = useCMSController();
  const set = (patch: Partial<AttributeDefinition>) => updateAttribute(attribute.id, patch);
  return (
    <li className="panel space-y-4">
      <div className="flex justify-end">
        <RowActions index={index} total={total} name={attribute.label} onMove={moveAttribute} onDelete={() => removeAttribute(attribute.id)} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Nombre del atributo" value={attribute.label} onChange={(label) => set({ label })} />
        <SelectField label="Tipo" value={attribute.type} onChange={(type) => set({ type })}
          options={[{ value: 'text', label: 'Texto' }, { value: 'number', label: 'Número' }, { value: 'select', label: 'Selector' }]} />
      </div>
      {attribute.type === 'select' && optionsField(attribute.options, (options) => set({ options }))}
    </li>
  );
}

export default function FieldsPage() {
  const { formFields, serviceAttributes, addField, addAttribute } = useCMSController();
  const [tab, setTab] = useState<'form' | 'attributes'>('form');

  return (
    <>
      <PageHeader title="Campos dinámicos" description="Agrega, renombra, reordena o elimina campos del formulario de reservas y atributos de las tarjetas de servicio." />
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {([['form', 'Formulario de reservas'], ['attributes', 'Atributos de servicios']] as const).map(([key, label]) => (
          <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)} className={`rounded-full border px-4 py-1.5 text-xs ${tab === key ? 'border-champagne bg-champagne text-obsidian' : 'border-champagne/25 text-ivory/65'}`}>
            {label}
          </button>
        ))}
        <button type="button" className="btn-gold btn-sm ml-auto" onClick={tab === 'form' ? addField : addAttribute}>
          <Plus className="h-4 w-4" /> {tab === 'form' ? 'Nuevo campo' : 'Nuevo atributo'}
        </button>
      </div>
      <ul className="max-w-4xl space-y-4">
        {tab === 'form'
          ? formFields.map((f, i) => <FormFieldRow key={f.id} field={f} index={i} total={formFields.length} />)
          : serviceAttributes.map((a, i) => <AttributeRow key={a.id} attribute={a} index={i} total={serviceAttributes.length} />)}
      </ul>
      {tab === 'attributes' && <p className="mt-4 text-xs text-ivory/40">El valor de cada atributo se escribe en Contenido → Tarjetas de servicio.</p>}
    </>
  );
}
