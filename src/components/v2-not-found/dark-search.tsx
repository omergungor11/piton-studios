'use client';

import '@/styles/v2/pages/not-found.css';

import { useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import NextLink from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/components/navigation/intent-link';
import { REDUCED_MOTION, useMediaQuery } from '@/components/v2/scroll-frame';

export type NfLink = { href: '/' | '/projects' | '/services' | '/pricing' | '/blog' | '/contact'; label: string };
export type NfCandidate = { path: string; label: string };

export interface DarkSearchProps {
  links: NfLink[];
  candidates: NfCandidate[];
  /** Kürenin içinde akan proje görüntüleri (previews.desktop). */
  wall: string[];
}

/** Levenshtein; iki satırlık tampon. */
function distance(a: string, b: string) {
  if (a === b) return 0;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

const lastSegment = (p: string) => p.slice(p.lastIndexOf('/') + 1);

/**
 * Yazılan adrese en yakın gerçek sayfa (aynı dilin yerel yolları). Tam yol ya da son parça (proje / hizmet adı)
 * küçük bir yazım farkıyla eşleşmeli; en iyi iki aday eşit uzaklıktaysa emin değiliz, öneri yok.
 */
function suggest(rawPath: string, candidates: NfCandidate[]): NfCandidate | null {
  let input = rawPath;
  try {
    input = decodeURIComponent(rawPath);
  } catch {
    /* bozuk yüzde kodlaması: ham yol */
  }
  input = input.toLowerCase().replace(/\/+$/, '').slice(0, 160);
  if (!input) return null;
  const seg = lastSegment(input);

  let best: { c: NfCandidate; score: number } | null = null;
  let second = Infinity;
  for (const c of candidates) {
    const target = c.path.toLowerCase();
    const full = distance(input, target);
    let score = full <= Math.max(2, Math.round(target.length * 0.18)) ? full : Infinity;
    const cseg = lastSegment(target);
    if (seg.length >= 4 && cseg.length >= 4) {
      const d = distance(seg, cseg);
      if (d <= Math.max(1, Math.round(cseg.length * 0.25))) score = Math.min(score, d + 1);
    }
    if (score === Infinity) continue;
    if (!best || score < best.score) {
      if (best) second = best.score;
      best = { c, score };
    } else if (score < second && c.path !== best.c.path) {
      second = score;
    }
  }
  if (!best || best.score === 0 || second === best.score) return null;
  return best.c;
}

/**
 * 404 "Karanlıkta ara": siyah ekran, imleci izleyen ışık küresi. Kürenin içinde 404 rakamlarının arkasından gerçek
 * projeler akar ve sayfa bağlantıları görünür. Klavyede bağlantıya odaklanınca küre oraya gider; dokunmatikte küre
 * sürüklenir ve bağlantılar ayrıca açık liste olarak durur; hareket azaltmada küre yok, her şey sabit ve görünür.
 * Küre ve kırpma karede bir doğrudan DOM'a yazılır (transform + clip-path), döngü yalnız sayfa görünürken döner.
 */
export default function DarkSearch({ links, candidates, wall }: DarkSearchProps) {
  const t = useTranslations('v2About.notFound');
  const tn = useTranslations('notFound');
  const stageRef = useRef<HTMLElement>(null);
  const inRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const input = useRef({ x: 0, y: 0, at: -Infinity, hold: false, drag: false });
  const coarse = useMediaQuery('(pointer: coarse)');
  const [hint, setHint] = useState<NfCandidate | null>(null);
  const maskId = `v2nf${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  useEffect(() => {
    // Öneri yalnız istemcide: adres metni HTML'e basılmaz, yalnız karşılaştırılır.
    const found = suggest(window.location.pathname, candidates);
    const id = requestAnimationFrame(() => setHint(found));
    return () => cancelAnimationFrame(id);
  }, [candidates]);

  useEffect(() => {
    const stage = stageRef.current;
    const layer = inRef.current;
    const ball = ballRef.current;
    if (!stage || !layer || !ball) return;
    const reduce = window.matchMedia(REDUCED_MOTION);

    let W = 0;
    let H = 0;
    let R = 0;
    const pos = { x: 0, y: 0 };
    const measure = () => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      R = Math.round(W < 700 ? Math.min(W * 0.42, H * 0.27) : Math.min(W * 0.25, H * 0.36));
      ball.style.width = `${R * 2}px`;
      ball.style.height = `${R * 2}px`;
      if (!pos.x) {
        pos.x = W * 0.6;
        pos.y = H * (W < 700 ? 0.33 : 0.45);
      }
    };
    const paint = () => {
      layer.style.clipPath = `circle(${R}px at ${pos.x.toFixed(1)}px ${pos.y.toFixed(1)}px)`;
      ball.style.transform = `translate3d(${(pos.x - R).toFixed(1)}px, ${(pos.y - R).toFixed(1)}px, 0)`;
    };

    let raf = 0;
    let visible = true;
    let prev = 0;
    const loop = (now: number) => {
      raf = 0;
      const dt = prev ? Math.min(64, now - prev) : 16.7;
      prev = now;
      const s = input.current;
      const idle = !s.hold && !s.drag && now - s.at > 2200;
      let tx = s.x;
      let ty = s.y;
      if (idle) {
        // Dar ekranda rakamlar üst yarıda: gezinme oraya yakın kalır.
        const narrow = W < 700;
        tx = W * (0.5 + (narrow ? 0.14 : 0.2) * Math.cos(now / 2600));
        ty = H * ((narrow ? 0.33 : 0.44) + (narrow ? 0.07 : 0.12) * Math.sin(now / 1900));
      }
      const k = 1 - Math.pow(1 - (s.drag ? 0.35 : idle ? 0.04 : 0.12), dt / 16.7);
      pos.x += (tx - pos.x) * k;
      pos.y += (ty - pos.y) * k;
      paint();
      if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && visible && !reduce.matches && !document.hidden) {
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
        layer.style.clipPath = '';
        return;
      }
      paint();
      start();
    };

    // Klavye: bağlantıya odaklanınca küre onun üstüne gider ve odak sürdükçe orada kalır.
    const onFocusIn = (e: FocusEvent) => {
      const a = (e.target as HTMLElement).closest('a');
      if (!a || !layer.contains(a)) return;
      const r = a.getBoundingClientRect();
      const sr = stage.getBoundingClientRect();
      input.current.x = r.left - sr.left + r.width / 2;
      input.current.y = r.top - sr.top + r.height / 2;
      input.current.hold = true;
      start();
    };
    const onFocusOut = () => {
      input.current.hold = false;
      input.current.at = performance.now();
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(stage);
    const ro = new ResizeObserver(settle);
    ro.observe(stage);
    layer.addEventListener('focusin', onFocusIn);
    layer.addEventListener('focusout', onFocusOut);
    document.addEventListener('visibilitychange', onVisibility);
    reduce.addEventListener('change', settle);
    settle();
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      layer.removeEventListener('focusin', onFocusIn);
      layer.removeEventListener('focusout', onFocusOut);
      document.removeEventListener('visibilitychange', onVisibility);
      reduce.removeEventListener('change', settle);
    };
  }, []);

  const point = (e: ReactPointerEvent) => {
    const sr = stageRef.current?.getBoundingClientRect();
    if (!sr) return;
    input.current.x = e.clientX - sr.left;
    input.current.y = e.clientY - sr.top;
    input.current.at = performance.now();
  };
  const onStageMove = (e: ReactPointerEvent) => {
    if (e.pointerType === 'mouse' || input.current.drag) point(e);
  };
  // Dokunmatik: küreyi tutup sürükle (küre kendi alanında sayfa kaydırmasını kapatır), başka yere dokununca küre oraya gelir.
  const onStageDown = (e: ReactPointerEvent) => {
    if (e.pointerType !== 'mouse') point(e);
  };
  const onBallDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (input.current.drag) return;
    input.current.drag = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    point(e);
  };
  const endDrag = () => {
    input.current.drag = false;
    input.current.at = performance.now();
  };

  const rows = [0, 1, 2, 3, 4].map((i) => {
    const shift = (i * 3) % wall.length;
    return [...wall.slice(shift), ...wall.slice(0, shift)];
  });

  return (
    <section
      ref={stageRef}
      className="v2-nf"
      data-v2-surface="dark"
      onPointerMove={onStageMove}
      onPointerDown={onStageDown}
    >
      <svg className="v2-nf__digits v2-nf__digits--ghost" viewBox="60 20 1480 860" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <text x="800" y="665" textAnchor="middle">
          404
        </text>
      </svg>

      <div ref={inRef} className="v2-nf__in">
        <div className="v2-nf__wall" aria-hidden="true">
          {rows.map((row, i) => (
            <div key={i} className="v2-nf__row">
              {[...row, ...row].map((src, j) => (
                <Image key={j} src={src} alt="" width={320} height={200} sizes="(max-width: 899px) 180px, 320px" className="v2-nf__shot" />
              ))}
            </div>
          ))}
        </div>
        <svg className="v2-nf__digits v2-nf__digits--cover" viewBox="60 20 1480 860" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse" x="-6000" y="-6000" width="13600" height="12900">
              <rect x="-6000" y="-6000" width="13600" height="12900" fill="#fff" />
              <text x="800" y="665" textAnchor="middle" fill="#000">
                404
              </text>
            </mask>
          </defs>
          <rect x="-6000" y="-6000" width="13600" height="12900" mask={`url(#${maskId})`} className="v2-nf__cover" />
        </svg>
        <nav className="v2-nf__links" aria-label={tn('suggest')} aria-hidden={coarse || undefined}>
          <ul>
            {links.map((l) => (
              <li key={l.label}>
                <Link href={l.href} tabIndex={coarse ? -1 : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div
        ref={ballRef}
        className="v2-nf__ball"
        aria-hidden="true"
        onPointerDown={onBallDown}
        onPointerMove={(e) => input.current.drag && point(e)}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      />

      <div className="v2-nf__foot">
        <h1 className="v2-nf__title">
          <span className="v2-nf__title--fine">{t('title')}</span>
          <span className="v2-nf__title--coarse">{t('titleTouch')}</span>
          <span className="v2-nf__title--still">{tn('title')}</span>
        </h1>
        <nav className="v2-nf__list" aria-label={tn('suggest')}>
          <ul>
            {links.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="v2-button v2-button--ghost">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="v2-nf__bar">
          <p className="v2-label">{t('status')}</p>
          {hint ? (
            <p className="v2-nf__hint">
              {t.rich('suggest', {
                page: hint.label,
                link: (chunks) => (
                  <NextLink href={hint.path} className="v2-link">
                    {chunks}
                  </NextLink>
                ),
              })}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
