'use client';

import { Ambient, ArtFrame, Beam, Browser, Bubble, C, Cart, Check, Cube, Floor, Grid, Lines, Panel, Reflection, Spark, Stack, useArt } from '../kit';

/**
 * Efsane Cuma dersleri — ortada bir urun sayfasi: urun gorseli, ozellik satirlari, fiyat gecmisi cizgisi (en dusuk
 * nokta nabiz atiyor) ve taksit cipi. Solda erken planlama takvimi; sagda yapay zeka asistani (kup + sohbet balonu)
 * ve fiyat karsilastirma listesi, ikisinden de urun sayfasina isik akiyor. Altta onay isaretli sepet yuzuyor.
 */
export default function EfsaneCuma2026LessonsArt({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={190} r={270} />
      <Floor horizon={322} vx={320} />
      <Reflection cx={320} cy={338} rx={190} ry={12} opacity={0.4} />
      <Scene />
    </ArtFrame>
  );
}

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Erken planlama takvimi */}
      <Panel x={24} y={96} w={118} h={108}>
        <line x1={24} y1={118} x2={142} y2={118} stroke={C.line} strokeWidth="0.8" />
        <Grid x={34} y={126} cols={5} rows={3} cell={16} gap={5} hot={[1]} />
      </Panel>
      <Beam d="M142 150 C 160 150, 166 170, 184 170" delay={0.1} faint />

      {/* Urun sayfasi */}
      <rect x={184} y={60} width={262} height={258} rx="14" fill={C.accent} opacity="0.08" filter={`url(#${ids.bloom})`} />
      <Browser x={184} y={60} w={262} h={258} hot>
        <rect x={200} y={94} width={96} height={96} rx="8" fill={`url(#${ids.panelHot})`} stroke={C.accent} strokeWidth="0.8" />
        <rect x={226} y={120} width={44} height={44} rx="10" fill={C.accent} fillOpacity="0.3" />
        <Lines x={310} y={98} w={118} rows={4} gap={12} thick={4} accentFirst />
        <rect x={310} y={150} width={60} height={20} rx="10" fill={C.accent} fillOpacity="0.22" stroke={C.hot} strokeWidth="1" />
        <rect x={320} y={158} width={40} height={4} rx="2" fill={C.hot} />
        {/* Fiyat gecmisi */}
        <rect x={200} y={204} width={228} height={70} rx="8" fill={C.bg2} stroke={C.line} strokeWidth="0.8" />
        <Spark x={212} y={214} w={204} h={48} points={[0.6, 0.62, 0.55, 0.58, 0.5, 0.52, 0.3, 0.34]} />
        <circle className="sv-pulse" cx={212 + (204 / 7) * 6} cy={214 + 48 - 0.3 * 48} r={5} fill={C.hot} />
        {/* Taksit cipleri */}
        {[0, 1, 2].map((i) => (
          <rect key={i} x={200 + i * 58} y={284} width={50} height={18} rx="9" fill={i === 1 ? C.accent : 'transparent'} fillOpacity={i === 1 ? 0.25 : 1} stroke={i === 1 ? C.hot : C.line} strokeWidth="0.9" />
        ))}
      </Browser>

      {/* Yapay zeka asistani */}
      <Panel x={482} y={64} w={134} h={100} hot>
        <circle className="sv-pulse" cx={516} cy={114} r={20} fill="none" stroke={C.hot} strokeWidth="1" opacity="0.6" />
        <Cube x={516} y={116} s={16} hot />
      </Panel>
      <Bubble x={548} y={84} w={58} h={34} side="right" rows={2} hot />
      <Beam d="M482 120 C 466 120, 464 140, 446 140" delay={0.4} />

      {/* Fiyat karsilastirma listesi */}
      <Panel x={482} y={186} w={134} h={96}>
        <Stack x={496} y={198} w={84} count={5} gap={15} hotIndex={2} />
        <Check x={598} y={237} s={11} />
      </Panel>
      <Beam d="M482 234 C 466 234, 464 220, 446 220" delay={0.6} faint />

      {/* Sepet */}
      <g className="sv-float">
        <rect x={70} y={236} width={78} height={64} rx="12" fill={`url(#${ids.panel})`} stroke={C.line} strokeWidth="0.9" />
        <Cart x={100} y={268} s={26} />
        <circle cx={132} cy={250} r={9} fill={C.accent} fillOpacity="0.25" stroke={C.hot} strokeWidth="0.9" />
        <Check x={132} y={250} s={9} />
      </g>
    </g>
  );
}
