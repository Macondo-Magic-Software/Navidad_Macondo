import { CircleOff, Snowflake, Sparkles, Stars } from 'lucide-react';
import { useAnimationController } from '../../controllers/useAnimationController';
import type { AnimationMode } from '../../models/types';
import { ChristmasCanvas } from '../components/ChristmasCanvas';
import { PageHeader, Switch } from './ui';

const MODES: { id: AnimationMode; label: string; icon: typeof Snowflake }[] = [
  { id: 'snow', label: 'Nieve suave', icon: Snowflake },
  { id: 'gold', label: 'Polvo de estrellas dorado', icon: Stars },
  { id: 'mixed', label: 'Mixto', icon: Sparkles },
  { id: 'off', label: 'Desactivado', icon: CircleOff },
];

function Slider({ label, value, min, max, step, display, onChange }: {
  label: string; value: number; min: number; max: number; step: number; display: string; onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <span className="label flex justify-between"><span>{label}</span><span className="text-champagne">{display}</span></span>
      <input type="range" className="w-full accent-champagne" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export default function AnimationsPage() {
  const { settings, update } = useAnimationController();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <>
      <PageHeader title="Control de animaciones" description="Los cambios se aplican en tiempo real en la vista previa y en el sitio público." />
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <div className="panel space-y-6">
          <div className="grid grid-cols-2 gap-3">
            {MODES.map(({ id, label, icon: Icon }) => (
              <button key={id} type="button" aria-pressed={settings.mode === id} onClick={() => update({ mode: id })} className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-center text-xs ${settings.mode === id ? 'border-champagne bg-champagne/15 text-champagne' : 'border-champagne/20 text-ivory/60'}`}>
                <Icon className="h-6 w-6" /> {label}
              </button>
            ))}
          </div>
          <Slider label="Cantidad de partículas" min={20} max={400} step={10} value={settings.count} display={String(settings.count)} onChange={(count) => update({ count })} />
          <Slider label="Velocidad" min={0.2} max={3} step={0.1} value={settings.speed} display={`${settings.speed.toFixed(1)}×`} onChange={(speed) => update({ speed })} />
          <Slider label="Intensidad del brillo" min={0} max={1} step={0.05} value={settings.glow} display={`${Math.round(settings.glow * 100)}%`} onChange={(glow) => update({ glow })} />
          <div className="space-y-4">
            <Switch label="Guirnalda de luces" checked={settings.garland} onChange={(garland) => update({ garland })} />
            <Switch label="Destellos al pasar el cursor" checked={settings.hoverSparkles} onChange={(hoverSparkles) => update({ hoverSparkles })} />
            <Switch label="Respetar «reducir movimiento» del sistema" checked={settings.respectReducedMotion} onChange={(respectReducedMotion) => update({ respectReducedMotion })} />
          </div>
          {reducedMotion && settings.respectReducedMotion && (
            <p role="status" className="rounded-lg border border-champagne/30 p-3 text-xs text-champagne">
              Tu sistema pide reducir el movimiento, por eso el efecto está en pausa. Desactiva la última opción para verlo.
            </p>
          )}
        </div>
        <div className="relative h-[480px] overflow-hidden rounded-2xl border border-champagne/25 bg-gradient-to-b from-obsidian to-forest xl:sticky xl:top-8">
          <ChristmasCanvas settings={settings} contained />
          <div className="absolute inset-x-0 bottom-10 flex flex-col items-center gap-3">
            <p className="font-display text-3xl">Vista previa</p>
            <button type="button" className="btn-ghost btn-sm" data-sparkle>Pasa el cursor aquí</button>
          </div>
        </div>
      </div>
    </>
  );
}
