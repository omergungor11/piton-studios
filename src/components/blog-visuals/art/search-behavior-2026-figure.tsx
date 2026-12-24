'use client';

import { Ambient, ArtFrame, Arrow, Beam, Browser, Bubble, C, Chip, Lines, Panel, useArt } from '../kit';

/**
 * Uzun ve devam eden arama — solda kisa sorgu cipi (soluk) ile uzun soru balonu (vurgulu) alt alta. Uzun sorudan
 * ortadaki cevap paneline isik gidiyor; panelden asagida bir takip sorusu balonu dongu okuyla panele geri donuyor.
 * Panelin vurgulu kaynak cipinden sagdaki site tarayicisina isik uzaniyor; tarayicide soru-cevap bloklari var.
 */
export default function SearchBehavior2026Figure({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={170} r={280} />
      <Scene />
    </ArtFrame>
  );
}

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Kisa ve uzun sorgu */}
      <g opacity="0.5">
        <Chip x={40} y={70} w={90} h={22} />
      </g>
      <Bubble x={40} y={118} w={150} h={84} side="right" hot rows={5} />

      <Beam d="M190 160 C 214 160, 222 150, 244 146" delay={0.1} width={1.8} />

      {/* Cevap paneli */}
      <rect x={244} y={70} width={170} height={150} rx="12" fill={C.accent} opacity="0.07" filter={`url(#${ids.bloom})`} />
      <Panel x={244} y={70} w={170} h={150} hot>
        <Lines x={260} y={88} w={138} rows={5} gap={12} thick={4} accentFirst />
        <Chip x={260} y={176} w={60} h={20} hot />
        <Chip x={328} y={176} w={60} h={20} />
      </Panel>

      {/* Takip sorusu dongusu */}
      <Bubble x={262} y={250} w={120} h={42} side="right" rows={2} />
      <Beam d="M382 270 C 440 270, 446 236, 414 214" delay={0.5} faint />
      <Arrow x={416} y={216} angle={-120} />
      <circle className="sv-pulse" cx={250} cy={271} r={8} fill="none" stroke={C.hot} strokeWidth="1" opacity="0.7" />

      {/* Site */}
      <Beam d="M290 196 C 360 160, 420 120, 462 110" delay={0.8} width={1.8} />
      <Browser x={462} y={60} w={150} h={200}>
        <rect x={476} y={92} width={122} height={40} rx="7" fill={`url(#${ids.panelHot})`} stroke={C.accent} strokeWidth="0.9" />
        <Lines x={486} y={102} w={100} rows={2} gap={11} thick={4} accentFirst />
        <rect x={476} y={142} width={122} height={40} rx="7" fill="transparent" stroke={C.line} strokeWidth="0.8" />
        <Lines x={486} y={152} w={100} rows={2} gap={11} thick={3} />
        <rect x={476} y={192} width={122} height={40} rx="7" fill="transparent" stroke={C.line} strokeWidth="0.8" />
        <Lines x={486} y={202} w={100} rows={2} gap={11} thick={3} />
      </Browser>
    </g>
  );
}
