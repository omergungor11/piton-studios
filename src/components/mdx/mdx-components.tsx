import type { ReactNode } from 'react';
import NextLink from 'next/link';
import BlogFigure from '@/components/blog-visuals/blog-figure';

/**
 * MDX icinde kullanilabilen component'ler.
 * Grafik ve kutular server component — state yok, hook yok. Renkler tema degiskenlerinden
 * gelir, boylece acik/koyu temada ayni bilesenler calisir. Tek istisna `BlogFigure`:
 * sahneler `next/dynamic` ile yuklendigi icin istemci modulu (bkz. blog-visuals/index.tsx).
 */

/* ---------------------------------------------------------------- Callout */

type CalloutType = 'info' | 'tip' | 'warn' | 'key';

const CALLOUT_MARK: Record<CalloutType, string> = {
  info: 'i',
  tip: '+',
  warn: '!',
  key: '*',
};

export function Callout({
  type = 'info',
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className={`v2-blog-mdx-callout v2-blog-mdx-callout-${type}`}>
      <span className="v2-blog-mdx-callout-mark" aria-hidden="true">
        {CALLOUT_MARK[type]}
      </span>
      <div className="v2-blog-mdx-callout-body">
        {title && <p className="v2-blog-mdx-callout-title">{title}</p>}
        {children}
      </div>
    </aside>
  );
}

/* --------------------------------------------------------- Key takeaways */

/**
 * Yazinin ozeti — hem okuyucu hem de dil modelleri icin tek yerde toplanmis
 * cikarim listesi. Yazinin basina konur.
 */
