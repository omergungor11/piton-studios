'use client';

import { Ambient, ArtFrame, Bars, Beam, Browser, Bubble, C, Cart, Check, Cross, Floor, Lines, Panel, Phone, Reflection, useArt } from '../kit';

/**
 * 2027 e-ticaret cezalari — ortada bir magaza sitesi; sitenin icinde uc satirlik bir kontrol listesi (iki satir onayli,
 * biri carpili ve kirmizi). Sagda kampanya mesaji gonderen bir telefon; mesajlardan disari kesik bir cizgi akiyor.
 * Solda yil yil yukselen uc cubuk: ceza tutarlarinin her yil yeniden degerleme oraniyla artisi.
 */
export default function TurkiyeEcommerceFines2027Art({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={170} r={270} />
      <Floor horizon={322} vx={320} />
      <Reflection cx={320} cy={338} rx={220} ry={12} opacity={0.4} />
      <Scene />
    </ArtFrame>
  );
}

const ROWS = [
  { y: 110, ok: true },
  { y: 146, ok: false },
  { y: 182, ok: true },
] as const;

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Yil yil artan ceza */}
      <Panel x={26} y={150} w={96} h={128}>
        <Bars x={36} y={168} w={76} h={92} values={[0.45, 0.62, 0.86]} hotIndex={2} />
        <rect x={34} y={264} width={80} height={1.2} fill={C.line} />
      </Panel>
      <Beam d="M122 214 C 140 214, 140 200, 150 200" delay={0.1} faint />

      {/* Magaza sitesi */}
      <rect x={150} y={56} width={270} height={196} rx="14" fill={C.accent} opacity="0.07" filter={`url(#${ids.bloom})`} />
      <Browser x={150} y={56} w={270} h={196}>
        <rect x={166} y={88} width={84} height={70} rx="7" fill="#FFFFFF" fillOpacity="0.05" stroke={C.line} strokeWidth="0.8" />
        <Cart x={208} y={123} s={24} hot={false} />
        <Lines x={166} y={174} w={84} rows={3} gap={12} thick={4} accentFirst />
        {ROWS.map((r, i) => (
          <g key={r.y}>
            <rect
              x={266}
              y={r.y - 4}
              width={140}
              height={28}
              rx="7"
              fill={r.ok ? 'transparent' : C.accent}
              fillOpacity={r.ok ? 0 : 0.08}
              stroke={r.ok ? C.line : C.accent}
              strokeWidth={r.ok ? 0.8 : 1.1}
            />
            {r.ok ? <Check x={284} y={r.y + 10} s={11} hot={false} /> : <Cross x={284} y={r.y + 10} s={9} />}
            <Lines x={300} y={r.y + 4} w={92} rows={2} gap={9} thick={3} accentFirst={!r.ok && i === 1} />
          </g>
        ))}
      </Browser>

      {/* Kampanya mesajlari */}
      <Beam d="M420 150 C 436 150, 440 140, 456 140" delay={0.3} />
      <Phone x={456} y={70} w={104} h={190} hot>
        <Bubble x={468} y={96} w={74} h={30} side="left" rows={2} />
        <Bubble x={478} y={138} w={70} h={30} side="right" rows={2} />
        <Bubble x={468} y={180} w={74} h={30} side="left" rows={2} />
      </Phone>
      <path className="sv-flow" d="M560 196 C 590 210, 600 250, 612 296" fill="none" stroke={C.accent} strokeWidth="1.4" strokeDasharray="4 6" />
      {[0, 1, 2].map((i) => (
        <circle key={i} className="sv-pulse" cx={584 + i * 12} cy={246 + i * 22} r={3} fill={C.hot} />
      ))}
    </g>
  );
}
