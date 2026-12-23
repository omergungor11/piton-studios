'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import './sector-map.css';

export interface MapSector {
  slug: string;
  name: string;
  pain: string;
  href: string;
  services: string[];
  /** Ekran görüntüsü olan ilk üç iş; yoksa kart `lines`'ı yazar. */
  shots: { slug: string; title: string }[];
  lines: string[];
}
export interface MapService {
  slug: string;
  name: string;
  href: string;
  /** "Bu hizmeti … sektörde öneriyoruz." */
  note: string;
}
interface Copy {
  label: string;
  title: string;
  sectorPage: string;
  servicePage: string;
  sectorsList: string;
  servicesList: string;
}
type Pick = { type: 'sector' | 'service'; slug: string };
type Curve = { sector: string; service: string; d: string };

const ROTATE_MS = 2600;
const shotSrc = (slug: string) => `/v2/images/river/${slug}.webp`;

const ARROW = (
  <svg className="text-link__arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

function Card({ lines }: { lines: string[] }) {
  return <div className="sector-map__card">{lines.map((line) => <span key={line}>{line}</span>)}</div>;
}

function Shot({ sector, index = 0 }: { sector: MapSector; index?: number }) {
  const shot = sector.shots[index];
  if (!shot) return <Card lines={sector.lines} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={shotSrc(shot.slug)} alt={shot.title} width={960} height={540} loading="lazy" decoding="async" />;
}

/**
 * Sektörler sayfasının bağlantı şeması: solda sektörler, sağda hizmetler, seçilenin çizgileri kırmızı.
 * Üzerine gelme, odak ve dokunma seçer; sağ üstteki metin ve ekran görüntüsü seçime göre değişir.
 * Telefonda (≤899px) çizgi yok: aynı veri açılır listede, hizmetler dal olarak.
 */
export default function SectorMap({ sectors, services, copy }: { sectors: MapSector[]; services: MapService[]; copy: Copy }) {
  const box = useRef<HTMLDivElement>(null);
  const [pick, setPick] = useState<Pick>({ type: 'sector', slug: sectors[0].slug });
  const [turn, setTurn] = useState(0);
  const [curves, setCurves] = useState<Curve[]>([]);
  const [open, setOpen] = useState<string | null>(sectors[0].slug);
  const touched = useRef(false);

  const sector = pick.type === 'sector' ? sectors.find((s) => s.slug === pick.slug)! : null;
  const service = pick.type === 'service' ? services.find((s) => s.slug === pick.slug)! : null;
  const shotCount = sector?.shots.length ?? 0;

  const select = useCallback((next: Pick) => {
    setPick((now) => (now.type === next.type && now.slug === next.slug ? now : next));
    setTurn(0);
  }, []);

  // Çizgilerin uçları yazının gerçek genişliğinden ölçülür; boyut ya da font değişince yeniden çizilir.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const draw = () => {
      const frame = el.getBoundingClientRect();
      if (!frame.height) return;
      const end = (slug: string, side: 'sector' | 'service') => {
        const link = el.querySelector<HTMLElement>(`[data-${side}="${slug}"]`)!;
        const range = document.createRange();
        range.selectNodeContents(link);
        const text = range.getBoundingClientRect();
        const row = link.getBoundingClientRect();
        return [(side === 'sector' ? text.right + 12 : text.left - 12) - frame.left, row.top + row.height / 2 - frame.top];
      };
      setCurves(
        sectors.flatMap((s) =>
          s.services.map((id) => {
            const [x1, y1] = end(s.slug, 'sector');
            const [x2, y2] = end(id, 'service');
            const c = (x2 - x1) / 2;
            return { sector: s.slug, service: id, d: `M${x1} ${y1}C${x1 + c} ${y1} ${x2 - c} ${y2} ${x2} ${y2}` };
          }),
        ),
      );
    };
    const observer = new ResizeObserver(draw);
    observer.observe(el);
    let live = true;
    document.fonts.ready.then(() => live && draw());
    return () => {
      live = false;
      observer.disconnect();
    };
  }, [sectors]);

  useEffect(() => {
    if (shotCount < 2 || !box.current?.offsetHeight) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || box.current.closest('.reduce-motion')) return;
    // Açılış ekranı sürerken dönmez: ilk proje ziyaretçi sayfayı gördükten sonra en az bir tur ekranda kalır.
    const root = box.current.closest('.hv2');
    let seen = false;
    const timer = window.setInterval(() => {
      if (root?.matches('.loading, .intro-pending')) return;
      if (seen) setTurn((n) => n + 1);
      seen = true;
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [pick, shotCount]);

  const linked = (type: Pick['type'], slug: string) => {
    if (pick.type === type) return pick.slug === slug;
    return type === 'service' ? sector!.services.includes(slug) : sectors.find((s) => s.slug === slug)!.services.includes(pick.slug);
  };
  const rowClass = (type: Pick['type'], slug: string) =>
    `sector-map__row${linked(type, slug) ? ' is-on' : ''}${pick.type === type && pick.slug === slug ? ' is-main' : ''}`;
  const rowProps = (type: Pick['type'], slug: string) => ({
    onPointerEnter: (e: { pointerType: string }) => e.pointerType !== 'touch' && select({ type, slug }),
    onPointerDown: (e: { pointerType: string }) => {
      touched.current = e.pointerType === 'touch';
    },
    onFocus: () => !touched.current && select({ type, slug }),
    // Dokunmatikte üzerine gelme yok: ilk dokunuş seçer, ikincisi sayfaya gider.
    onClick: (e: MouseEvent) => {
      if (!touched.current || (pick.type === type && pick.slug === slug)) return;
      e.preventDefault();
      select({ type, slug });
    },
  });

  const lit = (curve: Curve) => (pick.type === 'sector' ? curve.sector : curve.service) === pick.slug;
  const frames = sector ? [turn - 1, turn].filter((n) => n >= 0) : [];
  const heading = sector?.name ?? service!.name;

  return (
    <div className="sector-map">
      <div className="sector-map__head">
        <div>
          <p className="section-label"><span>01</span>{copy.label}</p>
          <h1 className="home-section__heading sector-map__title">{copy.title}</h1>
        </div>
        <div className="sector-map__panel">
          <div className="sector-map__text">
            <p className="sector-map__name">{heading}</p>
            <p className="sector-map__pain">{sector?.pain ?? service!.note}</p>
            <a href={(sector ?? service!).href} className="text-link" data-reveal="none">{sector ? copy.sectorPage : copy.servicePage} {ARROW}</a>
          </div>
          <div className="sector-map__screen">
            {sector ? (
              frames.map((n) => (
                <div key={`${sector.slug}-${n}`} className="sector-map__frame">
                  <Shot sector={sector} index={shotCount ? n % shotCount : 0} />
                </div>
              ))
            ) : (
              <div key={service!.slug} className="sector-map__frame">
                <Card lines={sectors.filter((s) => s.services.includes(service!.slug)).slice(0, 5).map((s) => s.name)} />
              </div>
            )}
          </div>
        </div>
      </div>

      <div ref={box} className="sector-map__diagram" data-cursor-wrap="none">
        <svg aria-hidden="true" focusable="false">
          {/* Yanan çizgiler en üstte kalsın diye sonda çizilir. */}
          {curves.filter((c) => !lit(c)).map((c) => <path key={`${c.sector}-${c.service}`} d={c.d} />)}
          {curves.filter(lit).map((c) => <path key={`on-${pick.type}-${c.sector}-${c.service}`} className="is-on" d={c.d} pathLength={1} />)}
        </svg>
        <ul aria-label={copy.sectorsList}>
          {sectors.map((s) => (
            <li key={s.slug}><a href={s.href} data-sector={s.slug} className={rowClass('sector', s.slug)} {...rowProps('sector', s.slug)}>{s.name}</a></li>
          ))}
        </ul>
        <ul aria-label={copy.servicesList} data-nav-compact="">
          {services.map((s) => (
            <li key={s.slug}><a href={s.href} data-service={s.slug} className={rowClass('service', s.slug)} {...rowProps('service', s.slug)}>{s.name}</a></li>
          ))}
        </ul>
      </div>

      <ul className="sector-map__phone">
        {sectors.map((s) => (
          <li key={s.slug} className={open === s.slug ? 'is-open' : undefined}>
            <button type="button" aria-expanded={open === s.slug} aria-controls={`sector-${s.slug}`} onClick={() => setOpen(open === s.slug ? null : s.slug)}>
              {s.name}
              <span aria-hidden="true"></span>
            </button>
            <div id={`sector-${s.slug}`} className="sector-map__fold">
              <div className="sector-map__screen"><Shot sector={s} /></div>
              <p>{s.pain}</p>
              <ul className="sector-map__branches">
                {s.services.map((id) => {
                  const item = services.find((x) => x.slug === id)!;
                  return <li key={id}><a href={item.href}>{item.name}</a></li>;
                })}
              </ul>
              <a href={s.href} className="text-link" data-reveal="none">{copy.sectorPage} {ARROW}</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
