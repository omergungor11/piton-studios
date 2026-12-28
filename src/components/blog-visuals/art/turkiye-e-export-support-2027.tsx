'use client';

import { Ambient, ArtFrame, Beam, Browser, C, Cart, Cube, Floor, Globe, Lines, Node, Panel, Reflection, useArt } from '../kit';

/**
 * E-ihracat destekleri — solda bir magaza sitesi; sagda buyuk bir kure. Siteden kureye uc isik yolu cikar ve
 * kurenin uzerindeki uc noktaya ulasir; biri (hedef ulke) parlar ve nabiz atar. Yollarin uzerinde koliler yuzer.
 * Sol altta esik paneli: ustte soluk, kesik eski cizgi; altta parlayan yeni, daha alcak cizgi ve onu asan cubuklar.
 */
export default function TurkiyeEExportSupport2027Art({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={420} cy={170} r={260} />
      <Floor horizon={318} vx={330} />
      <Reflection cx={440} cy={334} rx={150} ry={12} opacity={0.4} />
      <Scene />
    </ArtFrame>
  );
}

const ROUTES = [
  { d: 'M232 96 C 300 60, 360 70, 404 104', to: [404, 104] as const, hot: false },
  { d: 'M232 136 C 310 136, 380 150, 470 150', to: [470, 150] as const, hot: true },
  { d: 'M232 176 C 300 220, 370 230, 420 222', to: [420, 222] as const, hot: false },
];

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Magaza */}
      <rect x={36} y={56} width={196} height={148} rx="14" fill={C.accent} opacity="0.07" filter={`url(#${ids.bloom})`} />
      <Browser x={36} y={56} w={196} h={148}>
        <rect x={52} y={88} width={70} height={58} rx="7" fill="#FFFFFF" fillOpacity="0.05" stroke={C.line} strokeWidth="0.8" />
        <Cart x={87} y={117} s={20} />
        <Lines x={134} y={92} w={82} rows={3} gap={12} thick={4} accentFirst />
        <Lines x={52} y={164} w={160} rows={2} gap={11} thick={3} />
      </Browser>

      {/* Kure ve hedef ulkeler */}
      <circle cx={444} cy={164} r={104} fill={C.accent} opacity="0.08" filter={`url(#${ids.bloom})`} />
      <Globe cx={444} cy={164} r={96} />
      {ROUTES.map((r, i) => (
        <g key={r.d}>
          <Beam d={r.d} delay={0.2 + i * 0.25} faint={!r.hot} />
          <Node x={r.to[0]} y={r.to[1]} r={r.hot ? 6 : 4} hot={r.hot} />
        </g>
      ))}

      {/* Koliler */}
      <g className="sv-float">
        <Cube x={318} y={112} s={18} hot />
      </g>
      <Cube x={296} y={76} s={13} />
      <Cube x={312} y={214} s={13} />

      {/* Esik paneli */}
      <Panel x={36} y={226} w={196} h={86}>
        {[0.42, 0.58, 0.5, 0.74, 0.88].map((v, i) => (
          <rect
            key={i}
            x={58 + i * 32}
            y={300 - v * 62}
            width={18}
            height={v * 62}
            rx="2"
            fill={v > 0.45 ? C.accent : C.faint}
            opacity={v > 0.45 ? 0.85 : 1}
          />
        ))}
        <line x1={48} y1={246} x2={220} y2={246} stroke={C.line} strokeWidth="1" strokeDasharray="4 5" />
        <rect x={48} y={271} width={172} height={2} rx="1" fill={C.hot} filter={`url(#${ids.glow})`} />
      </Panel>
    </g>
  );
}
