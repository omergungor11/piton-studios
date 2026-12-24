'use client';

import { Ambient, ArtFrame, Arrow, Beam, Bubble, C, Cart, Check, Cross, Cube, Grid, Lines, Panel, Spark, Stack, useArt } from '../kit';

/**
 * Karar yolculugu: erken planlama takvimi -> uc kaynak (fiyat gecmisi grafigi, fiyat karsilastirma listesi, yapay zeka
 * asistani) -> hepsinin okudugu seffaf urun sayfasi (fiyat gecmisi, ozellik tablosu, taksit) -> sepet -> onayli siparis.
 * Altta son gune birakilmis, bilgisi eksik urun karti kesik cizgiyle carpiya dusuyor.
 */
export default function EfsaneCuma2026LessonsFigure({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={180} r={280} />
      <Scene />
    </ArtFrame>
  );
}

const SOURCES = [40, 124, 208];

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Takvim */}
      <Panel x={12} y={108} w={88} h={84}>
        <line x1={12} y1={126} x2={100} y2={126} stroke={C.line} strokeWidth="0.8" />
        <Grid x={22} y={134} cols={4} rows={2} cell={14} gap={5} hot={[1]} />
      </Panel>

      {/* Uc kaynak */}
      {SOURCES.map((y, i) => (
        <g key={y}>
          <Beam d={`M100 150 C 116 150, 118 ${y + 32}, 136 ${y + 32}`} delay={0.1 + i * 0.1} faint />
          <Panel x={136} y={y} w={104} h={64} hot={i === 2}>
            {i === 0 && <Spark x={148} y={y + 14} w={80} h={36} points={[0.7, 0.65, 0.72, 0.5, 0.55, 0.25]} />}
            {i === 1 && <Stack x={150} y={y + 12} w={76} count={3} gap={14} hotIndex={0} />}
            {i === 2 && (
              <g>
                <Cube x={164} y={y + 34} s={14} hot />
                <Bubble x={184} y={y + 12} w={46} h={28} side="left" rows={2} />
              </g>
            )}
          </Panel>
          <Beam d={`M240 ${y + 32} C 258 ${y + 32}, 262 170, 280 170`} delay={0.4 + i * 0.1} faint={i === 1} />
        </g>
      ))}

      {/* Seffaf urun sayfasi */}
      <rect x={280} y={92} width={142} height={156} rx="14" fill={C.accent} opacity="0.12" filter={`url(#${ids.bloom})`} />
      <Panel x={280} y={92} w={142} h={156} hot>
        <rect x={292} y={104} width={44} height={44} rx="6" fill={`url(#${ids.panelHot})`} stroke={C.accent} strokeWidth="0.8" />
        <Lines x={346} y={108} w={64} rows={3} gap={11} thick={4} accentFirst />
        <rect x={292} y={158} width={118} height={36} rx="6" fill={C.bg2} stroke={C.line} strokeWidth="0.8" />
        <Spark x={300} y={164} w={102} h={24} points={[0.6, 0.55, 0.6, 0.45, 0.3]} fill={false} />
        <rect x={292} y={204} width={56} height={6} rx="3" fill={C.faint} />
        <rect x={292} y={216} width={40} height={6} rx="3" fill={C.faint} />
        <rect x={356} y={208} width={54} height={18} rx="9" fill={C.accent} fillOpacity="0.25" stroke={C.hot} strokeWidth="1" />
      </Panel>

      {/* Sepet -> siparis */}
      <Beam d="M422 170 L 452 170" delay={0.8} />
      <Arrow x={452} y={170} s={7} />
      <Panel x={456} y={130} w={70} h={80}>
        <Cart x={490} y={168} s={28} />
      </Panel>
      <Beam d="M526 170 L 550 170" delay={1.0} />
      <Arrow x={550} y={170} s={7} />
      <Panel x={554} y={130} w={72} h={80}>
        <circle cx={590} cy={170} r={18} fill={C.accent} fillOpacity="0.2" stroke={C.hot} strokeWidth="1.1" />
        <Check x={590} y={170} s={16} />
      </Panel>

      {/* Son gune birakilmis, eksik urun */}
      <g opacity="0.55">
        <rect x={290} y={284} width={110} height={56} rx="8" fill="none" stroke={C.line} strokeWidth="1" strokeDasharray="4 5" />
        <rect x={300} y={294} width={34} height={34} rx="5" fill="none" stroke={C.line} strokeWidth="0.8" strokeDasharray="3 4" />
        <Lines x={344} y={300} w={44} rows={2} gap={11} thick={3} />
      </g>
      <path d="M400 312 C 440 312, 460 320, 494 320" fill="none" stroke={C.line} strokeWidth="1" strokeDasharray="3 6" />
      <circle cx={508} cy={320} r={13} fill={C.bg2} stroke={C.line} strokeWidth="0.9" />
      <Cross x={508} y={320} s={10} />
    </g>
  );
}
