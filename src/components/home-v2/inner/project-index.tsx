'use client';

import { useEffect, useRef, useState } from 'react';
import type { PointerEvent, RefObject } from 'react';
import './work.css';

export interface IndexRow {
  slug: string;
  title: string;
  kind: string;
  year: string;
  href: string;
  image?: string;
  /** Telefon ekranı var mı; masaüstü uygulamalarında yok. */
  phone: boolean;
  areas: string[];
}

/** Ekranın ortasına göre satır konumu: -1 üstte, 1 altta. */
const rowOffset = (el: Element, vh: number) => {
  const r = el.getBoundingClientRect();
  return (r.top + r.height / 2 - vh / 2) / vh;
};

/**
 * Mobilde satırın sağındaki telefon: kaydırmadan biraz yavaş akar (parallax), ekranın ortasına en yakın satır renklenir.
 * Yalnız görünen satırlara yazılır; renk sınıfı yalnız ortadaki satır değişince değişir. Hareketi azalt'ta akma yok, renk kalır.
 */
function usePhoneRows(list: RefObject<HTMLUListElement | null>) {
  useEffect(() => {
    const ul = list.current;
    const mq = window.matchMedia('(max-width: 899px)');
    if (!ul || !mq.matches) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || !!ul.closest('.reduce-motion');
    const seen = new Set<HTMLElement>();
    let center: HTMLElement | null = null;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      let best = null as HTMLElement | null;
      let bestDist = Infinity;
      for (const row of seen) {
        const p = rowOffset(row, vh);
        if (Math.abs(p) < bestDist) {
          best = row;
          bestDist = Math.abs(p);
        }
        const phone = row.querySelector<HTMLElement>('.index__phone');
        if (phone && !reduce) phone.style.transform = `translate3d(0, ${(-p * 28).toFixed(1)}px, 0)`;
      }
      if (best !== center) {
        center?.classList.remove('is-center');
        center = best;
        center?.classList.add('is-center');
      }
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target as HTMLElement) : seen.delete(e.target as HTMLElement)));
      queue();
    }, { rootMargin: '15% 0px' });
    ul.querySelectorAll<HTMLElement>('.index__row').forEach((row) => io.observe(row));
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [list]);
}

/** Bütün projeler: alana göre süzülür; imleç bir satıra gelince ekran görüntüsü imleci izler. Süzülen satırlar DOM'da kalır. */
export default function ProjectIndex({ rows, areas, copy }: { rows: IndexRow[]; areas: { key: string; label: string; count: number }[]; copy: { all: string; filter: string; shown: string } }) {
  const [area, setArea] = useState<string | null>(null);
  const [hover, setHover] = useState<IndexRow | null>(null);
  const peek = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  usePhoneRows(list);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const visible = rows.filter((row) => !area || row.areas.includes(area)).length;

  // Süzünce sayfa kısalır; motorun ölçüleri tazelensin.
  useEffect(() => {
    window.dispatchEvent(new Event('resize'));
  }, [area]);

  useEffect(() => {
    if (!hover) return;
    let raf = 0;
    const step = () => {
      const p = pos.current;
      p.x += (p.tx - p.x) * 0.16;
      p.y += (p.ty - p.y) * 0.16;
      if (peek.current) peek.current.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(${((p.tx - p.x) * 0.03).toFixed(2)}deg)`;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [hover]);

  const onMove = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const p = pos.current;
    p.tx = event.clientX;
    p.ty = event.clientY;
    if (!hover) Object.assign(p, { x: p.tx, y: p.ty });
    const slug = (event.target as Element).closest<HTMLElement>('[data-slug]')?.dataset.slug;
    if (slug !== hover?.slug) setHover(rows.find((row) => row.slug === slug && row.image) ?? null);
  };

  return (
    <div className="index" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
      <div className="index__filters" role="group" aria-label={copy.filter}>
        {[{ key: '', label: copy.all, count: rows.length }, ...areas].map((item) => (
          <button key={item.key} type="button" className={`btn-white btn-glass${(area ?? '') === item.key ? '' : ' btn-glass--quiet'}`} aria-pressed={(area ?? '') === item.key} onClick={() => setArea(item.key || null)}>
            {item.label} <span>{item.count}</span>
          </button>
        ))}
      </div>
      <p className="visually-hidden" aria-live="polite">{copy.shown.replace('{count}', String(visible))}</p>
      <ul ref={list} className={`index__list${hover ? ' has-hover' : ''}`}>
        {rows.map((row, i) => (
          <li key={row.slug} hidden={!!area && !row.areas.includes(area)}>
            <a href={row.href} data-slug={row.slug} className="index__row">
              <span className="index__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="index__title">{row.title}</span>
              <span className="index__kind">{row.kind}</span>
              <span className="index__year">{row.year}</span>
              <span className="index__arrow" aria-hidden="true"><svg className="text-link__arrow" viewBox="0 0 16 16" width="14" height="14"><path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg></span>
              {/* Mobilde: telefon içinde proje ekranı (scripts/make-phone-thumbs.py). Masaüstünde gizli, gizliyken tembel görsel yüklenmez. */}
              {row.phone ? (
                <span className="index__phone" aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/v2/images/phone/${row.slug}.webp`} alt="" width={280} height={578} loading="lazy" decoding="async" />
                </span>
              ) : null}
            </a>
          </li>
        ))}
      </ul>
      <div ref={peek} className={`index__peek${hover ? ' is-on' : ''}`} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {hover?.image ? <img key={hover.slug} src={hover.image} alt="" /> : null}
      </div>
    </div>
  );
}
