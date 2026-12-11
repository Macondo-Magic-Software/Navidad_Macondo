import { useEffect, useRef } from 'react';
import type { AnimationSettings } from '../../models/types';

type Kind = 'snow' | 'bokeh' | 'star';
interface Particle { kind: Kind; x: number; y: number; size: number; vy: number; drift: number; phase: number; alpha: number }
interface Spark { x: number; y: number; vx: number; vy: number; life: number; size: number }

const TAU = Math.PI * 2;
const rand = (min: number, max: number) => min + Math.random() * (max - min);

/** Pre-renderiza un destello radial para no recrear gradientes en cada fotograma. */
function makeSprite(inner: string, outer: string, core = 0): HTMLCanvasElement {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 64;
  const ctx = sprite.getContext('2d')!;
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, inner);
  if (core) gradient.addColorStop(core, inner);
  gradient.addColorStop(1, outer);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  return sprite;
}

function makeStar(): HTMLCanvasElement {
  const sprite = makeSprite('rgba(255,236,170,0.55)', 'rgba(212,175,55,0)');
  const ctx = sprite.getContext('2d')!;
  ctx.fillStyle = '#FFF3C4';
  ctx.beginPath();
  ctx.moveTo(32, 4);
  ctx.quadraticCurveTo(34, 30, 60, 32);
  ctx.quadraticCurveTo(34, 34, 32, 60);
  ctx.quadraticCurveTo(30, 34, 4, 32);
  ctx.quadraticCurveTo(30, 30, 32, 4);
  ctx.fill();
  return sprite;
}

function createParticle(kind: Kind, width: number, height: number): Particle {
  const base = { kind, x: rand(0, width), y: rand(0, height), phase: rand(0, TAU) };
  if (kind === 'snow') {
    const size = rand(2, 7);
    return { ...base, size, vy: 14 + size * 7, drift: rand(8, 28), alpha: rand(0.35, 0.95) };
  }
  if (kind === 'bokeh') return { ...base, size: rand(14, 54), vy: rand(-9, -2), drift: rand(4, 16), alpha: rand(0.1, 0.38) };
  return { ...base, size: rand(5, 15), vy: rand(4, 18), drift: rand(2, 10), alpha: rand(0.4, 1) };
}

function kindFor(mode: AnimationSettings['mode'], index: number): Kind {
  const gold: Kind = index % 4 === 0 ? 'bokeh' : 'star';
  if (mode === 'snow') return 'snow';
  if (mode === 'gold') return gold;
  return index % 2 === 0 ? 'snow' : gold;
}

const BULB_COLORS = ['#FFE7A3', '#D4AF37', '#FFF6DC', '#C23A50'];

interface Props {
  settings: AnimationSettings;
  /** `true`: se dibuja dentro de su contenedor (vista previa) en lugar de toda la ventana. */
  contained?: boolean;
}

