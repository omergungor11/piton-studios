'use client';

import { Ambient, ArtFrame, Beam, Browser, C, Floor, Lines, Node, Reflection, Shield, useArt } from '../kit';

/**
 * 2026'da bot trafigi — solda ust uste dizilmis cok sayida kucuk bot dugumu (cogu vurgulu) ve aralarinda birkac soluk
 * insan dugumu. Hepsinden sagdaki site tarayicisina isik cizgileri akiyor; bot cizgileri yogun, insan cizgileri soluk.
 * Tarayicinin onunde kapiyi temsil eden bir kalkan duruyor.
 */
export default function BotTraffic2026Art({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={340} cy={170} r={280} />
      <Floor horizon={322} vx={340} />
      <Reflection cx={460} cy={338} rx={160} ry={12} opacity={0.4} />
      <Scene />
    </ArtFrame>
  );
}

/** [x, y, bot mu] */
const SOURCES: ReadonlyArray<readonly [number, number, boolean]> = [
  [70, 70, true],
  [118, 96, true],
  [62, 124, false],
  [112, 150, true],
  [66, 182, true],
  [120, 206, true],
  [70, 238, false],
  [116, 264, true],
  [168, 122, true],
  [170, 232, true],
];

function Scene() {
  const ids = useArt();
  return (
    <g>
      {SOURCES.map(([x, y, bot], i) => (
        <Beam
          key={`b${i}`}
          d={`M${x + 8} ${y} C ${x + 110} ${y}, 250 ${170 + (y - 170) * 0.3}, 300 170`}
          delay={i * 0.15}
          faint={!bot}
          width={bot ? 1.4 : 1}
        />
      ))}
      {SOURCES.map(([x, y, bot], i) => (
        <Node key={`n${i}`} x={x} y={y} r={bot ? 5 : 4} hot={bot} />
      ))}

      <Beam d="M354 170 C 364 170, 372 172, 396 176" delay={0.4} width={1.8} />
      {/* Kapi */}
      <Shield x={326} y={170} s={34} />

      {/* Site */}
      <rect x={380} y={58} width={210} height={230} rx="14" fill={C.accent} opacity="0.06" filter={`url(#${ids.bloom})`} />
      <Browser x={380} y={58} w={210} h={230}>
        <rect x={396} y={90} width={178} height={60} rx="8" fill={`url(#${ids.panelHot})`} stroke={C.accent} strokeWidth="0.9" />
        <Lines x={410} y={104} w={140} rows={3} gap={11} thick={4} accentFirst />
        <rect x={396} y={162} width={84} height={52} rx="7" fill="transparent" stroke={C.line} strokeWidth="0.8" />
        <rect x={490} y={162} width={84} height={52} rx="7" fill="transparent" stroke={C.line} strokeWidth="0.8" />
        <Lines x={406} y={226} w={150} rows={3} gap={11} thick={3} />
      </Browser>
    </g>
  );
}
