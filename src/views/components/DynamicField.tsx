import { CATEGORY_IDS, type FieldDefinition, type SiteContent } from '../../models/types';
import { formatCOP, todayISO, toLines } from '../../models/utils';

interface Props {
  field: FieldDefinition;
  categories: SiteContent['categories'];
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

/** Renderiza cualquier campo configurado desde el panel administrador. */
export function DynamicField({ field, categories, value, error, onChange }: Props) {
  const id = `field-${field.id}`;
  const common = {
    id,
    name: field.id,
    value,
    'aria-invalid': Boolean(error),
    'aria-required': field.required,
    'aria-describedby': error ? `${id}-error` : undefined,
    className: `input ${error ? '!border-crimson-light' : ''}`,
  };

  let control;
  if (field.type === 'textarea') {
    control = <textarea {...common} rows={4} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} />;
  } else if (field.type === 'select' || field.type === 'category') {
    const options = field.type === 'category'
      ? CATEGORY_IDS.map((c) => ({ value: c as string, label: categories[c] }))
      : toLines(field.options.join('\n')).map((o) => ({ value: o, label: o }));
    control = (
      <select {...common} onChange={(e) => onChange(e.target.value)}>
        <option value="">{field.placeholder || 'Selecciona una opción'}</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    );
  } else {
    const numeric = field.type === 'budget' || field.type === 'number';
    control = (
      <input
        {...common}
        type={numeric ? 'number' : field.type}
        min={numeric ? 0 : field.type === 'date' ? todayISO() : undefined}
        placeholder={field.placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  }

  return (
    <div className={field.width === 'full' ? 'sm:col-span-2' : ''}>
      <label htmlFor={id} className="label">
        {field.label} {field.required && <span className="text-champagne">*</span>}
      </label>
      {control}
      {field.type === 'budget' && value && <p className="mt-1 text-xs text-champagne/80">{formatCOP(value)}</p>}
      {error && <p id={`${id}-error`} className="mt-1 text-xs text-crimson-light">{error}</p>}
    </div>
  );
}
