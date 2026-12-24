'use client';

import { Ambient, ArtFrame, Beam, Bubble, C, Doc, Floor, Lines, Phone, Reflection, useArt } from '../kit';

/**
 * 2026'da arama davranisi — solda kisa, soluk bir arama cubugu; ortada bir telefonda uzun, cok satirli bir soru
 * balonu (vurgulu), altinda cevap ve takip sorusu balonlari. Sagda ses, kamera ve belge girdileri telefona isik
 * cizgileriyle akiyor.
 */
export default function SearchBehavior2026Art({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={170} r={270} />
      <Floor horizon={322} vx={320} />
      <Reflection cx={320} cy={338} rx={200} ry={12} opacity={0.4} />
      <Scene />
    </ArtFrame>
  );
}

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Eski tarz kisa sorgu */}
      <g opacity="0.55">
        <rect x={44} y={150} width={150} height={26} rx="13" fill="transparent" stroke={C.line} strokeWidth="0.9" />
        <Lines x={62} y={160} w={60} rows={1} gap={8} thick={4} />
      </g>
      <Beam d="M194 163 C 220 163, 236 150, 262 140" delay={0.1} faint />

      {/* Telefon ve konusma */}
      <rect x={262} y={40} width={128} height={256} rx="18" fill={C.accent} opacity="0.07" filter={`url(#${ids.bloom})`} />
      <Phone x={262} y={40} w={128} h={256} hot>
        <Bubble x={300} y={66} w={80} h={70} side="right" hot rows={5} />
        <Bubble x={272} y={146} w={84} h={52} side="left" rows={3} />
        <Bubble x={312} y={208} w={68} h={34} side="right" rows={2} />
        <circle className="sv-pulse" cx={326} cy={270} r={9} fill="none" stroke={C.hot} strokeWidth="1" opacity="0.7" />
      </Phone>

      {/* Girdi turleri */}
      <g className="sv-float">
        <circle cx={506} cy={86} r={20} fill={C.bg2} stroke={C.accent} strokeWidth="1" />
        <rect x={501} y={74} width={10} height={16} rx="5" fill="none" stroke={C.accent} strokeWidth="1.2" />
        <path d="M496 86 a10,10 0 0 0 20,0 M506 96 v6" fill="none" stroke={C.accent} strokeWidth="1.2" />
      </g>
      <g>
        <rect x={482} y={142} width={48} height={36} rx="7" fill={C.bg2} stroke={C.line} strokeWidth="0.9" />
        <circle cx={506} cy={160} r={10} fill="none" stroke={C.accent} strokeWidth="1.2" />
        <rect x={488} y={136} width={14} height={6} rx="2" fill={C.line} />
      </g>
      <Doc x={482} y={206} w={48} h={62} rows={3} />

      <Beam d="M486 92 C 450 100, 420 110, 392 116" delay={0.3} />
      <Beam d="M482 160 C 450 160, 420 164, 392 168" delay={0.6} />
      <Beam d="M482 236 C 450 232, 420 226, 392 220" delay={0.9} faint />
    </g>
  );
}
