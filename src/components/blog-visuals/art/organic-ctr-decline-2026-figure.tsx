'use client';

import { Ambient, ArtFrame, Arrow, Beam, Bubble, C, Check, Cross, Cube, Lines, Panel, Split, Stack, useArt } from '../kit';

/**
 * Once / simdi karsilastirmasi. Solda (once): arama -> on sirada sade sonuc listesi -> kalin isikla siteye cok tiklama.
 * Sagda (simdi): arama -> ustte yapay zeka ozeti + reklamlar -> asagi itilmis sonuc listesi -> siteye ince isik.
 * Ozetin kaynak cipi siteye ayri, kesik bir yol acar; cevabi ozette alan kullanici carpida (tiklamasiz) biter.
 */
export default function OrganicCtrDecline2026Figure({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={180} r={280} />
      <Scene />
    </ArtFrame>
  );
}

function Query({ x, y }: { x: number; y: number }) {
  return (
    <Panel x={x} y={y} w={70} h={34}>
      <circle cx={x + 14} cy={y + 17} r={5} fill="none" stroke={C.faint} strokeWidth="1.3" />
      <rect x={x + 26} y={y + 15} width={34} height={4} rx="2" fill={C.faint} />
    </Panel>
  );
}

function Site({ x, y, hot }: { x: number; y: number; hot?: boolean }) {
  return (
    <Panel x={x} y={y} w={70} h={70} hot={hot}>
      <rect x={x + 10} y={y + 10} width={50} height={20} rx="4" fill="#FFFFFF" fillOpacity="0.05" stroke={C.line} strokeWidth="0.8" />
      <Lines x={x + 10} y={y + 40} w={46} rows={2} gap={10} thick={4} />
    </Panel>
  );
}

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* ONCE */}
      <Query x={18} y={60} />
      <Beam d="M53 94 L 53 112" delay={0.1} />
      <Arrow x={53} y={112} angle={90} s={6} />
      <Panel x={18} y={116} w={150} h={150}>
        <rect x={28} y={128} width={130} height={26} rx="5" fill={C.accent} fillOpacity="0.22" stroke={C.hot} strokeWidth="1" />
        <Lines x={36} y={136} w={100} rows={1} thick={4} accentFirst />
        <Lines x={30} y={168} w={120} rows={6} gap={15} thick={4} />
      </Panel>
      <rect x={196} y={156} width={70} height={70} rx="10" fill={C.accent} opacity="0.14" filter={`url(#${ids.bloom})`} />
      <Beam d="M158 141 C 180 141, 176 191, 196 191" delay={0.2} width={3.2} />
      <Site x={196} y={156} hot />
      <Check x={231} y={248} s={12} />

      <Split x={308} top={40} bottom={360} />

      {/* SIMDI */}
      <Query x={340} y={22} />
      <Beam d="M375 56 L 375 70" delay={0.4} />
      <Arrow x={375} y={70} angle={90} s={6} />
      <Panel x={340} y={74} w={150} h={276}>
        {/* Yapay zeka ozeti */}
        <rect x={350} y={86} width={130} height={82} rx="7" fill={`url(#${ids.panelHot})`} stroke={C.accent} strokeWidth="1" />
        <Cube x={366} y={110} s={10} hot />
        <Lines x={382} y={98} w={88} rows={4} gap={12} thick={4} />
        <rect x={382} y={150} width={34} height={10} rx="5" fill={C.accent} fillOpacity="0.3" stroke={C.hot} strokeWidth="0.8" />
        {/* Reklamlar */}
        <Stack x={350} y={178} w={130} count={3} gap={16} />
        {/* Asagi itilmis sonuc */}
        <rect x={350} y={232} width={130} height={22} rx="5" fill="transparent" stroke={C.line} strokeWidth="0.9" />
        <Lines x={356} y={241} w={90} rows={1} thick={4} />
        <g opacity="0.45">
          <Lines x={352} y={270} w={110} rows={5} gap={15} thick={4} />
        </g>
      </Panel>
      <Beam d="M480 243 C 510 243, 508 214, 538 214" delay={0.6} faint width={1} />
      <Site x={538} y={180} />
      {/* Ozetteki kaynak cipinden ayri yol */}
      <path className="sv-flow" d="M416 155 C 470 155, 520 190, 538 196" fill="none" stroke={C.accent} strokeWidth="1.3" strokeDasharray="4 6" />
      {/* Cevabi ozette alan kullanici */}
      <Bubble x={524} y={64} w={70} h={32} side="left" rows={2} />
      <path d="M480 110 C 500 110, 506 90, 522 86" fill="none" stroke={C.line} strokeWidth="1" strokeDasharray="3 5" />
      <circle cx={608} cy={124} r={13} fill={C.bg2} stroke={C.line} strokeWidth="0.9" />
      <Cross x={608} y={124} s={10} />
      <path d="M594 96 C 600 104, 604 108, 606 110" fill="none" stroke={C.line} strokeWidth="1" strokeDasharray="3 5" />
    </g>
  );
}
