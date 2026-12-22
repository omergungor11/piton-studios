'use client';

import { useEffect, useRef } from 'react';

export interface RiverProject {
  slug: string;
  title: string;
  kind: string;
  href: string;
}

/** Bir kartın kavise oturtulduğu dilim sayısı; telefonda daha az. */
const SLICES = 40;
const SLICES_LOW = 16;
const FLOW = 42; // px/sn
const DRAG_START_PX = 6;

/**
 * Proje nehri: gerçek ekran görüntüleri kavisli bir şeritte kendiliğinden akar. Sayfa kaydırması hızlandırır, sürükleyince
 * döner, imleç üstündeyken yavaşlar; tıklayınca proje açılır. Tuval dekoratiftir, erişilebilir yol "Tüm projeler" bağlantısı.
 */
export default function ProjectRiver({ items }: { items: RiverProject[] }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const label = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    const tag = label.current;
    const ctx = cv?.getContext('2d');
    if (!el || !cv || !tag || !ctx) return;
    const [name, kind] = tag.children as unknown as [HTMLElement, HTMLElement];
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const still = () => media.matches || !!el.closest('.hv2.reduce-motion');
    const low = window.matchMedia('(pointer: coarse), (max-width: 768px)').matches;
    const slices = low ? SLICES_LOW : SLICES;
    const images: { image: HTMLImageElement; ready: boolean }[] = [];
    let loading = 0;
    // Yalnız çözülmüş görsel çizilir (ilk çizimde senkron çözme donduruyor); aynı anda birkaç tane iner.
    const load = (i: number) => {
      if (images[i] || loading >= (low ? 2 : 4)) return;
      const image = new Image();
      const entry = { image, ready: false };
      images[i] = entry;
      loading++;
      image.decoding = 'async';
      image.src = `/v2/images/river/${items[i].slug}.webp`;
      image
        .decode()
        .then(
          () => (entry.ready = true),
          () => (entry.ready = image.complete && image.naturalWidth > 0),
        )
        .finally(() => loading--);
    };
    let shade: CanvasGradient | null = null;

    let w = 0;
    let h = 0;
    let offset = 0;
    let speed = 0;
    let hover = -1;
    let raf = 0;
    let last = 0;
    let scroll = window.scrollY;
    const mouse = { x: -1, y: -1 };
    const drag = { id: -1, on: false, moved: false, x: 0, start: 0 };

    const size = () => {
      const ratio = Math.min(low ? 1.5 : 2, window.devicePixelRatio || 1);
      w = el.clientWidth;
      h = el.clientHeight;
      cv.width = Math.round(w * ratio);
      cv.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.imageSmoothingQuality = low ? 'medium' : 'high';
      shade = null;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const cardW = Math.min(620, w * (w < 640 ? 0.86 : 0.34));
      const cardH = (cardW * 9) / 16;
      const pitch = cardW * 1.07;
      const loop = items.length * pitch;
      const radius = Math.max(w * 0.6, cardW * 1.5);
      const focal = radius * 1.25;
      const visible: { i: number; s: number }[] = [];
      const next: number[] = [];
      for (let i = 0; i < items.length; i++) {
        let s = (((i * pitch - offset) % loop) + loop) % loop;
        if (s > loop / 2) s -= loop;
        const mid = Math.abs((s + cardW / 2) / radius);
        if (mid < 1.35) visible.push({ i, s });
        else if (mid < 2.1) next.push(i); // sıradaki kartlar görünmeden iner
      }
      visible.sort((a, b) => Math.abs(b.s + cardW / 2) - Math.abs(a.s + cardW / 2));
      // önce görünenler (merkezden dışa), sonra sıradakiler
      for (let v = visible.length - 1; v >= 0; v--) load(visible[v].i);
      next.forEach(load);
      let found = -1;
      for (const { i, s } of visible) {
        if (!images[i]?.ready) continue;
        const { image } = images[i];
        const sw = image.naturalWidth / slices;
        let left = Infinity;
        let right = -Infinity;
        let top = Infinity;
        let bottom = -Infinity;
        for (let k = 0; k < slices; k++) {
          const a0 = (s + (k * cardW) / slices) / radius;
          const a1 = (s + ((k + 1) * cardW) / slices) / radius;
          const mid = (a0 + a1) / 2;
          if (Math.abs(mid) > 1.4) continue;
          const x0 = w / 2 + radius * Math.sin(a0);
          const x1 = w / 2 + radius * Math.sin(a1);
          if (x1 <= x0 || x1 < 0 || x0 > w) continue;
          const sliceH = (cardH * focal) / (focal + radius * (1 - Math.cos(mid)));
          const y = h / 2 - sliceH / 2 + h * 0.06 - mid * mid * h * 0.16;
          ctx.drawImage(image, k * sw, 0, sw, image.naturalHeight, x0, y, x1 - x0 + 0.8, sliceH);
          left = Math.min(left, x0);
          right = Math.max(right, x1);
          top = Math.min(top, y);
          bottom = Math.max(bottom, y + sliceH);
        }
        if (mouse.x >= left && mouse.x <= right && mouse.y >= top && mouse.y <= bottom) found = i;
      }
      if (!shade) {
        shade = ctx.createLinearGradient(0, 0, w, 0);
        shade.addColorStop(0, 'rgba(10,10,11,.92)');
        shade.addColorStop(0.3, 'rgba(10,10,11,.2)');
        shade.addColorStop(0.5, 'rgba(10,10,11,0)');
        shade.addColorStop(0.7, 'rgba(10,10,11,.2)');
        shade.addColorStop(1, 'rgba(10,10,11,.92)');
      }
      ctx.globalCompositeOperation = 'source-atop';
      ctx.fillStyle = shade;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      if (found !== hover) {
        hover = found;
        el.classList.toggle('is-over', found >= 0);
        if (found >= 0) {
          name.textContent = items[found].title;
          kind.textContent = items[found].kind;
        }
      }
    };

    const frame = (time: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (time - last) / 1000 || 0.016);
      last = time;
      // kaydırma konumu karede bir kez, çizimden önce okunur
      const y = window.scrollY;
      const moved = y - scroll;
      scroll = y;
      if (!still() && Math.abs(moved) < 400) speed = Math.max(-1600, Math.min(1600, speed + moved * 1.8));
      const base = still() ? 0 : FLOW;
      if (!drag.on) speed += ((hover >= 0 ? base * 0.12 : base) - speed) * Math.min(1, dt * 2.2);
      if (!drag.on) offset += speed * dt;
      draw();
    };

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (event.pointerType === 'mouse') Object.assign(mouse, { x: event.clientX - rect.left, y: event.clientY - rect.top });
      if (event.pointerId !== drag.id) return;
      if (!drag.on && Math.abs(event.clientX - drag.start) < DRAG_START_PX) return;
      if (!drag.on) {
        drag.on = drag.moved = true;
        el.setPointerCapture(event.pointerId);
      }
      const dx = event.clientX - drag.x;
      drag.x = event.clientX;
      offset -= dx * 1.2;
      speed = Math.max(-1600, Math.min(1600, -dx * 60));
    };
    const onDown = (event: PointerEvent) => {
      if (event.button === 0) Object.assign(drag, { id: event.pointerId, on: false, moved: false, x: event.clientX, start: event.clientX });
    };
    const onUp = () => Object.assign(drag, { id: -1, on: false });
    // Trackpad'de yana kaydırma: şerit parmağı izler; dikey kaydırma sayfada kalır.
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      event.stopPropagation();
      offset += event.deltaX;
      speed = 0;
    };
    const onLeave = () => Object.assign(mouse, { x: -1, y: -1 });
    const onClick = (event: MouseEvent) => {
      if (drag.moved) return;
      const rect = el.getBoundingClientRect();
      Object.assign(mouse, { x: event.clientX - rect.left, y: event.clientY - rect.top });
      draw();
      if (hover >= 0) window.location.assign(items[hover].href);
    };

    const resize = new ResizeObserver(() => {
      size();
      draw();
    });
    resize.observe(el);
    const view = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        scroll = window.scrollY;
        if (entry.isIntersecting) raf = requestAnimationFrame(frame);
      },
      { rootMargin: '20% 0px' },
    );
    view.observe(el);
    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('click', onClick);
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      view.disconnect();
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('click', onClick);
    };
  }, [items]);

  return (
    <div className="river__box" ref={box} aria-hidden="true">
      <canvas ref={canvas} className="river__canvas"></canvas>
      <p className="river__label" ref={label}>
        <span></span>
        <span></span>
      </p>
    </div>
  );
}
