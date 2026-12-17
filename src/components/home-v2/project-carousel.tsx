'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';

export interface CarouselProject {
  slug: string;
  title: string;
  meta: string;
  image: string;
  href: string;
}

/** Ortadan bu kadar uzağa kadar çizilir ve görüntüsü yüklenir. */
const REACH = 3;
const DRAG_START_PX = 6;
const pad = (n: number) => String(n).padStart(2, '0');
const wrap = (i: number, n: number) => ((i % n) + n) % n;

const ARROW = (
  <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true">
    <path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

/**
 * Proje sayfasının sonundaki seçki: kartlar ziyaretçinin çevresinde kavis yapar (yandakiler yaklaşır), sonsuz döner.
 * Sürükleme, yatay tekerlek, ok tuşları ve düğmeler; dikey kaydırma sayfada kalır. Kartlar gerçek bağlantıdır.
 */
export default function ProjectCarousel({ items, allHref }: { items: CarouselProject[]; allHref: string }) {
  const n = items.length;
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const move = useRef({ pos: -1.6, target: 0, dragging: false, moved: false, pointer: -1, startX: 0, startTarget: 0, speed: 0, lastX: 0, lastT: 0 });
  const [active, setActive] = useState(0);

  const step = useCallback((by: number) => {
    const m = move.current;
    m.target = Math.round(m.target) + by;
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const m = move.current;
    const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || !!el.closest('.hv2.reduce-motion');
    let raf = 0;
    let last = 0;
    let width = 0;
    let shown = -1;

    const measure = () => {
      width = cards.current[0]?.offsetWidth ?? 0;
    };
    const draw = () => {
      const spread = width * 1.06;
      const radius = Math.max(el.clientWidth * 1.15, spread * 2.4);
      for (let i = 0; i < n; i++) {
        const card = cards.current[i];
        if (!card) continue;
        let d = wrap(i - m.pos, n);
        if (d > n / 2) d -= n;
        const far = Math.abs(d);
        if (far > REACH) {
          card.style.visibility = 'hidden';
          continue;
        }
        const angle = (d * spread) / radius;
        card.style.visibility = 'visible';
        card.style.transform = `translate3d(${(Math.sin(angle) * radius).toFixed(1)}px,0,${((1 - Math.cos(angle)) * radius).toFixed(1)}px) rotateY(${(-angle).toFixed(4)}rad)`;
        card.style.setProperty('--dim', Math.min(0.72, far * 0.5).toFixed(3));
      }
      const now = wrap(Math.round(m.pos), n);
      if (now !== shown) {
        shown = now;
        setActive(now);
      }
    };
    const frame = (time: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (time - last) / 1000 || 0.016);
      last = time;
      const gap = m.target - m.pos;
      if (Math.abs(gap) < 0.0005 && shown !== -1) return;
      m.pos = still() ? m.target : m.pos + gap * (1 - Math.exp(-dt * (m.dragging ? 18 : 5.5)));
      draw();
    };

    const size = new ResizeObserver(() => {
      measure();
      draw();
    });
    size.observe(el);
    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(frame);
    }, { threshold: 0.15 });
    view.observe(el);

    // Yatay tekerlek / trackpad: şerit döner; dikey hareket sayfanın.
    let settle = 0;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      event.stopPropagation();
      m.target += event.deltaX / Math.max(1, width);
      window.clearTimeout(settle);
      settle = window.setTimeout(() => (m.target = Math.round(m.target)), 140);
    };
    el.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      size.disconnect();
      view.disconnect();
      el.removeEventListener('wheel', onWheel);
    };
  }, [n]);

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0) return;
    Object.assign(move.current, { pointer: event.pointerId, moved: false, startX: event.clientX, startTarget: move.current.target, lastX: event.clientX, lastT: event.timeStamp, speed: 0 });
  };
  const onPointerMove = (event: PointerEvent) => {
    const m = move.current;
    if (event.pointerId !== m.pointer) return;
    const dx = event.clientX - m.startX;
    if (!m.dragging) {
      if (Math.abs(dx) < DRAG_START_PX) return;
      m.dragging = m.moved = true;
      stage.current?.setPointerCapture(event.pointerId);
      stage.current?.classList.add('is-dragging');
    }
    const width = cards.current[0]?.offsetWidth || 1;
    m.speed = (event.clientX - m.lastX) / Math.max(1, event.timeStamp - m.lastT);
    m.lastX = event.clientX;
    m.lastT = event.timeStamp;
    m.target = m.startTarget - dx / width;
  };
  const onPointerEnd = (event: PointerEvent) => {
    const m = move.current;
    if (event.pointerId !== m.pointer) return;
    m.pointer = -1;
    if (!m.dragging) return;
    m.dragging = false;
    stage.current?.classList.remove('is-dragging');
    m.target = Math.round(m.target - Math.max(-2, Math.min(2, m.speed * 0.9)));
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1);
  };

  const current = items[active];
  return (
    <div className="carousel" role="group" aria-roledescription="carousel" aria-label="Diğer projeler" onKeyDown={onKeyDown}>
      <div
        ref={stage}
        className="carousel__stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClickCapture={(event) => {
          // Sürükleyip bırakmak tıklama sayılmaz.
          if (move.current.moved) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        onDragStart={(event) => event.preventDefault()}
      >
        <ul className="carousel__list">
          {items.map((item, i) => {
            const d = wrap(i - active, n);
            const near = Math.min(d, n - d) <= REACH + 1;
            return (
              <li key={item.slug} className="carousel__item" ref={(node) => void (cards.current[i] = node)}>
                <a href={item.href} className="carousel__link" tabIndex={i === active ? 0 : -1} aria-label={`${item.title}, ${item.meta}`}>
                  {near && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.image} alt="" width={1440} height={810} loading="lazy" decoding="async" draggable={false} />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="carousel__bar">
        <div>
          <p className="carousel__meta">{current.meta}</p>
          <h2 className="carousel__title" aria-live="polite">
            <a key={current.slug} href={current.href} tabIndex={-1}>{current.title}</a>
          </h2>
        </div>
        <div className="carousel__controls">
          <span className="carousel__count">{pad(active + 1)} / {pad(n)}</span>
          <button type="button" className="carousel__button" aria-label="Önceki proje" onClick={() => step(-1)}>{ARROW}</button>
          <button type="button" className="carousel__button" aria-label="Sonraki proje" onClick={() => step(1)}>{ARROW}</button>
        </div>
      </div>
      <p>
        <a href={allHref} className="text-link carousel__all">Tüm projeler</a>
      </p>
    </div>
  );
}
