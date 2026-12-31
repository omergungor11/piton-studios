'use client';

import { Ambient, ArtFrame, Beam, Browser, C, Cube, Floor, Grid, Lines, Node, Panel, Reflection, Spark, Stack, useArt } from '../kit';

/**
 * Organik tiklama dususu — ortada bir arama sonuclari sayfasi: ustte parlayan yapay zeka ozeti bloku (kup + satirlar),
 * altinda reklam plakalari ve soluklasan organik sonuclar. Solda asagi inen tiklama egrisi; sagda bir site paneli,
 * ozetten ince ve kesik bir isik alabiliyor. Sag ustte bir takvim, son haftadaki hucre nabiz atiyor (yaklasan guncelleme).
 */
export default function OrganicCtrDecline2026Art({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={190} r={270} />
      <Floor horizon={322} vx={320} />
      <Reflection cx={320} cy={338} rx={180} ry={12} opacity={0.4} />
      <Scene />
    </ArtFrame>
  );
}

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Dusen tiklama egrisi */}
      <Panel x={24} y={110} w={140} h={112}>
        <line x1={36} y1={206} x2={152} y2={206} stroke={C.line} strokeWidth="0.8" />
        <Spark x={36} y={124} w={116} h={78} points={[0.92, 0.88, 0.9, 0.74, 0.6, 0.46, 0.4]} />
        <circle className="sv-pulse" cx={152} cy={124 + 78 - 0.4 * 78} r={5} fill={C.hot} />
      </Panel>
      <Beam d="M164 166 C 178 166, 182 150, 196 150" delay={0.1} faint />

      {/* Arama sonuclari sayfasi */}
      <rect x={196} y={52} width={250} height={266} rx="14" fill={C.accent} opacity="0.07" filter={`url(#${ids.bloom})`} />
      <Browser x={196} y={52} w={250} h={266}>
        {/* Arama kutusu */}
        <rect x={212} y={84} width={218} height={20} rx="10" fill="transparent" stroke={C.line} strokeWidth="0.9" />
        <circle cx={224} cy={94} r={4} fill="none" stroke={C.faint} strokeWidth="1.2" />
        {/* Yapay zeka ozeti */}
        <rect x={212} y={114} width={218} height={84} rx="8" fill={`url(#${ids.panelHot})`} stroke={C.accent} strokeWidth="1" />
        <Cube x={234} y={140} s={12} hot />
        <Lines x={256} y={128} w={160} rows={4} gap={13} thick={4} accentFirst />
        <rect x={256} y={180} width={36} height={10} rx="5" fill={C.accent} fillOpacity="0.3" stroke={C.hot} strokeWidth="0.8" />
        {/* Reklamlar */}
        <Stack x={212} y={208} w={218} count={2} gap={16} />
        {/* Soluklasan organik sonuclar */}
        <g opacity="0.55">
          <Lines x={212} y={248} w={150} rows={2} gap={10} thick={4} />
        </g>
        <g opacity="0.3">
          <Lines x={212} y={278} w={130} rows={2} gap={10} thick={4} />
        </g>
      </Browser>

      {/* Site: ozetteki kaynak cipinden ince isik */}
      <path className="sv-flow" d="M292 185 C 360 185, 420 230, 486 230" fill="none" stroke={C.accent} strokeWidth="1.3" strokeDasharray="4 6" />
      <Panel x={486} y={190} w={130} h={104}>
        <rect x={498} y={202} width={106} height={36} rx="6" fill="#FFFFFF" fillOpacity="0.05" stroke={C.line} strokeWidth="0.8" />
        <Lines x={498} y={250} w={92} rows={3} gap={11} thick={4} />
      </Panel>

      {/* Yaklasan guncelleme */}
      <Panel x={486} y={64} w={130} h={104} hot>
        <line x1={486} y1={86} x2={616} y2={86} stroke={C.line} strokeWidth="0.8" />
        <Grid x={498} y={96} cols={5} rows={3} cell={18} gap={4} hot={[13]} />
        <Node x={498 + 3 * 22 + 9} y={96 + 2 * 22 + 9} r={3} hot />
      </Panel>
    </g>
  );
}
