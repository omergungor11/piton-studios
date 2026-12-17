/**
 * Süreç adımlarının ikonları: hepsi üçgen yüzeylerden kurulur (sitenin küre ve logo dili). Çizgiler adım görününce
 * çizilir, yüzeyler adım etkinken aydınlanır (home-v2-sections.css). Sıra: keşif, teklif, tasarım, geliştirme, yayın, destek.
 */
type Icon = { lines: string[]; facets: string[] };

const ICONS: Icon[] = [
  {
    // Büyüteç: altıgen mercek, altı yüzey
    lines: ['M27 8 43 17v18L27 44 11 35V17z', 'M11 17 43 35M43 17 11 35M27 8v36', 'M40 37l5-3 13 16-6 6z', 'M45 34l7 22'],
    facets: ['M27 26 27 8 43 17z', 'M27 26 11 35 11 17z', 'M27 26 43 35 27 44z', 'M40 37l5-3 7 22z'],
  },
  {
    // Teklif: katlı köşeli belge, onay
    lines: ['M13 6h26l12 12v40H13z', 'M39 6v12h12', 'M39 6 51 18', 'M21 24h14M21 32h22', 'M22 45l7 7 14-14', 'M13 58 29 52'],
    facets: ['M39 6v12h12z', 'M22 45l7 7-16 6z', 'M29 52l14-14 8 20z', 'M13 6h26L13 24z'],
  },
  {
    // Tasarım: kalem ucu ve tutamaçlar
    lines: ['M32 6 46 32 32 50 18 32z', 'M32 6v26M18 32h28', 'M32 32v18', 'M10 58h44', 'M10 54.500v7M54 54.500v7', 'M32 50v8'],
    facets: ['M32 6 46 32H32z', 'M18 32h14v18z', 'M32 6 18 32h14z', 'M32 50 46 32H32z'],
  },
  {
    // Geliştirme: köşeli parantezler arasında küp
    lines: ['M14 18 4 32l10 14', 'M50 18l10 14-10 14', 'M32 16l13 8v16l-13 8-13-8V24z', 'M19 24l13 8 13-8M32 32v16', 'M19 40 32 32M45 40 32 32'],
    facets: ['M32 16l13 8-13 8z', 'M19 24l13 8-13 8z', 'M32 32v16l13-8z', 'M45 24v16l-13-8z'],
  },
  {
    // Yayın: kâğıt uçak
    lines: ['M58 7 6 28l17 9z', 'M58 7 23 37v19l10-13', 'M58 7 46 52 23 37', 'M33 43l13 9', 'M4 46l8-5M6 57l10-7'],
    facets: ['M58 7 6 28l17 9z', 'M58 7 46 52 33 43z', 'M23 37v19l10-13z', 'M58 7 23 37l10 6z'],
  },
  {
    // Destek ve büyüme: yükselen yüzeyli tepeler
    lines: ['M4 56 16 38l12 18z', 'M20 44 32 24l16 32H28', 'M38 36 49 14l11 42H48', 'M16 38v18M32 24v32M49 14l-1 42', 'M8 24 24 10M24 10h-9M24 10v9'],
    facets: ['M16 38v18h12z', 'M32 24v32h16z', 'M49 14l-1 42h12z', 'M38 36 49 14l-1 42z'],
  },
];

export default function ProcessIcon({ step }: { step: number }) {
  const icon = ICONS[step];
  return (
    <svg className="step-icon" viewBox="0 0 64 64" aria-hidden="true">
      {icon.facets.map((d, i) => (
        <path key={d} d={d} className="step-icon__facet" style={{ '--k': i } as React.CSSProperties} />
      ))}
      {icon.lines.map((d, i) => (
        <path key={d} d={d} pathLength={1} className="step-icon__line" style={{ '--k': i } as React.CSSProperties} />
      ))}
    </svg>
  );
}
