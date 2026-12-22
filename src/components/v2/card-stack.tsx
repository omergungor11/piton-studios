'use client';

import { Children, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { REDUCED_MOTION, clamp01, onScrollFrame } from './scroll-frame';

export interface CardStackProps {
  /** Her çocuk bir kart (ör. `<ProjectPanel />`). Kart yüzeyini çocuk belirler. */
  children: ReactNode;
  /** Liste için erişilebilir ad. */
  label?: string;
  className?: string;
}

const STEP = 14;

/**
 * Yığın kartlar (anasayfa Projeler): kartlar yapışkan, her biri bir öncekinden 14px aşağıda durur. Gelen kart
 * 0.94'ten 1'e büyür; arkada kalanlar önce 0.96, sonra 0.92'ye küçülür ve hafifçe kararır.
 * Yalnız transform/opacity, karede bir doğrudan DOM yazımı. Hareket azaltmada ölçek yok, yığın yine yapışkan.
 */
export default function CardStack({ children, label, className }: CardStackProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const cards = Children.toArray(children);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = Array.from(list.children) as HTMLElement[];
    const faces = items.map((li) => li.querySelector<HTMLElement>('.v2-stack__card'));
    const shades = items.map((li) => li.querySelector<HTMLElement>('.v2-stack__shade'));
    const mq = window.matchMedia(REDUCED_MOTION);
    let tops: number[] = [];
    const measure = () => {
      tops = items.map((li) => parseFloat(getComputedStyle(li).top) || 0);
    };
    measure();
    const written = new Map<HTMLElement, string>();
    const write = (el: HTMLElement | null, prop: 'transform' | 'opacity', value: string) => {
      if (!el || written.get(el) === prop + value) return;
      written.set(el, prop + value);
      el.style[prop] = value;
    };

    let lastH = window.innerHeight;
    const update = () => {
      const vh = window.innerHeight;
      if (vh !== lastH) {
        lastH = vh;
        measure();
      }
      if (mq.matches) {
        faces.forEach((f) => write(f, 'transform', 'none'));
        shades.forEach((s) => write(s, 'opacity', '0'));
        return;
      }
      // p: kartın kendi yapışma noktasına ne kadar yaklaştığı (0 = ekranın altında, 1 = yerinde).
      const p = items.map((li, i) => clamp01((vh - li.getBoundingClientRect().top) / Math.max(1, vh - tops[i])));
      for (let i = 0; i < items.length; i++) {
        let depth = 0;
        for (let j = i + 1; j < items.length; j++) depth += p[j];
        const incoming = 0.94 + 0.06 * p[i];
        const behind = 1 - 0.04 * Math.min(depth, 1) - 0.04 * clamp01(depth - 1);
        write(faces[i], 'transform', `scale(${(incoming * behind).toFixed(4)})`);
        write(shades[i], 'opacity', (Math.min(depth, 2) * 0.16).toFixed(3));
      }
    };
    const stop = onScrollFrame(update);
    mq.addEventListener('change', update);
    return () => {
      stop();
      mq.removeEventListener('change', update);
    };
  }, [cards.length]);

  return (
    <ul ref={listRef} className={`v2-stack ${className ?? ''}`.trim()} aria-label={label} style={{ '--v2-stack-step': `${STEP}px` } as CSSProperties}>
      {cards.map((card, i) => (
        <li key={i} className="v2-stack__item" style={{ '--i': i } as CSSProperties}>
          <div className="v2-stack__card">
            {card}
            <span className="v2-stack__shade" aria-hidden="true" />
          </div>
        </li>
      ))}
    </ul>
  );
}
