'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { clamp01, easeInOut, onScrollFrame } from './scroll-frame';

export interface StackLayer {
  title: string;
  text: string;
}

export interface LayerStackProps {
  /** En üst katman: sitenin görünen yüzü (previews.desktop). */
  image: string;
  imageAlt: string;
  /** Alttaki katmanlar, yukarıdan aşağı (ör. Arayüz, İş mantığı, Altyapı). Yalnız doğrulanmış vaka metninden. */
  layers: StackLayer[];
  /** Sağ sütun: başlık ve kısa metin. */
  children?: ReactNode;
  className?: string;
}

/** Dar ekran ya da hareket azaltma: katmanlar düz, okunur bir liste. */
const FLAT = '(max-width: 899px), (prefers-reduced-motion: reduce)';

/**
 * "Katmanlar": site kaydırmayla 3B katmanlarına ayrılır (görünen yüz, arayüz, iş mantığı, altyapı).
 * Sabitlenen bölüm; yalnız transform, karede bir doğrudan DOM yazımı. Katman metinleri her durumda aynı
 * `<ol>` içinde gerçek metin; düz modda aynı liste alt alta durur.
 */
export default function LayerStack({ image, imageAlt, layers, children, className }: LayerStackProps) {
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
      // Dikey taşmayı önlemek için aralık ekran yüksekliğiyle de sınırlı (900 px yükseklikte ~130 px).
      const spread = Math.min(170, stack.offsetWidth * 0.26, window.innerHeight * 0.145);
      stack.style.transform = `rotateX(${(52 * e).toFixed(2)}deg) rotateZ(${(-32 * e).toFixed(2)}deg)`;
      items.forEach((el, i) => {
        // +1px: kapalıyken de görünen yüz en üstte kalsın (eşit z'de DOM sırası boyardı).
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
            <li className="v2-layers__layer v2-layers__layer--image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={imageAlt} loading="lazy" decoding="async" />
            </li>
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
