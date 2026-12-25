'use client';

import { gsap } from 'gsap';
import { useEffect, useRef, type CSSProperties } from 'react';

export interface GalleryProject {
  slug: string;
  title: string;
  kind: string;
  href: string;
}

const ROWS = 3;
/** Her sıranın ilk ekranda görünen kareleri: görselleri HTML'de gelir, motorun inmesini beklemez (LCP). */
const EAGER = 2;
const DRIFT = 22; // px/sn; komşu sıralar ters yöne
const DRAG_START_PX = 6;
/** Sitenin üçgen ağıyla aynı kenar (runtime/gl/triangle-grid). */
const SIDE = 30;
const HEIGHT = SIDE * 0.8660254;
const GROW = 0.32; // bir üçgenin açılma süresi, sn
const SPREAD = 620; // açılmanın yayılma hızı, px/sn
const hash = (a: number, b: number) => {
  const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

interface Tile {
  el: HTMLAnchorElement;
  canvas: HTMLCanvasElement;
  /** Renkli görsel; yalnız kare ilk açıldığında yüklenir (duvardaki <img> önceden griye çevrilmiş sürümdür). */
  image: HTMLImageElement | null;
  /** Renkli görsel çözüldü mü. */
  ready: boolean;
  /** Tam açık hâli tuvale çizildi; değişmedikçe yeniden çizilmez. */
  done: boolean;
  /** Duvarın gri görseli; `src` sırası gelince verilir. */
  gray: HTMLImageElement;
  slug: string;
  shown: boolean;
  /** Sıranın kaçıncı turunda durduğu: kare yalnız sararken (n değişince) yeniden konumlanır. */
  lap: number;
  row: number;
  slot: number;
  x: number;
  /** Açılmanın yaşı (sn) ve başladığı nokta; kapanırken aynı yoldan geri döner. */
  age: number;
  from: { x: number; y: number };
  on: boolean;
}

/**
 * Proje galerisi: kapaktaki kürenin içindeki duvarın açılmış hâli. Sıralar ters yönlere akar, sürükleyince ya da iki parmakla
 * kaydırınca gezilir. Kareler koyu ve renksiz durur; imleç gelince renk, değdiği noktadan sitenin üçgenleriyle yayılır.
 * Dokunmatikte ortadaki kare kendiliğinden açılır. Her kare gerçek bir bağlantıdır.
 */
export default function ProjectGallery({ items }: { items: GalleryProject[] }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = box.current;
    if (!root) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const touch = window.matchMedia('(hover: none)');
    const still = () => media.matches || !!root.closest('.hv2.reduce-motion');
    const lists = [...root.querySelectorAll<HTMLElement>('.gallery__row')];
    const tiles: Tile[] = lists.flatMap((list, row) =>
      [...list.querySelectorAll<HTMLAnchorElement>('a')].map((el, slot) => ({
        el,
        canvas: el.querySelector('canvas')!,
        image: null,
        ready: false,
        done: false,
        gray: el.querySelector('img')!,
        slug: el.dataset.slug ?? '',
        shown: true,
        lap: Number.NaN,
        row,
        slot,
        x: 0,
        age: 0,
        from: { x: 0, y: 0 },
        on: false,
      })),
    );
    const counts = lists.map((_, row) => tiles.filter((tile) => tile.row === row).length);

    const low = window.matchMedia('(pointer: coarse), (max-width: 768px)').matches;
    let loading = 0;
    let w = 0;
    let tw = 0;
    let th = 0;
    let gap = 0;
    let running = false;
    let pan = 0;
    let speed = 0;
    let scroll = window.scrollY;
    let active: Tile | null = null;
    let focused = false;
    const drift = lists.map(() => 0);
    const mouse = { x: 0, y: 0, inside: false };
    const drag = { id: -1, on: false, moved: false, x: 0, lastX: 0 };

    const size = () => {
      w = root.clientWidth;
      tw = tiles[0].el.offsetWidth;
      th = tiles[0].el.offsetHeight;
      gap = parseFloat(getComputedStyle(root).rowGap) || 0;
      for (const tile of tiles) {
        tile.lap = Number.NaN; // kare genişliği değişti: hepsi yeniden konur
        tile.done = false;
      }
    };

    const activate = (tile: Tile | null, x = tw / 2, y = th / 2) => {
      if (tile === active) return;
      if (active) {
        active.on = false;
        active.el.classList.remove('is-on');
      }
      active = tile;
      root.classList.toggle('has-active', !!tile);
      if (!tile) return;
      if (tile.age <= 0) tile.from = { x, y };
      if (!tile.image) {
        const image = (tile.image = new Image());
        image.decoding = 'async';
        image.src = `/v2/images/river/${tile.slug}.webp`;
        // çözülmeden çizme: ilk drawImage senkron çözüp kareyi kilitler
        image.decode().then(
          () => (tile.ready = true),
          () => (tile.ready = image.complete),
        );
      }
      tile.on = true;
      tile.el.classList.add('is-on');
    };

    /** Karenin renkli hâli: üçgenler başlangıç noktasından dışarı doğru, her biri kendi anında büyür. */
    const paint = (tile: Tile) => {
      const { canvas, image, from } = tile;
      const ratio = Math.min(low ? 1.5 : 2, window.devicePixelRatio || 1);
      const cw = Math.round(tw * ratio);
      const ch = Math.round(th * ratio);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx || !image?.naturalWidth) return;
      tile.done = false;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, tw, th);
      if (tile.on && !mouse.inside && tile.age >= longest()) {
        ctx.drawImage(image, 0, 0, tw, th);
        tile.done = true;
        return;
      }
      const fill = new Path2D();
      const lines: [Path2D, number][] = [];
      const near = tile.on && mouse.inside ? { x: mouse.x - tile.x, y: mouse.y - tile.row * (th + gap) } : null;
      for (let r = 0; r * HEIGHT < th; r++)
        for (let c = -1; (c * SIDE) / 2 < tw; c++) {
          const up = (r + c) % 2 === 0;
          const cx = ((c + 1) * SIDE) / 2;
          const cy = (r + (up ? 2 / 3 : 1 / 3)) * HEIGHT;
          const wait = Math.hypot(cx - from.x, cy - from.y) / SPREAD + hash(c, r) * 0.16;
          const q = clamp((tile.age - wait) / GROW);
          if (q <= 0) continue;
          const s = 1 - Math.pow(1 - q, 3);
          const grow = q >= 1 ? 1.03 : s; // bütün üçgenler arasında dikiş kalmasın
          const tip = (up ? -2 / 3 : 2 / 3) * HEIGHT;
          const base = (up ? 1 / 3 : -1 / 3) * HEIGHT;
          const draw = (path: Path2D, k: number) => {
            path.moveTo(cx, cy + tip * k);
            // Hepsi aynı yöne sarılır; yoksa üst üste binen kenarlar birbirini siler ve dikiş görünür.
            const side = (up ? SIDE : -SIDE) / 2;
            path.lineTo(cx + side * k, cy + base * k);
            path.lineTo(cx - side * k, cy + base * k);
            path.closePath();
          };
          draw(fill, grow);
          const glow = near ? 0.5 * (1 - clamp(Math.hypot(cx - near.x, cy - near.y) / 90)) : 0;
          const light = Math.max(glow, (1 - q) * 0.9);
          if (light > 0.02) {
            const line = new Path2D();
            draw(line, s * 0.97);
            lines.push([line, light]);
          }
        }
      ctx.save();
      ctx.clip(fill);
      ctx.drawImage(image, 0, 0, tw, th);
      ctx.restore();
      ctx.lineWidth = 1;
      for (const [line, light] of lines) {
        ctx.strokeStyle = `rgba(255,255,255,${light.toFixed(3)})`;
        ctx.stroke(line);
      }
    };

    const longest = () => Math.hypot(tw, th) / SPREAD + 0.16 + GROW;

    /**
     * Motorun GSAP ticker'ında çalışır, kendi requestAnimationFrame'inde değil: motor her karede window.scrollY okuyor;
     * galeri ondan önce 40 karenin transform'unu yazınca tarayıcı her karede zorunlu stil/layout hesabı yapıyordu
     * (2026-12-21 trace: 4,7 sn'nin 4,2 sn'si). Ticker'a sonradan eklendiği için okumalardan sonra yazar.
     */
    const frame = (_time: number, deltaMs: number) => {
      const dt = Math.min(0.05, deltaMs / 1000);
      const calm = still();
      const rect = root.getBoundingClientRect();
      const y = window.scrollY;
      const moved = y - scroll;
      scroll = y;
      const enter = calm ? 1 : clamp((window.innerHeight - rect.top) / (window.innerHeight * 0.9));
      const apart = Math.pow(1 - enter, 2) * w * 0.35;
      if (!drag.on) {
        pan += speed * dt;
        speed *= Math.exp(-dt * 3.2);
      }
      lists.forEach((_, row) => {
        const way = row % 2 ? 1 : -1;
        // İmleç bir karenin üstündeyken duvar durur; sayfa kaydırması akışı hızlandırır.
        if (!calm && !active) drift[row] += way * DRIFT * dt;
        if (!calm) drift[row] += way * Math.abs(moved) * 0.18;
      });
      // Kaydırma sıra düzeyinde: her karede yalnız 3 sıra taşınır, kare ancak sıranın başına sararken yeniden konur.
      // Önceden 40 karenin her birine her karede transform yazılıyordu; her yazma stil hesabını tetikliyordu.
      const step = tw + gap;
      const shift = lists.map((list, row) => {
        const value = drift[row] + pan * (1 + (row - 1) * 0.12) + (row % 2 ? 1 : -1) * apart + (row % 2 ? -step / 2 : 0);
        list.style.transform = `translate3d(${value.toFixed(2)}px, 0, 0)`;
        return value;
      });
      for (const tile of tiles) {
        const span = counts[tile.row] * step;
        const base = tile.slot * step;
        const raw = base + shift[tile.row];
        tile.x = ((((raw + step) % span) + span) % span) - step;
        const lap = Math.round((tile.x - raw) / span);
        if (lap !== tile.lap) {
          tile.lap = lap;
          tile.el.style.transform = `translate3d(${base + lap * span}px, 0, 0)`;
        }
        const visible = tile.x < w && tile.x > -step;
        const shown = visible || focused;
        if (shown !== tile.shown) {
          tile.shown = shown;
          tile.el.style.visibility = shown ? '' : 'hidden';
        }
      }

      // Gri görseller karede en fazla bir tane ve ekrana en yakından: hepsi birden çözülünce ilk kaydırma donuyordu.
      if (loading < (low ? 2 : 4) && rect.top < window.innerHeight * 1.2 && rect.bottom > -window.innerHeight * 0.2) {
        let pick: Tile | undefined;
        let best = w / 2 + step * 1.5; // görünen alan + bir kare pay
        for (const tile of tiles) {
          const far = Math.abs(tile.x + tw / 2 - w / 2);
          if (far < best && !tile.gray.getAttribute('src')) {
            pick = tile;
            best = far;
          }
        }
        if (pick) {
          loading++;
          pick.gray.src = `/v2/images/river-gray/${pick.slug}.webp`;
          pick.gray
            .decode()
            .catch(() => {})
            .finally(() => loading--);
        }
      }

      if (touch.matches && !focused) {
        // Dokunmatik: ekranın ortasına en yakın kare açılır.
        const row = clamp(Math.floor((window.innerHeight / 2 - rect.top) / (th + gap)), 0, ROWS - 1);
        const inView = rect.top < window.innerHeight * 0.5 && rect.bottom > window.innerHeight * 0.5;
        const pick = inView ? tiles.filter((t) => t.row === row).sort((a, b) => Math.abs(a.x + tw / 2 - w / 2) - Math.abs(b.x + tw / 2 - w / 2))[0] : null;
        activate(pick);
      } else if (mouse.inside && !drag.on) {
        const row = Math.floor(mouse.y / (th + gap));
        const y = mouse.y - row * (th + gap);
        const hit = y <= th ? tiles.find((t) => t.row === row && mouse.x >= t.x && mouse.x <= t.x + tw) : undefined;
        if (hit) activate(hit, mouse.x - hit.x, y);
        else if (!focused) activate(null);
      }

      for (const tile of tiles) {
        if (!tile.on && tile.age <= 0) continue;
        // Renkli görsel inene kadar açılma başlamaz; yoksa üçgenler boş tuvalde ilerlemiş olur.
        if (tile.on && !tile.ready) continue;
        const end = longest();
        tile.age = calm ? (tile.on ? end : 0) : clamp(tile.age + (tile.on ? dt : -dt * 1.5), 0, end);
        if (tile.age <= 0) {
          tile.canvas.width = 0; // belleği bırak
          tile.done = false;
        } else if (!tile.shown) tile.done = false;
        else if (!(tile.done && tile.on && tile.age >= end && !mouse.inside)) paint(tile);
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      scroll = window.scrollY;
      gsap.ticker.add(frame);
    };
    const stop = () => {
      running = false;
      gsap.ticker.remove(frame);
    };

    const place = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      mouse.inside = event.pointerType !== 'touch';
      if (mouse.inside) focused = false;
    };
    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      Object.assign(drag, { id: event.pointerId, on: false, moved: false, x: event.clientX, lastX: event.clientX });
    };
    const onMove = (event: PointerEvent) => {
      place(event);
      if (event.pointerId !== drag.id) return;
      if (!drag.on && Math.abs(event.clientX - drag.x) > DRAG_START_PX) {
        drag.on = drag.moved = true;
        root.setPointerCapture(event.pointerId);
        root.classList.add('is-dragging');
      }
      if (!drag.on) return;
      const by = event.clientX - drag.lastX;
      drag.lastX = event.clientX;
      pan += by;
      speed = speed * 0.7 + by * 60 * 0.3;
    };
    const onUp = (event: PointerEvent) => {
      if (event.pointerId !== drag.id) return;
      drag.id = -1;
      drag.on = false;
      root.classList.remove('is-dragging');
    };
    const onLeave = () => {
      mouse.inside = false;
      if (!focused && !touch.matches) activate(null);
    };
    const onClick = (event: MouseEvent) => {
      if (!drag.moved) return;
      event.preventDefault();
      event.stopPropagation();
      drag.moved = false;
    };
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      event.stopPropagation();
      pan -= event.deltaX;
    };
    const onFocus = (event: FocusEvent) => {
      const tile = tiles.find((t) => t.el === event.target);
      if (!tile || !tile.el.matches(':focus-visible')) return;
      focused = true;
      mouse.inside = false;
      root.scrollLeft = 0;
      pan += w / 2 - tw / 2 - tile.x;
      speed = 0;
      activate(tile);
    };
    const onBlur = () => {
      focused = false;
      if (!mouse.inside) activate(null);
    };
    const noDrag = (event: Event) => event.preventDefault();

    size();
    const resize = new ResizeObserver(size);
    resize.observe(root);
    const seen = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), { rootMargin: '20% 0px' });
    seen.observe(root);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('click', onClick, true);
    root.addEventListener('wheel', onWheel, { passive: false });
    root.addEventListener('focusin', onFocus);
    root.addEventListener('focusout', onBlur);
    root.addEventListener('dragstart', noDrag);
    return () => {
      stop();
      resize.disconnect();
      seen.disconnect();
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onUp);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('click', onClick, true);
      root.removeEventListener('wheel', onWheel);
      root.removeEventListener('focusin', onFocus);
      root.removeEventListener('focusout', onBlur);
      root.removeEventListener('dragstart', noDrag);
    };
  }, [items]);

  return (
    <div ref={box} className="gallery__wall" data-cursor-wrap="none">
      {Array.from({ length: ROWS }, (_, row) => (
        <ul key={row} className="gallery__row">
          {items
            .filter((_, i) => i % ROWS === row)
            .map((item, slot) => (
              <li key={item.slug}>
                <a href={item.href} className="gallery__tile" data-slug={item.slug} style={{ '--slot': slot } as CSSProperties}>
                  {/* Önceden gri ve karartılmış (scripts/make-river-gray.mjs): CSS filtresi akan karelerde pahalı. */}
                  {/* Gerisinin src'si efektte sırayla verilir: ilk anda bütün kareler üst üste durduğu için lazy hepsini birden indiriyordu. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" decoding="async" width={960} height={540} src={slot < EAGER ? `/v2/images/river-gray/${item.slug}.webp` : undefined} />
                  <canvas aria-hidden="true" width={0} height={0}></canvas>
                  <span className="gallery__name">
                    <span>{item.title}</span>
                    <span>{item.kind}</span>
                  </span>
                </a>
              </li>
            ))}
        </ul>
      ))}
    </div>
  );
}
