'use client';

import { startTransition, useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, FocusEvent as ReactFocusEvent, KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { createPortal, flushSync } from 'react-dom';
import { SERVICE_ART } from '@/components/service-visuals';
import { motionStill } from './arrival';

export type SchemaNode = {
  slug: string;
  n: string;
  title: string;
  desc: string;
  items: string[];
  tools: string[];
  price?: string;
  href: string;
  alt: string;
};
type Copy = { title: string; hint: string; scope: string; stack: string; price: string; detail: string; close: string };

/** Yatay şema bu genişlikten itibaren (telefonda dikey zaman çizelgesi). */
const WIDE_MIN = 900;
/** Düğümün merkez çizgiden uzaklığı ve yana kayması (px); CSS'teki --reach ile aynı. */
const REACH = 46;
/** Çizginin ucu ekranın bu oranında: yatayda soldan, dikeyde üstten. */
const LEAD_X = 0.6;
const LEAD_Y = 0.62;
/** Dal çizgisinin dolduğu mesafe (px). */
const SPAN_X = 200;
const SPAN_Y = 70;

type Geo = {
  wide: boolean;
  width: number;
  height: number;
  start: number;
  end: number;
  keys: number[];
  offset: number;
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));
type LenisLike = { scrollTo: (target: number, options?: { immediate?: boolean; force?: boolean }) => void; stop: () => void; start: () => void };
const lenisOf = () => (window as unknown as { lenis?: LenisLike }).lenis;

/**
 * Hizmet şeması: kaydırdıkça yatay ilerleyen sabit sahne. Merkez çizgi ve dallar kaydırmayla çizilir, düğüme tıklayınca
 * yandan çekmece açılır. Telefonda, hareketi azalt açıkken ve JS gelmeden önce dikey zaman çizelgesidir; içerik hep tamdır.
 */
