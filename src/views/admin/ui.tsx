import { ArrowDown, ArrowUp, Trash2, Upload } from 'lucide-react';
import { useId, useRef, useState, type DragEvent, type ReactNode } from 'react';

export function PageHeader({ title, description, actions }: { title: string; description: string; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-4xl">{title}</h1>
        <p className="mt-1 max-w-2xl text-sm text-ivory/55">{description}</p>
      </div>
      {actions}
    </div>
  );
}

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  placeholder?: string;
  hint?: string;
  rows?: number;
}

export function TextField({ label, value, onChange, multiline, placeholder, hint, rows = 4 }: TextFieldProps) {
  const id = useId();
  const props = { id, value, placeholder, className: 'input', onChange: (e: { target: { value: string } }) => onChange(e.target.value) };
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      {multiline ? <textarea {...props} rows={rows} /> : <input {...props} />}
      {hint && <p className="mt-1 text-xs text-ivory/40">{hint}</p>}
    </div>
  );
}

export function SelectField<T extends string>({ label, value, options, onChange, disabled }: {
  label: string; value: T; options: { value: T; label: string }[]; onChange: (value: T) => void; disabled?: boolean;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <select id={id} className="input" value={value} disabled={disabled} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

export function Switch({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex items-center gap-3 text-sm text-ivory/80">
      <span className={`relative h-6 w-11 shrink-0 rounded-full transition ${checked ? 'bg-champagne' : 'bg-ivory/15'}`}>
        <span className={`absolute top-1 h-4 w-4 rounded-full bg-obsidian transition-all ${checked ? 'left-6' : 'left-1'}`} />
      </span>
      {label}
    </button>
  );
}

export function RowActions({ index, total, onMove, onDelete, name }: {
  index: number; total: number; name: string; onMove: (from: number, to: number) => void; onDelete?: () => void;
}) {
  return (
    <div className="flex gap-1.5">
      <button type="button" className="icon-btn" disabled={index === 0} onClick={() => onMove(index, index - 1)} aria-label={`Subir ${name}`}><ArrowUp className="h-4 w-4" /></button>
      <button type="button" className="icon-btn" disabled={index === total - 1} onClick={() => onMove(index, index + 1)} aria-label={`Bajar ${name}`}><ArrowDown className="h-4 w-4" /></button>
      {onDelete && (
        <button type="button" className="icon-btn hover:!border-crimson-light hover:!text-crimson-light" onClick={() => window.confirm(`¿Eliminar "${name}"?`) && onDelete()} aria-label={`Eliminar ${name}`}>
          <Trash2 className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

/** Zona de arrastrar y soltar archivos de imagen desde el computador. */
export function ImageDropzone({ onFiles, multiple = false, label }: {
  onFiles: (files: File[]) => Promise<unknown> | void; multiple?: boolean; label: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);

  const handle = async (list: FileList | null) => {
    const files = Array.from(list ?? []);
    if (!files.length || busy) return;
    setBusy(true);
    try {
      await onFiles(multiple ? files : files.slice(0, 1));
    } finally {
      setBusy(false);
      if (input.current) input.current.value = '';
    }
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    void handle(e.dataTransfer.files);
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={onDrop}
      className={`rounded-xl border border-dashed text-center transition ${over ? 'border-champagne bg-champagne/10' : 'border-champagne/30'}`}
    >
      <button type="button" onClick={() => input.current?.click()} disabled={busy} className="flex w-full flex-col items-center gap-2 px-4 py-5 text-sm text-ivory/65">
        <Upload className="h-5 w-5 text-champagne" />
        {busy ? 'Optimizando…' : label}
      </button>
      <input ref={input} type="file" accept="image/*" multiple={multiple} hidden onChange={(e) => void handle(e.target.files)} />
    </div>
  );
}
