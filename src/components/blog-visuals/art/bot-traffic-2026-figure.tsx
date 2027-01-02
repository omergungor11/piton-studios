'use client';

import { Ambient, ArtFrame, Arrow, Beam, Browser, C, Doc, Globe, Lines, Node, Panel, Stack, useArt } from '../kit';

/**
 * Bir siteye gelen trafigin turleri — solda dort kaynak satiri: insan ziyaretci, arama tarayicisi, yapay zeka egitim
 * tarayicisi ve yapay zeka ajani. Hepsi ortadaki kural belgesinden (robots.txt) geciyor. Sagda her turun gittigi
 * yer: site (insan), arama dizini kuresi, egitim veri yigini ve ajanin site uzerinde yaptigi islem. Egitim satiri
 * soluk ve carpi bir okla bitiyor: kural ile durdurulabilen trafik.
 */
export default function BotTraffic2026Figure({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={170} r={280} />
      <Scene />
    </ArtFrame>
  );
}

const ROWS = [70, 140, 210, 280] as const;

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Kaynaklar */}
      {ROWS.map((y, i) => (
        <g key={y}>
          <rect x={40} y={y - 20} width={120} height={40} rx="9" fill={`url(#${i === 0 ? ids.panelHot : ids.panel})`} stroke={i === 0 ? C.accent : C.line} strokeWidth="0.9" />
          <Node x={62} y={y} r={5} hot={i !== 2} />
          <Lines x={80} y={y - 4} w={64} rows={1} gap={8} thick={4} accentFirst={i === 0} />
        </g>
      ))}

      {/* Kural belgesi */}
      <rect x={268} y={92} width={84} height={156} rx="10" fill={C.accent} opacity="0.07" filter={`url(#${ids.bloom})`} />
      <Panel x={268} y={92} w={84} h={156} hot>
        <Doc x={284} y={110} w={52} h={66} rows={3} hot />
        <Lines x={284} y={194} w={52} rows={3} gap={11} thick={3} />
      </Panel>

      {/* Kaynaktan kurala */}
      {ROWS.map((y, i) => (
        <Beam key={`a${y}`} d={`M160 ${y} C 210 ${y}, 230 170, 268 ${150 + i * 14}`} delay={i * 0.25} faint={i === 2} />
      ))}

      {/* Kuraldan hedefe */}
      <Beam d="M352 150 C 400 140, 420 80, 452 76" delay={0.3} width={1.8} />
      <Beam d="M352 164 C 400 164, 420 150, 452 146" delay={0.5} />
      <Beam d="M352 192 C 380 200, 390 214, 404 218" delay={0.7} faint />
      <Beam d="M352 206 C 400 220, 420 280, 452 282" delay={0.9} />

      {/* Hedefler */}
      <Browser x={452} y={44} w={150} h={66}>
        <Lines x={466} y={74} w={110} rows={2} gap={10} thick={4} accentFirst />
      </Browser>
      <Globe cx={496} cy={146} r={26} />
      <g opacity="0.55">
        <Stack x={452} y={194} w={86} count={4} gap={13} skew={4} />
      </g>
      <Arrow x={412} y={220} angle={20} hot={false} />
      <line x1={420} y1={210} x2={436} y2={226} stroke={C.muted} strokeWidth="1.4" />
      <line x1={436} y1={210} x2={420} y2={226} stroke={C.muted} strokeWidth="1.4" />
      <Panel x={452} y={260} w={150} h={44}>
        <rect x={468} y={274} width={44} height={16} rx="8" fill={C.accent} opacity="0.85" />
        <Lines x={524} y={278} w={62} rows={1} gap={8} thick={3} />
      </Panel>
    </g>
  );
}
