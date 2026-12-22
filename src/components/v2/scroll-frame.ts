'use client';

import { useSyncExternalStore } from 'react';

type FrameCallback = () => void;

const subscribers = new Set<FrameCallback>();
let raf = 0;
let bound = false;

function tick() {
  raf = 0;
  subscribers.forEach((cb) => cb());
}

function schedule() {
  if (!raf) raf = requestAnimationFrame(tick);
}

/**
 * Kaydırma ve yeniden boyutlanmada karede en çok bir kez çağrılır (tek paylaşılan dinleyici).
 * Lenis pencerenin kendi kaydırmasını sürdüğü için her yumuşak kaydırma karesi de buraya düşer.
 * Geri çağrılar DOM'a doğrudan yazar (transform/opacity, data-*); React state'i her karede güncellenmez.
 */
export function onScrollFrame(cb: FrameCallback): () => void {
  subscribers.add(cb);
  if (!bound) {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    bound = true;
  }
  schedule();
  return () => {
    subscribers.delete(cb);
    if (!subscribers.size && bound) {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(raf);
      raf = 0;
      bound = false;
    }
  };
}

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Ekranda hareket eden öğeler için yumuşak giriş-çıkış (homepage --ease-in-out'a yakın, kaydırmaya bağlı). */
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/** SSR'da false döner; istemcide medya sorgusunu izler. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}
