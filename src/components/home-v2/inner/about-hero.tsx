import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { PROJECT_LIST_WORKS } from '@/lib/project-list';
import { TIMELINE } from '@/lib/studio-stats';

/**
 * Hakkımızda açılışının arka planı (Ömer, 2026-12-21: "ekran duvarı + grafik"). İkisi de portfolyodan üretilir:
 * - `AboutWall`: hero'nun tamamında eğik sütunlarda yavaş akan gerçek proje ekranları, gri ve soluk; metnin arkasında daha da soluklaşır.
 * - `AboutChart`: yıllara göre proje sayısı; son yıl vurgulu. Proje eklenince kendiliğinden güncellenir.
 * Hareket CSS'te (about.css): yalnız sayfa açılınca (`.hv2.loaded`) oynar, hareketi azalt açıkken durur.
 */

/** Duvardaki görüntü sayısı (altı sütun). Görseller 960×540 webp; sayfaya ~0,75 MB ekler. */
const WALL_SIZE = 24;
const COLUMNS = 6;

const RIVER = join(process.cwd(), 'public/v2/images/river');
const WALL = PROJECT_LIST_WORKS.filter((w) => existsSync(join(RIVER, `${w.slug}.webp`)))
  .slice(0, WALL_SIZE)
  .map((w) => w.slug);

export function AboutWall() {
  const columns = Array.from({ length: COLUMNS }, (_, c) => WALL.filter((_, i) => i % COLUMNS === c));
  return (
    <div className="inner-about-wall" aria-hidden="true">
      {columns.map((slugs, c) => (
        <div key={c} className="inner-about-wall__col" style={{ '--c': c } as React.CSSProperties}>
          {/* Sütun iki kez yazılır: yarısı kadar kayınca başa döner, dikiş görünmez. */}
          {[...slugs, ...slugs].map((slug, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={`${slug}-${i}`} src={`/v2/images/river/${slug}.webp`} alt="" width={960} height={540} decoding="async" fetchPriority="low" />
          ))}
        </div>
      ))}
    </div>
  );
}

/* Grafik ölçüleri (viewBox birimi). */
const W = 420;
const H = 380;
const PAD_X = 22;
const TOP = 58;
const BASE = 330;

/** Fritsch–Carlson monoton eğrisi: yıllar arasında aşmadan yumuşak geçer. */
function monotonePath(points: [number, number][]) {
  const n = points.length;
  if (n < 2) return '';
  const d = points.slice(0, -1).map(([x, y], i) => (points[i + 1][1] - y) / (points[i + 1][0] - x));
  const m = points.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2));
  let path = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    const h = (x1 - x0) / 3;
    path += ` C${x0 + h},${y0 + m[i] * h} ${x1 - h},${y1 - m[i + 1] * h} ${x1},${y1}`;
  }
  return path;
}

export function AboutChart({ label }: { label: string }) {
  const data = TIMELINE.map(({ year, count }) => ({ year, count }));
  const max = Math.max(1, ...data.map((d) => d.count));
  const x = (i: number) => PAD_X + (i * (W - PAD_X * 2)) / Math.max(1, data.length - 1);
  const y = (v: number) => BASE - (v / max) * (BASE - TOP);
  const points = data.map((d, i) => [x(i), y(d.count)] as [number, number]);
  const line = monotonePath(points);
  const last = data.length - 1;

  return (
    <figure className="inner-about-chart" data-arrive="">
      <figcaption className="inner-about-chart__label">{label}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${label}: ${data.map((d) => `${d.year} ${d.count}`).join(', ')}`}>
        <defs>
          <linearGradient id="about-chart-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#B71727" stopOpacity="0.2" />
            <stop offset="0.55" stopColor="currentColor" stopOpacity="0.05" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="about-chart-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.35" />
            <stop offset="0.75" stopColor="currentColor" stopOpacity="0.75" />
            <stop offset="1" stopColor="#B71727" />
          </linearGradient>
        </defs>
        {data.map((d, i) => (
          <g key={d.year}>
            <line className="inner-about-chart__grid" x1={x(i)} x2={x(i)} y1={TOP - 14} y2={BASE} />
            <text className="inner-about-chart__year" x={x(i)} y={BASE + 30} textAnchor="middle">{d.year}</text>
          </g>
        ))}
        <line className="inner-about-chart__axis" x1={PAD_X - 12} x2={W - PAD_X + 12} y1={BASE} y2={BASE} />
        <path className="inner-about-chart__area" d={`${line} L${x(last)},${BASE} L${x(0)},${BASE} Z`} fill="url(#about-chart-area)" />
        <path className="inner-about-chart__line" d={line} pathLength={1} stroke="url(#about-chart-line)" />
        {data.map((d, i) => {
          const [px, py] = points[i];
          const end = i === last;
          return (
            <g key={d.year} className={`inner-about-chart__point${end ? ' is-last' : ''}`} style={{ '--i': i } as React.CSSProperties}>
              {end ? <circle className="inner-about-chart__halo" cx={px} cy={py} r={13} /> : null}
              <circle cx={px} cy={py} r={end ? 5.5 : 3.5} />
              <text x={px} y={py - (end ? 22 : 13)} textAnchor="middle">{d.count}</text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