export function ChristmasCanvas({ settings, contained = false }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Los sliders actualizan la ref sin reiniciar el bucle de animación.
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sprites: Record<Kind, HTMLCanvasElement> = {
      snow: makeSprite('rgba(255,255,255,1)', 'rgba(255,255,255,0)', 0.35),
      bokeh: makeSprite('rgba(228,190,80,0.85)', 'rgba(212,175,55,0)', 0.45),
      star: makeStar(),
    };
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let sparks: Spark[] = [];
    let signature = '';
    let frame = 0;
    let last = performance.now();
    let lastSpark = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = contained ? canvas.clientWidth : window.innerWidth;
      height = contained ? canvas.clientHeight : window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      signature = '';
    };

    const syncParticles = (s: AnimationSettings) => {
      const areaFactor = Math.min(1, Math.max(0.3, (width * height) / (1280 * 720)));
      const count = s.mode === 'off' ? 0 : Math.round(s.count * areaFactor);
      const next = `${s.mode}:${count}`;
      if (next === signature) return;
      signature = next;
      particles = Array.from({ length: count }, (_, i) => createParticle(kindFor(s.mode, i), width, height));
    };

    const drawGarland = (time: number, glow: number) => {
      const span = Math.max(180, width / Math.ceil(width / 260));
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(212,175,55,0.35)';
      for (let start = 0, arc = 0; start < width; start += span, arc++) {
        ctx.beginPath();
        ctx.moveTo(start, 0);
        ctx.quadraticCurveTo(start + span / 2, 44, start + span, 0);
        ctx.stroke();
        for (let i = 1; i < 8; i++) {
          const t = i / 8;
          const x = start + span * t;
          const y = 2 * (1 - t) * t * 44 + 3;
          const color = BULB_COLORS[(arc + i) % BULB_COLORS.length];
          const twinkle = 0.65 + 0.35 * Math.sin(time * 2 + arc * 1.7 + i * 2.3);
          ctx.globalAlpha = twinkle * glow * 0.8;
          ctx.drawImage(sprites.bokeh, x - 9, y - 9, 18, 18);
          ctx.globalAlpha = 0.55 + twinkle * 0.45;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x, y, 2.2, 0, TAU);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const render = (now: number) => {
      frame = requestAnimationFrame(render);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = settingsRef.current;
      const time = now / 1000;
      ctx.clearRect(0, 0, width, height);
      if (s.respectReducedMotion && motionQuery.matches) return;

      syncParticles(s);
      for (const p of particles) {
        p.y += p.vy * s.speed * dt;
        p.x += Math.sin(time * 0.8 * s.speed + p.phase) * p.drift * dt;
        if (p.y - p.size > height) { p.y = -p.size; p.x = rand(0, width); }
        if (p.y + p.size < 0) { p.y = height + p.size; p.x = rand(0, width); }
        if (p.x < -p.size) p.x = width + p.size;
        if (p.x > width + p.size) p.x = -p.size;

        const shimmer = p.kind === 'snow' ? 1 : 0.55 + 0.45 * Math.sin(time * 2.2 + p.phase);
        ctx.globalCompositeOperation = p.kind === 'snow' ? 'source-over' : 'lighter';
        ctx.globalAlpha = p.alpha * shimmer * (p.kind === 'snow' ? 0.75 + s.glow * 0.25 : 0.3 + s.glow * 0.7);
        const d = p.size * (p.kind === 'snow' ? 1.6 : 1.4);
        ctx.drawImage(sprites[p.kind], p.x - d / 2, p.y - d / 2, d, d);
      }

      ctx.globalCompositeOperation = 'lighter';
      sparks = sparks.filter((k) => k.life > 0);
      for (const k of sparks) {
        k.life -= dt * 1.4;
        k.x += k.vx * dt;
        k.y += k.vy * dt;
        k.vy += 40 * dt;
        ctx.globalAlpha = Math.max(0, k.life);
        ctx.drawImage(sprites.star, k.x - k.size / 2, k.y - k.size / 2, k.size, k.size);
      }

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      if (s.garland) drawGarland(time, s.glow);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!settingsRef.current.hoverSparkles || event.pointerType === 'touch') return;
      const target = event.target as Element | null;
      if (!target?.closest?.('a, button, [data-sparkle]')) return;
      const now = performance.now();
      if (now - lastSpark < 70 || sparks.length > 60) return;
      lastSpark = now;
      const bounds = canvas.getBoundingClientRect();
      for (let i = 0; i < 2; i++) {
        sparks.push({
          x: event.clientX - bounds.left + rand(-14, 14), y: event.clientY - bounds.top + rand(-14, 14),
          vx: rand(-25, 25), vy: rand(-45, 5), life: 1, size: rand(8, 18),
        });
      }
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(contained ? canvas : document.documentElement);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [contained]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none inset-0 h-full w-full ${contained ? 'absolute' : 'fixed z-40'}`}
    />
  );
}
