'use client';

import { Ambient, ArtFrame, Arrow, Beam, Bubble, C, Check, Clock, Cross, Doc, Lines, Panel, Shield, Stack, useArt } from '../kit';

/**
 * Tedarikci zincirinde ihlal ve bildirim akisi. Solda veri sorumlusunun sitesi; sagina uc veri isleyen bagli
 * (sohbet, e-ticaret altyapisi, ucuncu taraf kutuphane). Ucuncusunde ihlal (carpi) olusuyor; kirmizi kesik cizgi
 * tedarikciden veri sorumlusuna geri doner (tedarikci bildirimi). Veri sorumlusundan saate (72 saat), oradan
 * Kurul belgesine ve onaya giden yol. Altta kalkanla korunan ikinci yol: sozlesme, erisim kisitlamasi, kayitlar.
 */
export default function KvkkProcessorBreaches2026Figure({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={180} r={280} />
      <Scene />
    </ArtFrame>
  );
}

const PROCESSORS = [56, 132, 208];

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Veri sorumlusu */}
      <rect x={20} y={110} width={110} height={110} rx="12" fill={C.accent} opacity="0.1" filter={`url(#${ids.bloom})`} />
      <Panel x={20} y={110} w={110} h={110} hot>
        <rect x={32} y={124} width={86} height={34} rx="6" fill={`url(#${ids.panelHot})`} stroke={C.accent} strokeWidth="0.8" />
        <Lines x={32} y={172} w={80} rows={3} gap={12} thick={4} accentFirst />
      </Panel>

      {/* Veri isleyenler */}
      {PROCESSORS.map((y, i) => {
        const hit = i === 2;
        return (
          <g key={y}>
            <Beam d={`M130 165 C 160 165, 168 ${y + 28}, 196 ${y + 28}`} delay={0.1 + i * 0.1} faint={!hit} />
            <Panel x={196} y={y} w={96} h={56} hot={hit}>
              {i === 0 && <Bubble x={208} y={y + 10} w={64} h={26} side="left" rows={2} />}
              {i === 1 && <Stack x={208} y={y + 10} w={72} count={3} gap={12} hotIndex={0} />}
              {i === 2 && <Lines x={208} y={y + 14} w={60} rows={3} gap={10} thick={4} />}
            </Panel>
          </g>
        );
      })}
      <circle cx={306} cy={236} r={12} fill={C.bg2} stroke={C.hot} strokeWidth="1" />
      <Cross x={306} y={236} s={9} />

      {/* Tedarikci bildirimi: isleyenden sorumluya geri */}
      <path className="sv-flow" d="M244 264 C 244 300, 90 300, 75 222" fill="none" stroke={C.accent} strokeWidth="1.4" strokeDasharray="4 6" />
      <Arrow x={75} y={224} angle={-90} s={6} />

      {/* Sure -> Kurul -> tamam */}
      <Beam d="M130 140 C 230 60, 330 60, 372 80" delay={0.5} />
      <Panel x={372} y={46} w={84} h={84} hot>
        <Clock cx={414} cy={88} r={26} hand={0.72} hot />
      </Panel>
      <Beam d="M456 88 L 482 88" delay={0.7} />
      <Arrow x={482} y={88} s={6} />
      <Panel x={486} y={46} w={70} h={84}>
        <Doc x={499} y={56} w={44} h={60} rows={3} hot />
      </Panel>
      <Beam d="M556 88 L 574 88" delay={0.9} />
      <Panel x={574} y={60} w={52} h={56}>
        <circle cx={600} cy={88} r={14} fill={C.accent} fillOpacity="0.2" stroke={C.hot} strokeWidth="1.1" />
        <Check x={600} y={88} s={12} />
      </Panel>

      {/* Onlem katmani: sozlesme, erisim, kayit */}
      <g opacity="0.95">
        <Shield x={420} y={238} s={36} />
        {[0, 1, 2].map((i) => (
          <Panel key={i} x={470 + i * 52} y={210} w={44} h={58}>
            {i === 0 && <Doc x={481} y={219} w={22} h={30} rows={2} />}
            {i === 1 && <rect x={533} y={226} width={22} height={18} rx="4" fill="none" stroke={C.hot} strokeWidth="1.1" />}
            {i === 2 && <Lines x={580} y={224} w={28} rows={3} gap={9} thick={3} />}
          </Panel>
        ))}
        <path d="M314 236 C 350 236, 370 238, 384 238" fill="none" stroke={C.line} strokeWidth="1" strokeDasharray="3 5" />
      </g>
    </g>
  );
}
