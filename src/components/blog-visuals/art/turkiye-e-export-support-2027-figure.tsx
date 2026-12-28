'use client';

import { Ambient, ArtFrame, Arrow, Beam, Browser, Bubble, C, Cart, Check, Doc, Gauge, Globe, Lines, Node, Panel, Stack, useArt } from '../kit';

/**
 * E-ihracat desteginin akisi. Solda firmanin gecen yilki e-ihracat cubuklari ve iki esik cizgisi: ustte soluk,
 * kesik eski esik; altta parlayan, yarisina inmis yeni esik (asagi ok). Firmadan on onay belgesine, oradan uc
 * harcama kalemine (cevrim ici magaza, pazaryeri entegrasyonu, tanitim) isik yollari. Harcamalar kureye (hedef
 * ulke, parlayan nokta) baglanir. Altta yari dolu gosterge: yillik toplam destek, e-ihracatin yarisiyla sinirli;
 * onay isareti odemeyi gosterir.
 */
export default function TurkiyeEExportSupport2027Figure({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={190} r={290} />
      <Scene />
    </ArtFrame>
  );
}

const SPEND = [
  { y: 40, kind: 'store' },
  { y: 132, kind: 'stack' },
  { y: 224, kind: 'promo' },
] as const;

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Firma ve esikler */}
      <rect x={20} y={96} width={132} height={150} rx="12" fill={C.accent} opacity="0.08" filter={`url(#${ids.bloom})`} />
      <Panel x={20} y={96} w={132} h={150} hot>
        {[0.34, 0.5, 0.62, 0.8].map((v, i) => (
          <rect key={i} x={38 + i * 26} y={232 - v * 110} width={16} height={v * 110} rx="2" fill={v > 0.5 ? C.accent : C.faint} opacity={v > 0.5 ? 0.85 : 1} />
        ))}
        <line x1={30} y1={130} x2={142} y2={130} stroke={C.line} strokeWidth="1" strokeDasharray="4 5" />
        <rect x={30} y={175} width={112} height={2} rx="1" fill={C.hot} filter={`url(#${ids.glow})`} />
        <Arrow x={136} y={160} angle={90} s={7} />
      </Panel>

      {/* On onay */}
      <Beam d="M152 171 L 196 171" delay={0.1} />
      <Doc x={196} y={128} w={64} h={86} hot />
      <Check x={252} y={208} s={12} />

      {/* Harcama kalemleri */}
      {SPEND.map((s, i) => (
        <g key={s.y}>
          <Beam d={`M260 171 C 290 171, 296 ${s.y + 40}, 326 ${s.y + 40}`} delay={0.3 + i * 0.2} faint={i !== 1} />
          {s.kind === 'store' && (
            <Browser x={326} y={s.y} w={124} h={80}>
              <Cart x={360} y={s.y + 46} s={16} hot={false} />
              <Lines x={384} y={s.y + 34} w={52} rows={3} gap={10} thick={3} accentFirst />
            </Browser>
          )}
          {s.kind === 'stack' && (
            <Panel x={326} y={s.y} w={124} h={80} hot>
              <Stack x={344} y={s.y + 16} w={88} count={4} gap={13} hotIndex={0} />
            </Panel>
          )}
          {s.kind === 'promo' && (
            <Panel x={326} y={s.y} w={124} h={80}>
              <Bubble x={342} y={s.y + 18} w={70} h={30} side="left" rows={2} />
            </Panel>
          )}
          <Beam d={`M450 ${s.y + 40} C 490 ${s.y + 40}, 500 ${132 + 40}, 520 ${132 + 40}`} delay={0.6 + i * 0.2} faint />
        </g>
      ))}

      {/* Hedef ulke */}
      <Globe cx={566} cy={172} r={50} />
      <Node x={582} y={158} r={5} hot />

      {/* Yillik tavan */}
      <Panel x={500} y={262} w={128} h={96}>
        <Gauge cx={564} cy={334} r={42} value={0.5} />
      </Panel>
      <Beam d="M566 222 L 566 262" delay={0.9} faint />
    </g>
  );
}
