'use client';

import { Ambient, ArtFrame, Beam, Browser, Bubble, C, Cart, Clock, Cross, Floor, Lines, Panel, Reflection, Shield, Stack, useArt } from '../kit';

/**
 * Tedarikci kaynakli veri ihlali — ortada parlayan kalkanla korunan bir magaza sitesi. Sitenin altinda ona bagli uc
 * tedarikci paneli: sohbet / cagri merkezi (konusma balonu), e-ticaret altyapisi (katman yigini) ve rezervasyon
 * sistemi (takvim satirlari). Ortadaki tedarikcinin baglantisi kirik ve carpili; oradan disari kesik bir sizinti
 * cizgisi akiyor. Sag ustte nabiz atan bir saat bildirim suresini hatirlatiyor.
 */
export default function KvkkProcessorBreaches2026Art({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={170} r={270} />
      <Floor horizon={322} vx={320} />
      <Reflection cx={320} cy={338} rx={200} ry={12} opacity={0.4} />
      <Scene />
    </ArtFrame>
  );
}

const VENDORS = [
  { x: 92, kind: 'chat' },
  { x: 262, kind: 'stack' },
  { x: 432, kind: 'rows' },
] as const;

/** Kirik olmayan baglantilarin sitenin alt kenarindaki cikis noktalari. */
const BEAM_FROM = [236, 320, 404] as const;

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Korunan site */}
      <rect x={196} y={34} width={248} height={150} rx="14" fill={C.accent} opacity="0.07" filter={`url(#${ids.bloom})`} />
      <Browser x={196} y={34} w={248} h={150}>
        <rect x={212} y={66} width={82} height={64} rx="7" fill="#FFFFFF" fillOpacity="0.05" stroke={C.line} strokeWidth="0.8" />
        <Cart x={253} y={98} s={22} hot={false} />
        <Lines x={306} y={70} w={86} rows={3} gap={12} thick={4} accentFirst />
        <rect x={306} y={112} width={58} height={18} rx="9" fill="transparent" stroke={C.line} strokeWidth="0.9" />
        <Lines x={212} y={146} w={210} rows={2} gap={11} thick={3} />
      </Browser>
      <g className="sv-float">
        <Shield x={430} y={60} s={26} />
      </g>

      {/* Tedarikciler */}
      {VENDORS.map((v, i) => {
        const broken = i === 1;
        const cx = v.x + 58;
        return (
          <g key={v.x}>
            {broken ? (
              <path d={`M${cx} 184 L ${cx} 222`} stroke={C.line} strokeWidth="1.1" strokeDasharray="3 5" />
            ) : (
              <Beam d={`M${BEAM_FROM[i]} 184 C ${BEAM_FROM[i]} 206, ${cx} 200, ${cx} 222`} delay={0.2 + i * 0.15} />
            )}
            <Panel x={v.x} y={222} w={116} h={80} hot={broken}>
              {v.kind === 'chat' && <Bubble x={v.x + 16} y={236} w={74} h={30} side="left" rows={2} />}
              {v.kind === 'stack' && <Stack x={v.x + 16} y={236} w={84} count={4} gap={13} hotIndex={1} />}
              {v.kind === 'rows' && (
                <g>
                  <line x1={v.x} y1={240} x2={v.x + 116} y2={240} stroke={C.line} strokeWidth="0.8" />
                  <Lines x={v.x + 14} y={252} w={86} rows={3} gap={12} thick={4} />
                </g>
              )}
            </Panel>
          </g>
        );
      })}

      {/* Kirik baglanti ve sizinti */}
      <circle cx={320} cy={203} r={11} fill={C.bg2} stroke={C.hot} strokeWidth="1" />
      <Cross x={320} y={203} s={8} />
      <path className="sv-flow" d="M378 262 C 430 262, 470 320, 560 318" fill="none" stroke={C.accent} strokeWidth="1.4" strokeDasharray="4 6" />
      {[0, 1, 2].map((i) => (
        <circle key={i} className="sv-pulse" cx={500 + i * 30} cy={314 + (i % 2) * 6} r={3} fill={C.hot} />
      ))}

      {/* Bildirim suresi */}
      <Panel x={512} y={96} w={104} h={96} hot>
        <Clock cx={564} cy={144} r={30} hand={0.72} hot />
        <circle className="sv-pulse" cx={564} cy={144} r={38} fill="none" stroke={C.hot} strokeWidth="1" opacity="0.5" />
      </Panel>
    </g>
  );
}