export function KeyTakeaways({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="v2-blog-mdx-takeaways" aria-label={title}>
      <p className="v2-blog-mdx-takeaways-title">{title}</p>
      <ul className="v2-blog-mdx-takeaways-list">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------- Stat grid */

export function StatGrid({
  items,
}: {
  items: { value: string; label: string; note?: string }[];
}) {
  return (
    <div className="v2-blog-mdx-stats">
      {items.map((s, i) => (
        <div className="v2-blog-mdx-stat" key={i}>
          <span className="v2-blog-mdx-stat-value">{s.value}</span>
          <span className="v2-blog-mdx-stat-label">{s.label}</span>
          {s.note && <span className="v2-blog-mdx-stat-note">{s.note}</span>}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------- Bar chart */

type Bar = { label: string; value: number; note?: string; highlight?: boolean };

/**
 * Yatay cubuk grafik. CSS genislikleriyle cizilir — ekran okuyucular icin
 * isteğe bağlı açılır veri tablosu aynı değerleri metin olarak sunar.
 */
export function BarChart({
  title,
  caption,
  unit = '',
  data,
  max,
  dataTableLabel,
}: {
  title: string;
  caption?: string;
  unit?: string;
  data: Bar[];
  max?: number;
  dataTableLabel?: string;
}) {
  // Verilen max, veriden kucukse cubuklar cerceveyi tasardi — tavan her zaman veriyi kapsar.
  const ceiling = Math.max(max ?? 0, ...data.map((d) => d.value));

  return (
    <figure className="v2-blog-mdx-chart">
      <figcaption className="v2-blog-mdx-chart-head">
        <span className="v2-blog-mdx-chart-title">{title}</span>
        {caption && <span className="v2-blog-mdx-chart-caption">{caption}</span>}
      </figcaption>

      <div className="v2-blog-mdx-bars">
        {data.map((d, i) => {
          const pct = ceiling > 0 ? Math.max(1.5, (d.value / ceiling) * 100) : 0;
          return (
            <div className={`v2-blog-mdx-bar-row${d.highlight ? ' is-highlight' : ''}`} key={i}>
              <span className="v2-blog-mdx-bar-label">{d.label}</span>
              <span className="v2-blog-mdx-bar-track">
                <span className="v2-blog-mdx-bar-fill" style={{ width: `${pct}%` }} />
              </span>
              <span className="v2-blog-mdx-bar-value">
                {d.value.toLocaleString('tr-TR')}
                {unit}
                {d.note && <em className="v2-blog-mdx-bar-note">{d.note}</em>}
              </span>
            </div>
          );
        })}
      </div>
      {dataTableLabel && (
        <details className="v2-blog-mdx-chart-data">
          <summary>{dataTableLabel}</summary>
          <table>
            <caption>{title}{unit ? ` (${unit})` : ''}</caption>
            <tbody>{data.map((d) => (
              <tr key={d.label}>
                <th scope="row">{d.label}</th>
                <td>{d.value}{unit}{d.note ? ` — ${d.note}` : ''}</td>
              </tr>
            ))}</tbody>
          </table>
        </details>
      )}
    </figure>
  );
}

/* ----------------------------------------------------------- Trend chart */

type Series = { name: string; points: number[]; muted?: boolean };

const W = 720;
const H = 280;
const PAD_X = 46;
const PAD_TOP = 18;
const PAD_BOTTOM = 42;

/**
 * Cok serili cizgi grafik (inline SVG). Sabit viewBox + %100 genislik ile
 * responsive; renkler tema degiskenlerinden gelir.
 */
export function TrendChart({
  title,
  caption,
  labels,
  series,
  unit = '',
  max,
  dataTableLabel,
}: {
  title: string;
  caption?: string;
  labels: string[];
  series: Series[];
  unit?: string;
  max?: number;
  dataTableLabel?: string;
}) {
  const all = series.flatMap((s) => s.points);
  // Verilen max, seriden kucukse cizgi grafigin disina tasardi — tavan her zaman veriyi kapsar.
  const ceiling = Math.max(max ?? 0, Math.ceil(Math.max(...all) * 1.15));
  const plotW = W - PAD_X * 2;
  const plotH = H - PAD_TOP - PAD_BOTTOM;

  const x = (i: number) =>
    PAD_X + (labels.length > 1 ? (i / (labels.length - 1)) * plotW : plotW / 2);
  const y = (v: number) => PAD_TOP + plotH - (ceiling > 0 ? (v / ceiling) * plotH : 0);

  const gridValues = [0, 0.25, 0.5, 0.75, 1].map((r) => Number((ceiling * r).toFixed(2)));

  return (
    <figure className="v2-blog-mdx-chart">
      <figcaption className="v2-blog-mdx-chart-head">
        <span className="v2-blog-mdx-chart-title">{title}</span>
        {caption && <span className="v2-blog-mdx-chart-caption">{caption}</span>}
      </figcaption>

      <div className="v2-blog-mdx-legend">
        {series.map((s, i) => (
          <span className={`v2-blog-mdx-legend-item${s.muted ? ' is-muted' : ''}`} key={i}>
            <span className="v2-blog-mdx-legend-swatch" aria-hidden="true" />
            {s.name}
          </span>
        ))}
      </div>

      <svg
        className="v2-blog-mdx-svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={caption ? `${title} — ${caption}` : title}
        preserveAspectRatio="xMidYMid meet"
      >
        {gridValues.map((v, i) => (
          <g key={i}>
            <line
              x1={PAD_X}
              x2={W - PAD_X}
              y1={y(v)}
              y2={y(v)}
              className="v2-blog-mdx-svg-grid"
            />
            <text x={PAD_X - 10} y={y(v) + 4} className="v2-blog-mdx-svg-tick" textAnchor="end">
              {v}
              {unit}
            </text>
          </g>
        ))}

        {labels.map((label, i) => (
          <text
            key={label + i}
            x={x(i)}
            y={H - PAD_BOTTOM + 22}
            className="v2-blog-mdx-svg-tick"
            textAnchor="middle"
          >
            {label}
          </text>
        ))}

        {series.map((s, si) => (
          <g key={si} className={s.muted ? 'v2-blog-mdx-svg-serie is-muted' : 'v2-blog-mdx-svg-serie'}>
            <polyline
              className="v2-blog-mdx-svg-line"
              points={s.points.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
            />
            {s.points.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r={3.5} className="v2-blog-mdx-svg-dot" />
            ))}
          </g>
        ))}
      </svg>
      {dataTableLabel && (
        <details className="v2-blog-mdx-chart-data">
          <summary>{dataTableLabel}</summary>
          <table>
            <caption>{title}{unit ? ` (${unit})` : ''}</caption>
            <thead><tr><td />{series.map((s) => <th scope="col" key={s.name}>{s.name}</th>)}</tr></thead>
            <tbody>{labels.map((label, i) => (
              <tr key={`${label}-${i}`}>
                <th scope="row">{label}</th>
                {series.map((s) => <td key={s.name}>{s.points[i]}{unit}</td>)}
              </tr>
            ))}</tbody>
          </table>
        </details>
      )}
    </figure>
  );
}

/* ----------------------------------------------------------- Flow diagram */

type FlowStep = { label: string; ai: string; human: string };

/**
 * Sirali is akisi gorseli: her adimda yapay zekanin ve insanin rolu yan yana.
 * Numarali liste olarak render edilir — ekran okuyucu sirayi korur, grafik
 * kutusuyla ayni cerceveyi kullanir.
 */
export function FlowDiagram({
  title,
  caption,
  steps,
  aiLabel = 'Yapay zekâ',
  humanLabel = 'İnsan',
}: {
  title: string;
  caption?: string;
  steps: FlowStep[];
  aiLabel?: string;
  humanLabel?: string;
}) {
  return (
    <figure className="v2-blog-mdx-chart v2-blog-mdx-flow">
      <figcaption className="v2-blog-mdx-chart-head">
        <span className="v2-blog-mdx-chart-title">{title}</span>
        {caption && <span className="v2-blog-mdx-chart-caption">{caption}</span>}
      </figcaption>

      <ol className="v2-blog-mdx-flow-list">
        {steps.map((step, i) => (
          <li className="v2-blog-mdx-flow-step" key={step.label}>
            <span className="v2-blog-mdx-flow-n" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="v2-blog-mdx-flow-label">{step.label}</span>
            <span className="v2-blog-mdx-flow-role is-ai">
              <span className="v2-blog-mdx-flow-role-name">{aiLabel}</span>
              {step.ai}
            </span>
            <span className="v2-blog-mdx-flow-role is-human">
              <span className="v2-blog-mdx-flow-role-name">{humanLabel}</span>
              {step.human}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/* ----------------------------------------------------------------- Links */

/**
 * Markdown baglantilari: site ici olanlar next/link ile client-side gezinir,
 * disari acilanlar yeni sekmede ve rel korumasiyla acilir.
 */
function MdxLink({ href = '', children, ...rest }: React.ComponentProps<'a'>) {
  const isInternal = href.startsWith('/') || href.startsWith('#');

  if (isInternal) {
    return (
      <NextLink href={href} {...rest}>
        {children}
      </NextLink>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

export const mdxComponents = {
  a: MdxLink,
  BlogFigure,
  Callout,
  KeyTakeaways,
  StatGrid,
  BarChart,
  TrendChart,
  FlowDiagram,
};
