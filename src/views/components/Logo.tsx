import { Sparkle } from 'lucide-react';

export function Logo({ name, tagline }: { name: string; tagline?: string }) {
  return (
    <span className="flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne/50 text-champagne">
        <Sparkle className="h-4 w-4 fill-current" />
      </span>
      <span className="text-left">
        <span className="block font-display text-2xl leading-none text-ivory">{name}</span>
        {tagline && <span className="mt-0.5 hidden text-[9px] uppercase tracking-[0.3em] text-champagne/80 sm:block">{tagline}</span>}
      </span>
    </span>
  );
}
