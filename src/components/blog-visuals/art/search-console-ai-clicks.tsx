'use client';

import { Ambient, ArtFrame, Bars, Beam, Browser, C, Chip, Floor, Lines, Panel, Reflection, Spark, useArt } from '../kit';

/**
 * Yapay zeka cevaplarindan gelen tiklamalarin olculmesi — solda bir arama sayfasi; ustte parlayan yapay zeka cevabi
 * kutusu ve icinde kaynak link cipleri (biri vurgulu), altinda iki klasik sonuc satiri. Vurgulu cipten saga, bir
 * olcum paneline isik cizgisi akiyor: panelde yukselen bir cizgi grafik ve gosterim / tiklama cubuklari.
 */
export default function SearchConsoleAiClicksArt({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={170} r={270} />
      <Floor horizon={322} vx={320} />
      <Reflection cx={320} cy={338} rx={220} ry={12} opacity={0.4} />
      <Scene />
    </ArtFrame>
  );
}

const RESULTS = [214, 252] as const;

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Arama sayfasi */}
      <Browser x={56} y={44} w={300} h={252}>
        <rect x={72} y={74} width={268} height={16} rx="8" fill="transparent" stroke={C.line} strokeWidth="0.9" />
        {/* Yapay zeka cevabi */}
        <rect x={72} y={102} width={268} height={94} rx="10" fill={C.accent} opacity="0.1" filter={`url(#${ids.bloom})`} />
        <rect x={72} y={102} width={268} height={94} rx="10" fill={`url(#${ids.panelHot})`} stroke={C.accent} strokeWidth="1" />
        <Lines x={88} y={116} w={236} rows={3} gap={12} thick={4} accentFirst />
        <Chip x={88} y={160} w={66} h={20} />
        <Chip x={162} y={160} w={66} h={20} hot />
        <Chip x={236} y={160} w={66} h={20} />
        {/* Klasik sonuclar */}
        {RESULTS.map((y) => (
          <g key={y}>
            <rect x={72} y={y} width={268} height={30} rx="7" fill="transparent" stroke={C.line} strokeWidth="0.8" />
            <Lines x={86} y={y + 9} w={190} rows={2} gap={9} thick={3} />
          </g>
        ))}
      </Browser>

      {/* Tiklama yolu */}
      <Beam d="M228 170 C 300 150, 360 120, 410 120" delay={0.2} width={1.8} />
      <circle className="sv-pulse" cx={195} cy={170} r={14} fill="none" stroke={C.hot} strokeWidth="1" opacity="0.6" />

      {/* Olcum paneli */}
      <rect x={410} y={70} width={180} height={208} rx="12" fill={C.accent} opacity="0.06" filter={`url(#${ids.bloom})`} />
      <Panel x={410} y={70} w={180} h={208} hot>
        <Lines x={426} y={86} w={90} rows={1} gap={10} thick={4} accentFirst />
        <Spark x={426} y={104} w={148} h={70} points={[0.18, 0.3, 0.26, 0.44, 0.52, 0.7, 0.82]} />
        <rect x={424} y={186} width={152} height={1} fill={C.line} />
        <Bars x={426} y={196} w={148} h={64} values={[0.82, 0.36, 0.9, 0.42, 0.95, 0.5]} hotIndex={5} />
      </Panel>
    </g>
  );
}