export default function ServicesSchema({ label, nodes, copy, wa }: { label: ReactNode; nodes: SchemaNode[]; copy: Copy; wa?: Record<string, string> }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const wires = useRef<SVGSVGElement>(null);
  const goToRef = useRef<(x: number) => void>(() => {});
  const lastNode = useRef<HTMLAnchorElement | null>(null);
  const [wide, setWide] = useState(false);
  const [loaded, setLoaded] = useState(0);
  const [current, setCurrent] = useState<SchemaNode | null>(null);
  const [open, setOpen] = useState(false);
  const [host, setHost] = useState<HTMLElement | null>(null);

  const total = String(nodes.length).padStart(2, '0');

  /* ---------- yerleşim + kaydırma ---------- */
  useEffect(() => {
    const map = section.current;
    const line = track.current;
    const svg = wires.current;
    const root = document.querySelector<HTMLElement>('.hv2');
    if (!map || !line || !svg || !root) return;
    setHost(root);
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const slots = [...line.querySelectorAll<HTMLElement>('[data-slot]')];
    const origin = line.querySelector<HTMLElement>('[data-origin]');
    const bar = map.querySelector<HTMLElement>('[data-progress]');
    const readout = map.querySelector<HTMLElement>('[data-readout]');
    let front = -1;
    let geo: Geo | null = null;
    let spine: SVGPathElement | null = null;
    let branches: SVGPathElement[] = [];
    let near = false;
    let frame = 0;
    let mask = 0;
    let lastWide: boolean | null = null;
    let parked = false;
    let drawn: string[] = [];

    const isWide = () => window.innerWidth >= WIDE_MIN && !motionStill(root);

    const layout = () => {
      front = -1;
      const w = isWide();
      if (w !== lastWide) {
        lastWide = w;
        map.classList.toggle('is-wide', w);
        setWide(w);
      }
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const width = line.offsetWidth;
      const height = line.offsetHeight;
      const next = w ? `${Math.round(vh + Math.max(0, width - vw))}px` : '';
      if (map.style.height !== next) {
        map.style.height = next;
        window.dispatchEvent(new Event('resize'));
      }
      svg.setAttribute('width', String(width));
      svg.setAttribute('height', String(height));
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

      const NS = 'http://www.w3.org/2000/svg';
      const path = (d: string, cls: string) => {
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', d);
        p.setAttribute('class', cls);
        p.setAttribute('pathLength', '1');
        return p;
      };
      let spineD: string;
      const branchD: string[] = [];
      const keys: number[] = [];
      let start: number;
      let end: number;
      if (w) {
        const y = height / 2;
        start = origin ? origin.offsetLeft + origin.offsetWidth / 2 : 0;
        end = width - 60;
        spineD = `M ${start} ${y} H ${end}`;
        slots.forEach((slot) => {
          const up = slot.classList.contains('is-up');
          const sx = slot.offsetLeft + slot.offsetWidth / 2;
          const nx = sx + (up ? -REACH : REACH);
          const edge = up ? y - REACH : y + REACH;
          const mid = (y + edge) / 2;
          branchD.push(`M ${sx} ${y} C ${sx} ${mid} ${nx} ${mid} ${nx} ${edge}`);
          keys.push(sx);
        });
      } else {
        const x = 20;
        start = 0;
        end = height;
        spineD = `M ${x} 0 V ${height}`;
        slots.forEach((slot) => {
          const node = slot.firstElementChild as HTMLElement;
          const y = slot.offsetTop + 34;
          branchD.push(`M ${x} ${y} H ${slot.offsetLeft + node.offsetLeft}`);
          keys.push(y);
        });
      }
      svg.replaceChildren();
      svg.appendChild(path(spineD, 'is-base'));
      spine = svg.appendChild(path(spineD, 'is-live'));
      branches = branchD.map((d) => {
        svg.appendChild(path(d, 'is-base is-faint'));
        return svg.appendChild(path(d, 'is-branch'));
      });
      geo = { wide: w, width, height, start, end, keys, offset: 0 };
      drawn = [];
      parked = false;
      update();
    };

    const update = () => {
      frame = 0;
      // Bölüm uzaktayken bir kez son hâli çizilir, sonra yaklaşana kadar ölçülmez.
      if (!geo || !spine || parked) return;
      parked = !near;
      const still = motionStill(root);
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rect = map.getBoundingClientRect();
      const slotTops = near && !geo.wide ? slots.map((slot, i) => (mask & (1 << i) ? 0 : slot.getBoundingClientRect().top)) : [];
      let reach: number;
      let dash: number;
      let move = '';
      if (geo.wide) {
        const range = Math.max(1, map.offsetHeight - vh);
        const progress = clamp(-rect.top / range);
        const offx = progress * Math.max(0, geo.width - vw);
        move = `translate3d(${(-offx).toFixed(1)}px, 0, 0)`;
        geo.offset = offx;
        // Uç noktası sonda ekranın sağ kenarına kayar: kaydırma bitince son düğümler de yanar, çizgi tamamlanır.
        reach = offx + vw * (LEAD_X + (1 - LEAD_X) * progress * progress);
        dash = 1 - clamp((reach - geo.start) / (geo.end - geo.start));
      } else {
        geo.offset = 0;
        reach = vh * LEAD_Y - line.getBoundingClientRect().top;
        dash = still ? 0 : 1 - clamp(reach / geo.height);
      }
      const dashTo = (path: SVGPathElement, i: number, value: number) => {
        const next = value.toFixed(4);
        if (drawn[i] !== next) path.style.strokeDashoffset = drawn[i] = next;
      };
      if (line.style.transform !== move) line.style.transform = move;
      dashTo(spine, geo.keys.length, dash);
      const span = geo.wide ? SPAN_X : SPAN_Y;
      let lead = 0;
      geo.keys.forEach((key, i) => {
        const p = still ? 1 : clamp((reach - key) / span);
        dashTo(branches[i], i, 1 - p);
        slots[i].classList.toggle('is-on', p > 0.35);
        if (p > 0.35) lead = i;
      });

      // İlerleme: ince çizgi + öndeki hizmetin numarası ve adı (yalnız yatay şemada görünür).
      if (geo.wide) {
        bar?.style.setProperty('--p', clamp(geo.offset / Math.max(1, geo.width - vw)).toFixed(3));
        if (readout && lead !== front) {
          front = lead;
          readout.textContent = `${slots[lead].dataset.no} / ${readout.dataset.total} · ${slots[lead].dataset.name}`;
        }
      }

      // Sahneler yakına gelince yüklenir (yatayda kaydırılan sahne görünüm alanıyla ölçülemez).
      let next = mask;
      let waiting = false;
      if (near)
        slots.forEach((slot, i) => {
          if (next & (1 << i)) return;
          const close = geo!.wide
            ? slot.offsetLeft - geo!.offset < vw * 1.6 && rect.top < vh * 1.5
            : slotTops[i] < vh * 1.6;
          if (!close) return;
          // Dikey şemada karede bir sahne: hepsi birden eklenince (~1300 SVG parçası) ilk kaydırma takılıyordu.
          if (geo!.wide || next === mask) next |= 1 << i;
          else waiting = true;
        });
      if (next !== mask) {
        mask = next;
        startTransition(() => setLoaded(next));
      }
      if (waiting) schedule();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    let sized = 0;
    const relayout = () => {
      cancelAnimationFrame(sized);
      sized = requestAnimationFrame(layout);
    };

    /* Şemada x (iz koordinatı) → sayfa y. */
    goToRef.current = (x: number) => {
      if (!geo) return;
      const vh = window.innerHeight;
      const top = window.scrollY + map.getBoundingClientRect().top;
      const y = geo.wide ? top + clamp(x / Math.max(1, geo.width - window.innerWidth)) * (map.offsetHeight - vh) : top + x - vh * 0.15;
      const lenis = lenisOf();
      if (lenis) lenis.scrollTo(y, { immediate: motionStill(root) });
      else window.scrollTo({ top: y, behavior: motionStill(root) ? 'auto' : 'smooth' });
    };

    const watch = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        parked = false;
        schedule();
      },
      { rootMargin: '60% 0px' },
    );
    watch.observe(map);
    const resized = new ResizeObserver(relayout);
    resized.observe(line);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', relayout, { passive: true });
    document.addEventListener('awk:motion-change', relayout);
    media.addEventListener('change', relayout);
    document.fonts?.ready.then(relayout);
    layout();

    return () => {
      watch.disconnect();
      resized.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', relayout);
      document.removeEventListener('awk:motion-change', relayout);
      media.removeEventListener('change', relayout);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(sized);
      map.classList.remove('is-wide');
      map.style.height = '';
      line.style.transform = '';
      svg.replaceChildren();
    };
  }, []);

  /* ---------- çekmece ---------- */
  const drawer = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    lenisOf()?.start();
    lastNode.current?.focus({ preventScroll: true });
  }, []);

  const openNode = (event: ReactMouseEvent<HTMLAnchorElement>, node: SchemaNode) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    lastNode.current = event.currentTarget;
    setCurrent(node);
    setOpen(true);
    lenisOf()?.stop();
  };

  useEffect(() => {
    if (!open) return;
    const panel = drawer.current;
    if (panel) panel.scrollTop = 0;
    const focus = requestAnimationFrame(() => closeButton.current?.focus({ preventScroll: true }));
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(focus);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  // Çekmece açıkken sayfa ayrılırsa kaydırma kilitli kalmasın; geri gelindiğinde (bfcache) çekmece kapalı dursun.
  useEffect(() => {
    const onHide = () => flushSync(() => setOpen(false));
    window.addEventListener('pagehide', onHide);
    return () => {
      window.removeEventListener('pagehide', onHide);
      lenisOf()?.start();
    };
  }, []);
  // Çekmecedeki cam düğme motor açıldıktan sonra eklenir; ışık takibini ona da bağla (runtime modülü sunucuda yüklenemez).
  useEffect(() => {
    if (!host || !current) return;
    import('../runtime/chrome/glass-button').then(({ initGlassButtons }) => initGlassButtons());
  }, [host, current]);

  /** Odak çekmecenin içinde döner. */
  const trap = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab' || !drawer.current) return;
    const items = [...drawer.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')];
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  /** Klavyeyle gelinen düğüm ekranın kenarındaysa şema onu ortaya getirir. */
  const onNodeFocus = (event: ReactFocusEvent<HTMLAnchorElement>) => {
    const map = section.current;
    const node = event.currentTarget;
    if (!map?.classList.contains('is-wide') || !node.matches(':focus-visible')) return;
    const slot = node.parentElement as HTMLElement;
    const x = slot.getBoundingClientRect().left + slot.offsetWidth / 2;
    if (x < 160 || x > window.innerWidth - 160) goToRef.current(slot.offsetLeft + slot.offsetWidth / 2 - window.innerWidth * 0.4);
  };

  const Art = current ? SERVICE_ART[current.slug] : null;

  return (
    <section ref={section} className={`home-section inner-services-map${wide ? ' is-wide' : ''}`} id="sema" aria-labelledby="sema-heading" data-nav-compact="" {...wa}>
      {label}
      <h2 className="visually-hidden" id="sema-heading">{copy.title}</h2>
      <div className="inner-services-map__stage">
        <p className="inner-services-map__hint" aria-hidden="true">{copy.hint}</p>
        <div ref={track} className="inner-services-map__track">
          <svg ref={wires} className="inner-services-map__wires" aria-hidden="true" focusable="false"></svg>
          <span className="inner-services-map__origin" data-origin="" aria-hidden="true"></span>
          {nodes.map((node, i) => (
            <div key={node.slug} className={`inner-services-slot ${i % 2 ? 'is-down' : 'is-up'}`} data-slot="" data-no={node.n} data-name={node.title}>
              <a
                href={node.href}
                className="inner-services-node"
                aria-haspopup="dialog"
                aria-expanded={open && current?.slug === node.slug}
                onClick={(event) => openNode(event, node)}
                onFocus={onNodeFocus}
              >
                <span className="inner-services-node__art" aria-hidden="true">
                  <NodeArt slug={node.slug} ready={!!(loaded & (1 << i))} />
                </span>
                <span className="inner-services-node__meta">
                  <span className="inner-services-node__no">{node.n}</span>
                  <span className="inner-services-node__title">{node.title}</span>
                  <span className="inner-services-node__open" aria-hidden="true">+</span>
                </span>
              </a>
            </div>
          ))}
        </div>
        <div className="inner-services-map__progress" aria-hidden="true" hidden={!wide}>
          <i data-progress=""></i>
          <span data-readout="" data-total={total}></span>
        </div>
      </div>

      {host
        ? createPortal(
            <>
              <div className={`inner-services-scrim${open ? ' is-open' : ''}`} onClick={close} aria-hidden="true"></div>
              <div
                ref={drawer}
                className={`inner-services-drawer${open ? ' is-open' : ''}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="inner-services-drawer-title"
                hidden={!current}
                onKeyDown={trap}
                data-lenis-prevent=""
              >
                {current ? (
                  <div className="inner-services-drawer__in">
                    <div className="inner-services-drawer__bar">
                      <span>
                        {current.n} / {total}
                      </span>
                      <button ref={closeButton} type="button" className="inner-services-drawer__close" onClick={close} aria-label={copy.close}>
                        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                          <path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                      </button>
                    </div>
                    <div className="inner-services-drawer__art">{Art ? <Art key={current.slug} label={current.alt} /> : null}</div>
                    <h2 className="inner-services-drawer__title" id="inner-services-drawer-title">{current.title}</h2>
                    <p className="inner-services-drawer__desc">{current.desc}</p>
                    <div>
                      <h3 className="inner-services-drawer__head">{copy.scope}</h3>
                      <ul className="inner-services-drawer__chips">
                        {current.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="inner-services-drawer__head">{copy.stack}</h3>
                      <ol className="inner-services-drawer__layers" key={current.slug}>
                        {current.tools.map((tool, k) => (
                          <li key={tool} style={{ '--k': k } as CSSProperties}>
                            <span>{String(k + 1).padStart(2, '0')}</span>
                            {tool}
                          </li>
                        ))}
                      </ol>
                    </div>
                    {current.price ? (
                      <p className="inner-services-drawer__price">
                        <span>{copy.price}</span> <b>{current.price}</b>
                      </p>
                    ) : null}
                    <a href={current.href} className="btn-white btn-glass inner-services-drawer__cta">
                      {copy.detail} <span aria-hidden="true">→</span>
                    </a>
                  </div>
                ) : null}
              </div>
            </>,
            host,
          )
        : null}
    </section>
  );
}

function NodeArt({ slug, ready }: { slug: string; ready: boolean }) {
  const Art = SERVICE_ART[slug];
  return ready && Art ? <Art label="" /> : null;
}
