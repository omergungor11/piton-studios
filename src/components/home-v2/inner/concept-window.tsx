'use client';

import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import './concepts.css';

interface Item {
  slug: string;
  live: boolean;
  title: string;
  kind: string;
  url: string;
  href: string;
  task: string;
  what: string;
}
type Copy = Record<'label' | 'title' | 'note' | 'run' | 'tab' | 'newTab' | 'close' | 'loading' | 'project' | 'prev' | 'next' | 'list', string>;

/** Site pencerede en az bu genişlikte masaüstü düzeniyle açılır, sonra sığacak kadar küçültülür. */
const MIN_WIDTH = 1280;
/** Arka planda video indiren sitelerde `load` çok geç gelir; en geç bu süre sonunda pencere gösterilir (ms). */
const SHOW_AFTER = 6000;

const ARROW = (
  <svg className="text-link__arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

/**
 * Konsept siteleri sayfanın içindeki pencerede çalıştırır. Site yalnız düğmeye basınca yüklenir: o ana kadar
 * başka sunucuya istek gitmez (gizlilik metni buna göre yazıldı). Telefon ve dokunmatikte yeni sekmede açılır.
 */
export default function ConceptWindow({ items, copy }: { items: Item[]; copy: Copy }) {
  const screen = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const [running, setRunning] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [size, setSize] = useState({ width: MIN_WIDTH, height: 800, scale: 1 });
  const item = items[at];

  const stop = () => {
    setRunning(false);
    setLoaded(false);
  };
  const select = (index: number) => {
    stop();
    setAt((index + items.length) % items.length);
  };

  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const fit = () => {
      const width = Math.max(MIN_WIDTH, el.clientWidth);
      const scale = el.clientWidth / width;
      setSize({ width, height: Math.round(el.clientHeight / scale), scale });
    };
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setLoaded(true), SHOW_AFTER);
    return () => clearTimeout(timer);
  }, [running]);

  useEffect(() => {
    const list = strip.current;
    const cell = list?.children[at] as HTMLElement | undefined;
    if (!list || !cell) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches || !!list.closest('.reduce-motion');
    list.scrollTo({ left: cell.offsetLeft - (list.clientWidth - cell.clientWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
  }, [at]);

  const pick = (e: MouseEvent, index: number) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    select(index);
  };

  return (
    <div className="concepts">
      <div className="concepts__side">
        <div>
          <p className="section-label"><span>01</span>{copy.label}</p>
          <h1 className="home-section__heading concepts__title">{copy.title}</h1>
        </div>
        <div className="concepts__now" aria-live="polite">
          <p className="concepts__task">{item.task}.</p>
          <p className="concepts__what">{item.what}.</p>
          <a href={item.href} className="text-link" data-reveal="none">{copy.project} {ARROW}</a>
        </div>
        <p className="concepts__note">{copy.note}</p>
      </div>

      <div className="concepts__window">
        <div className="concepts__bar">
          <p><strong>{item.title}</strong> <span>{item.kind}</span></p>
          {running ? <button type="button" onClick={stop}>{copy.close}</button> : null}
          <a href={item.url} target="_blank" rel="noopener">{copy.newTab}</a>
        </div>
        <div ref={screen} className="concepts__screen">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={item.slug} src={`/assets/previews/desktop/${item.slug}.webp`} alt={item.title} width={1440} height={810} decoding="async" />
          {running ? (
            <>
              {loaded ? null : <p className="concepts__loading" role="status">{copy.loading}</p>}
              <iframe
                className={loaded ? 'is-loaded' : undefined}
                src={item.url}
                title={item.title}
                allow="autoplay"
                sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-popups allow-forms"
                onLoad={() => setLoaded(true)}
                style={{ width: size.width, height: size.height, transform: `scale(${size.scale})` }}
              />
            </>
          ) : (
            <div className="concepts__start">
              {item.live ? <button type="button" className="concepts__run" onClick={() => setRunning(true)}>{copy.run}</button> : null}
              <a href={item.url} target="_blank" rel="noopener" className={`concepts__run${item.live ? ' concepts__run--touch' : ''}`}>{copy.tab}</a>
            </div>
          )}
        </div>
      </div>

      <div className="concepts__strip">
        <button type="button" aria-label={copy.prev} onClick={() => select(at - 1)}>{ARROW}</button>
        <ul ref={strip} aria-label={copy.list}>
          {items.map((x, i) => (
            <li key={x.slug}>
              <a href={x.href} aria-current={i === at ? 'true' : undefined} onClick={(e) => pick(e, i)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/v2/images/river/orb/${x.slug}.webp`} alt="" width={384} height={240} loading="lazy" decoding="async" />
                <span>{x.title}</span>
              </a>
            </li>
          ))}
        </ul>
        <button type="button" aria-label={copy.next} onClick={() => select(at + 1)}>{ARROW}</button>
      </div>
    </div>
  );
}
