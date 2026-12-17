'use client';

import { useEffect, useRef, type CSSProperties, type PointerEvent } from 'react';
import { useTranslations } from 'next-intl';
import { REDUCED_MOTION } from './scroll-frame';

export interface LensProps {
  /** Ekran görüntüsü (ör. work.previews.desktop). */
  src: string;
  alt: string;
  /** Sol altta büyük başlık (ör. proje adı). */
  title?: string;
  titleAs?: 'h1' | 'h2' | 'p';
  /** Büyütme oranı. */
  zoom?: number;
  /** Kürenin çapı, sahne genişliğinin oranı. */
  size?: number;
  /** Sahne oranı (CSS aspect-ratio). Dar ekranda otomatik olarak 4/5. */
  aspect?: string;
  /** Ekranın üstündeyse true: görsel öncelikli yüklenir. */
  priority?: boolean;
  className?: string;
}

const REST = { x: 0.64, y: 0.42 };

/**
 * Mercek (mock "Mercek"): site karanlıkta ve gri durur; küre altındaki yeri büyütüp renklendirir.
 * İmleci yumuşak gecikmeyle izler; dokunmatikte yatay sürükleme, boşta yavaş kendiliğinden gezinme.
 * Yalnız transform (küre ve içindeki büyük görsel), döngü yalnız sahne görünürken döner.
 * Hareket azaltmada küre sabit konumda durur.
 */
export default function Lens({ src, alt, title, titleAs = 'h2', zoom = 1.7, size = 0.38, aspect, priority = false, className }: LensProps) {
  const t = useTranslations('v2.kit');
  const stageRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLImageElement>(null);
  const baseRef = useRef<HTMLImageElement>(null);
  const target = useRef({ x: REST.x, y: REST.y, lastInput: -Infinity });
  const TitleTag = titleAs;

  useEffect(() => {
    const stage = stageRef.current;
    const ball = ballRef.current;
    const big = zoomRef.current;
    const base = baseRef.current;
    if (!stage || !ball || !big || !base) return;

    const reduce = window.matchMedia(REDUCED_MOTION);
    let W = 0;
    let H = 0;
    let D = 0;
    let dispW = 0;
    let dispH = 0;
    let offX = 0;
    const pos = { x: REST.x, y: REST.y };

    const measure = () => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      D = ball.offsetWidth;
      const iw = base.naturalWidth || 16;
      const ih = base.naturalHeight || 9;
      // object-fit: cover, object-position: 50% 0 ile aynı eşleme.
      const s = Math.max(W / iw, H / ih);
      dispW = iw * s;
      dispH = ih * s;
      offX = (W - dispW) / 2;
      big.style.width = `${dispW * zoom}px`;
      big.style.height = `${dispH * zoom}px`;
    };

    const paint = () => {
      const px = pos.x * W;
      const py = pos.y * H;
      ball.style.transform = `translate3d(${(px - D / 2).toFixed(1)}px, ${(py - D / 2).toFixed(1)}px, 0)`;
      big.style.transform = `translate3d(${(D / 2 - (px - offX) * zoom).toFixed(1)}px, ${(D / 2 - py * zoom).toFixed(1)}px, 0)`;
    };

    let raf = 0;
    let visible = false;
    let prev = 0;
    const loop = (now: number) => {
      raf = 0;
      const dt = prev ? Math.min(64, now - prev) : 16.7;
      prev = now;
      const idle = now - target.current.lastInput > 2200;
      if (idle) {
        // Boşta: yavaş Lissajous gezinmesi.
        target.current.x = 0.5 + 0.27 * Math.sin(now * 0.00023);
        target.current.y = 0.46 + 0.2 * Math.sin(now * 0.00031 + 1.3);
      }
      const k = 1 - Math.pow(1 - (idle ? 0.035 : 0.12), dt / 16.7);
      pos.x += (target.current.x - pos.x) * k;
      pos.y += (target.current.y - pos.y) * k;
      paint();
      if (visible) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && visible && !reduce.matches) {
        prev = 0;
        raf = requestAnimationFrame(loop);
      }
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const settle = () => {
      measure();
      if (reduce.matches) {
        stop();
        pos.x = REST.x;
        pos.y = REST.y;
      }
      paint();
      start();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(stage);
    const ro = new ResizeObserver(settle);
    ro.observe(stage);
    if (!base.complete) base.addEventListener('load', settle, { once: true });
    reduce.addEventListener('change', settle);
    settle();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      reduce.removeEventListener('change', settle);
      base.removeEventListener('load', settle);
    };
  }, [zoom, src]);

  const onPointer = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' && e.buttons === 0 && e.type === 'pointermove') return;
    const r = e.currentTarget.getBoundingClientRect();
    target.current.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    target.current.y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    target.current.lastInput = performance.now();
  };

  return (
    <div
      ref={stageRef}
      className={`v2-lens ${className ?? ''}`.trim()}
      style={{ '--lens-size': size, ...(aspect ? { '--lens-aspect': aspect } : null) } as CSSProperties}
      onPointerMove={onPointer}
      onPointerDown={onPointer}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- iki katman aynı dosyayı paylaşır (tek indirme) */}
      <img ref={baseRef} className="v2-lens__base" src={src} alt={alt} decoding="async" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
      <div ref={ballRef} className="v2-lens__ball" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={zoomRef} className="v2-lens__zoom" src={src} alt="" decoding="async" loading={priority ? 'eager' : 'lazy'} />
      </div>
      {title ? <TitleTag className="v2-lens__title">{title}</TitleTag> : null}
      <p className="v2-lens__hint v2-label" aria-hidden="true">
        <span className="v2-lens__hint--fine">{t('lensHint')}</span>
        <span className="v2-lens__hint--coarse">{t('lensHintTouch')}</span>
      </p>
    </div>
  );
}
