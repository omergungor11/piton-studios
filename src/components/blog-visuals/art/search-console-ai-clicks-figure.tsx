'use client';

import { Ambient, ArtFrame, Bars, Beam, Browser, Bubble, C, Chip, Grid, Lines, Panel, useArt } from '../kit';

/**
 * Yapay zeka aramasindan rapora giden yol. Solda uc sorgu balonu bir sorgu grubunda toplaniyor; grup, ortadaki
 * yapay zeka cevabina gidiyor (gosterim). Cevaptaki vurgulu kaynak cipinden ustte siteye bir isik cizgisi
 * (tiklama). Altta rapor paneli: gosterim, tiklama ve oran cubuklari ile bes dilimli gosterim payi seridi.
 */
export default function SearchConsoleAiClicksFigure({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={190} r={290} />
      <Scene />
    </ArtFrame>
  );
}

const QUERIES = [52, 120, 188] as const;

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Sorgu grubu */}
      <Panel x={18} y={36} w={150} h={210}>
        {QUERIES.map((y, i) => (
          <Bubble key={y} x={32} y={y} w={112} h={44} side={i % 2 === 0 ? 'left' : 'right'} rows={2} />
        ))}
      </Panel>
      <Beam d="M168 140 C 196 140, 200 130, 226 130" delay={0.1} />

      {/* Yapay zeka cevabi */}
      <rect x={226} y={66} width={170} height={130} rx="12" fill={C.accent} opacity="0.1" filter={`url(#${ids.bloom})`} />
      <Panel x={226} y={66} w={170} h={130} hot>
        <Lines x={242} y={84} w={138} rows={4} gap={12} thick={4} accentFirst />
        <Chip x={242} y={150} w={60} h={20} />
        <Chip x={312} y={150} w={60} h={20} hot />
      </Panel>

      {/* Site */}
      <Beam d="M342 150 C 380 120, 410 92, 452 92" delay={0.3} width={1.8} />
      <Browser x={452} y={40} w={170} h={110}>
        <Lines x={466} y={72} w={140} rows={3} gap={12} thick={4} accentFirst />
        <rect x={466} y={114} width={64} height={22} rx="11" fill="transparent" stroke={C.accent} strokeWidth="0.9" />
      </Browser>

      {/* Rapor */}
      <path d="M311 196 L 311 222" stroke={C.line} strokeWidth="1" strokeDasharray="3 4" />
      <path d="M537 150 C 537 190, 520 222, 500 230" fill="none" stroke={C.line} strokeWidth="1" strokeDasharray="3 4" />
      <Panel x={196} y={222} w={426} h={130}>
        <Bars x={214} y={240} w={150} h={94} values={[0.9, 0.34, 0.52]} hotIndex={1} />
        <rect x={382} y={244} width={1} height={88} fill={C.line} />
        <Lines x={400} y={252} w={120} rows={2} gap={12} thick={4} />
        <Grid x={400} y={292} cols={5} rows={1} cell={34} gap={6} hot={[2]} />
      </Panel>
    </g>
  );
}
