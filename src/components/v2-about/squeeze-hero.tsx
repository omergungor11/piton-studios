'use client';

import { useEffect, useRef } from 'react';
import { REDUCED_MOTION, clamp01, onScrollFrame } from '@/components/v2/scroll-frame';

/**
 * Hakkımızda açılışı: dünyayı sıkan piton, kaydırmayla ilerler; soldaki cümle aynı anda kısalır.
 *
 * Video yerine kare dizisi + canvas: iOS Safari'de `currentTime` ile video sarmak takılıyor (önyükleme yapmıyor,
 * ara kareye atlarken bekliyor). Kareler public/v2/about/squeeze altında, kaynak videodan türetildi
 * (masaüstü 60 kare 640 px ≈ 2,7 MB, mobil 45 kare 400 px ≈ 1 MB). İlk kare <img> olarak hemen görünür;
 * kalan kareler ilk kaydırmada iner, önce seyrek sonra sık (iner inmez yakın kare çizilir).
 * Hareket azaltmada sabitleme yok, son kare ve cümlenin son hâli (picture media sorgusu + CSS).
 */

const BASE = '/v2/about/squeeze';
const SETS = { d: { count: 60 }, m: { count: 45 } } as const;
type SetKey = keyof typeof SETS;

const frameUrl = (set: SetKey, i: number) => `${BASE}/${set}/${String(i).padStart(2, '0')}.webp`;

/** Önce her 8. kare, sonra 4., 2., 1.: kısa sürede bütün aralık kaba çözünürlükte hazır olur. */
function loadOrder(count: number) {
  const seen = new Set<number>();
  const out: number[] = [];
  for (const step of [8, 4, 2, 1]) {
    for (let i = 0; i < count; i += step) {
      if (!seen.has(i)) {
        seen.add(i);
        out.push(i);
      }
    }
  }
  if (!seen.has(count - 1)) out.splice(1, 0, count - 1);
  return out;
}

export interface SqueezeHeroProps {
  states: string[];
  summary: string;
  label: string;
}

export default function SqueezeHero({ states, summary, label }: SqueezeHeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const globeRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lineRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const globe = globeRef.current;
    const canvas = canvasRef.current;
    const line = lineRef.current;
    if (!root || !globe || !canvas || !line) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia(REDUCED_MOTION);
    const spans = Array.from(line.children) as HTMLElement[];

    const set: SetKey = window.matchMedia('(max-width: 899px)').matches ? 'm' : 'd';
    const count = SETS[set].count;
    const frames: (HTMLImageElement | null)[] = new Array(count).fill(null);
    let loading = false;
    let target = 0;
    let drawn = -1;
    let state = -1;

    const sizeCanvas = () => {
      const css = globe.clientWidth;
      const res = set === 'd' ? 640 : 400;
      const px = Math.round(Math.min(res, css * (window.devicePixelRatio || 1)));
      if (canvas.width !== px) {
        canvas.width = px;
        canvas.height = px;
        drawn = -1;
      }
    };

    const nearest = (i: number) => {
      for (let d = 0; d < count; d++) {
        const a = frames[i - d];
        if (a) return a;
        const b = frames[i + d];
        if (b) return b;
      }
      return null;
    };

    // Ara konumda iki komşu kare üst üste karışır: 60 karede bile adım hissedilmesin.
    const draw = () => {
      const f = target * (count - 1);
      const i = Math.floor(f);
      const key = Math.round(f * 8);
      if (key === drawn) return;
      const a = frames[i] ?? nearest(i);
      if (!a) return;
      const W = canvas.width;
      ctx.globalAlpha = 1;
      ctx.drawImage(a, 0, 0, W, W);
      const b = frames[i + 1];
      const frac = f - i;
      if (b && frames[i] && frac > 0.02) {
        ctx.globalAlpha = frac;
        ctx.drawImage(b, 0, 0, W, W);
      }
      drawn = frames[i] && (!frac || b) ? key : -1;
      globe.dataset.ready = '';
    };

    const startLoading = () => {
      if (loading || reduce.matches) return;
      loading = true;
      const queue = loadOrder(count);
      let active = 0;
      const next = () => {
        while (active < 4 && queue.length) {
          const idx = queue.shift() as number;
          active++;
          const img = new Image();
          img.decoding = 'async';
          img.src = frameUrl(set, idx);
          img
            .decode()
            .then(() => {
              frames[idx] = img;
              drawn = -1;
              draw();
            })
            .catch(() => {})
            .finally(() => {
              active--;
              next();
            });
        }
      };
      next();
    };

    const setState = (s: number) => {
      if (s === state) return;
      state = s;
      spans.forEach((el, i) => {
        if (i === s) el.dataset.on = '';
        else delete el.dataset.on;
      });
    };

    const update = () => {
      if (reduce.matches) {
        setState(states.length - 1);
        return;
      }
      const r = root.getBoundingClientRect();
      const range = Math.max(1, r.height - window.innerHeight);
      const p = clamp01(-r.top / range);
      if (p > 0) startLoading();
      // Sarma son %10'da durur: "Yayında" ekranda bir süre kalsın.
      target = clamp01(p / 0.9);
      setState(Math.min(states.length - 1, Math.floor(clamp01(p / 0.82) * states.length)));
      draw();
    };

    const onResize = () => {
      sizeCanvas();
      update();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(globe);
    sizeCanvas();
    const stop = onScrollFrame(update);
    // Kullanıcı kaydırmadan önce ilk dokunuşta/tekerlekte de yüklemeye başla (ilk karede gecikme olmasın).
    const early = () => startLoading();
    window.addEventListener('wheel', early, { once: true, passive: true });
    window.addEventListener('touchstart', early, { once: true, passive: true });
    window.addEventListener('keydown', early, { once: true });
    reduce.addEventListener('change', update);
    return () => {
      stop();
      ro.disconnect();
      window.removeEventListener('wheel', early);
      window.removeEventListener('touchstart', early);
      window.removeEventListener('keydown', early);
      reduce.removeEventListener('change', update);
    };
  }, [states.length]);

  const last = states.length - 1;
  return (
    <section ref={rootRef} className="v2-about-squeeze" data-v2-surface="dark" data-v2-section={label}>
      <div className="v2-about-squeeze__pin">
        <div ref={globeRef} className="v2-about-squeeze__globe" aria-hidden="true">
          <picture>
            <source media="(prefers-reduced-motion: reduce) and (max-width: 899px)" srcSet={frameUrl('m', SETS.m.count - 1)} />
            <source media="(prefers-reduced-motion: reduce)" srcSet={frameUrl('d', SETS.d.count - 1)} />
            <source media="(max-width: 899px)" srcSet={frameUrl('m', 0)} />
            <img src={frameUrl('d', 0)} alt="" width={640} height={640} fetchPriority="high" decoding="async" />
          </picture>
          <canvas ref={canvasRef} width={1} height={1} />
        </div>
        <p ref={lineRef} className="v2-about-squeeze__line" aria-hidden="true">
          {states.map((s, i) => (
            <span key={i} data-last={i === last ? '' : undefined} {...(i === 0 ? { 'data-on': '' } : null)}>
              {s}
            </span>
          ))}
        </p>
        <p className="v2-visually-hidden">{summary}</p>
      </div>
    </section>
  );
}
