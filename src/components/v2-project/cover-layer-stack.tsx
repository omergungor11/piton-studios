'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { clamp01, easeInOut, onScrollFrame } from '@/components/v2/scroll-frame';
import type { StackLayer } from '@/components/v2/layer-stack';

interface Props {
  /** En üst katman: ekran görüntüsü olmayan projede tipografik kapak (ProjectThumb). */
  cover: ReactNode;
  layers: StackLayer[];
  children?: ReactNode;
  className?: string;
}

const FLAT = '(max-width: 899px), (prefers-reduced-motion: reduce)';

/**
 * Kit LayerStack'in ekran görüntüsü olmayan projeler için eşi: üst katman <img> yerine herhangi bir düğüm.
 * Hareket ve sınıflar kit'le aynı (v2-layers__*); kit'e `cover` prop'u eklenirse bu dosya silinebilir.
 */
export default function CoverLayerStack({ cover, layers, children, className }: Props) {
  const t = useTranslations('v2.kit');
  const rootRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stack = stackRef.current;
    if (!root || !stack) return;
    const items = Array.from(stack.children) as HTMLElement[];
    const flat = window.matchMedia(FLAT);
    const mid = (items.length - 1) / 2;
    let last = -1;

    const update = () => {
      if (flat.matches) {
        if (last !== -2) {
          stack.style.transform = '';
          items.forEach((el) => (el.style.transform = ''));
          last = -2;
        }
        return;
      }
      const r = root.getBoundingClientRect();
      const p = clamp01(-r.top / Math.max(1, r.height - window.innerHeight));
      const e = easeInOut(clamp01((p - 0.08) / 0.6));
      if (Math.abs(e - last) < 0.0005) return;
      last = e;
      const spread = Math.min(170, stack.offsetWidth * 0.26, window.innerHeight * 0.145);
      stack.style.transform = `rotateX(${(52 * e).toFixed(2)}deg) rotateZ(${(-32 * e).toFixed(2)}deg)`;
      items.forEach((el, i) => {
        el.style.transform = `translateZ(${((mid - i) * (spread * e + 1)).toFixed(1)}px)`;
      });
    };

    const stop = onScrollFrame(update);
    const onChange = () => {
      last = -1;
      update();
    };
    flat.addEventListener('change', onChange);
    return () => {
      stop();
      flat.removeEventListener('change', onChange);
    };
  }, [layers.length]);

  return (
    <div ref={rootRef} className={`v2-layers ${className ?? ''}`.trim()}>
      <div className="v2-layers__pin">
        <div className="v2-layers__scene">
          <ol ref={stackRef} className="v2-layers__stack" aria-label={t('layers')} style={{ '--n': layers.length + 1 } as CSSProperties}>
            <li className="v2-layers__layer v2-layers__layer--image">{cover}</li>
            {layers.map((layer) => (
              <li key={layer.title} className="v2-layers__layer">
                <strong>{layer.title}</strong>
                <span>{layer.text}</span>
              </li>
            ))}
          </ol>
        </div>
        {children ? <div className="v2-layers__copy">{children}</div> : null}
      </div>
    </div>
  );
}
