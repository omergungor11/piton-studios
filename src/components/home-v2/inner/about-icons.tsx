import type { CSSProperties } from 'react';

/**
 * Hakkımızda ikonları: Süreç ikonlarıyla (process-icon.tsx) aynı dil — ince çizgi + üçgen yüzeyler.
 * Çizgiler satır görününce çizilir (`is-revealed`), yüzeyler hover'da aydınlanır (about.css). Renk `currentColor`.
 */
type Icon = { lines: string[]; facets: string[] };

export const AREA_ICONS: Record<string, Icon> = {
  // Tarayıcı penceresi: tepe görseli ve metin satırları
  web: {
    lines: ['M6 12h52v40H6z', 'M6 20h52', 'M11 16h2M16 16h2', 'M12 46l10-16 9 11 5-5 8 10z', 'M40 28h12M40 34h8'],
    facets: ['M12 46l10-16 9 11z', 'M31 41l5-5 8 10z', 'M6 12h52L6 20z'],
  },
  // Özel yazılım: üst üste katmanlar
  product: {
    lines: ['M32 8 56 20 32 32 8 20z', 'M8 32l24 12 24-12', 'M8 44l24 12 24-12', 'M32 32v24'],
    facets: ['M32 8 56 20 32 32z', 'M8 20l24 12V8z', 'M8 32l24 12v12z'],
  },
  // Yapay zekâ: yüzeyli kıvılcım
  ai: {
    lines: ['M32 6 38 26 58 32 38 38 32 58 26 38 6 32 26 26z', 'M32 6v52M6 32h52', 'M50 8l2 6 6 2-6 2-2 6-2-6-6-2 6-2z'],
    facets: ['M32 6 38 26 32 32z', 'M58 32 38 38 32 32z', 'M32 58 26 38 32 32z', 'M6 32 26 26 32 32z'],
  },
  // Otomasyon: dönen iki ok
  automation: {
    lines: ['M12 30A20 20 0 0 1 48 18', 'M50 8v11H39', 'M52 34A20 20 0 0 1 16 46', 'M14 56V45h11', 'M24 38l8-14 8 14z'],
    facets: ['M24 38l8-14v14z', 'M32 24l8 14h-8z'],
  },
  // E-ticaret: yüzeyli alışveriş çantası
  commerce: {
    lines: ['M12 22h40l-4 34H16z', 'M24 22v-6a8 8 0 0 1 16 0v6', 'M12 22l20 34 20-34', 'M32 56V22'],
    facets: ['M12 22h20v34z', 'M32 22h20L32 56z', 'M12 22l4 34h16z'],
  },
  // Görünürlük: köşeli göz ve altıgen iris
  growth: {
    lines: ['M4 32 22 18h20l18 14-18 14H22z', 'M32 22 41 27v10l-9 5-9-5V27z', 'M23 27l18 10M41 27 23 37M32 22v20'],
    facets: ['M32 32 32 22 41 27z', 'M32 32 23 37V27z', 'M32 32 41 37 32 42z'],
  },
};

export const VALUE_ICONS: Icon[] = [
  // Hız: şimşek
  {
    lines: ['M36 4 14 36h16l-4 24 24-34H34z', 'M30 36 34 26'],
    facets: ['M36 4 14 36h16z', 'M34 26h16L26 60z'],
  },
  // Kalite: yüzeyli mücevher
  {
    lines: ['M10 22 20 10h24l10 12-22 32z', 'M10 22h44', 'M20 10l12 12 12-12', 'M22 22l10 32 10-32'],
    facets: ['M20 10l12 12H10z', 'M44 10 54 22H32z', 'M22 22l10 32 10-32z'],
  },
  // Şeffaflık: üst üste iki cam
  {
    lines: ['M8 20h30v32H8z', 'M26 10h30v32H26z', 'M30 46l18-18'],
    facets: ['M26 20h12v22H26z', 'M26 10h30L26 42z'],
  },
  // Sonuç: hedef ve ok
  {
    lines: ['M30 12 48 22v20L30 52 12 42V22z', 'M30 24 39 29v8l-9 5-9-5v-8z', 'M30 33 56 8', 'M48 8h8v8'],
    facets: ['M30 33 30 24 39 29z', 'M30 33 21 37v-8z', 'M30 33 39 37 30 42z'],
  },
];

export function AboutIcon({ icon }: { icon: Icon }) {
  return (
    <svg className="about-icon" viewBox="0 0 64 64" aria-hidden="true">
      {icon.facets.map((d, i) => (
        <path key={d} d={d} className="about-icon__facet" style={{ '--k': i } as CSSProperties} />
      ))}
      {icon.lines.map((d, i) => (
        <path key={d} d={d} pathLength={1} className="about-icon__line" style={{ '--k': i } as CSSProperties} />
      ))}
    </svg>
  );
}
