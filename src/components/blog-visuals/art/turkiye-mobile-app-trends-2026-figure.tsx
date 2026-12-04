'use client';

import { Ambient, ArtFrame, Arrow, Beam, Browser, Bubble, C, Cart, Check, Cross, Grid, Lines, Panel, Phone, useArt } from '../kit';

/**
 * Uygulama yasam dongusu: indirme -> uygulama -> ertesi gun, bir hafta, iki hafta, bir ay sonra kalan kullanicilar
 * (her adimda daha az hucre parliyor) -> geri donen kullanici sepete ve onayli siparise gider. Bildirim balonu
 * kayip kullaniciyi uygulamaya geri cagirir. Altta mobil web / PWA ayni sepete ikinci bir yol acar; hic donmeyen
 * kullanici kesik cizgiyle carpiya duser.
 */
export default function TurkiyeMobileAppTrends2026Figure({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={180} r={280} />
      <Scene />
    </ArtFrame>
  );
}

const STEPS = [
  { x: 168, hot: [0, 1, 2, 3, 4] },
  { x: 252, hot: [0, 1] },
  { x: 336, hot: [0] },
  { x: 420, hot: [0] },
];

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Indirme */}
      <Panel x={14} y={110} w={56} h={64}>
        <path d="M42 124 L42 150" stroke={C.hot} strokeWidth="2" strokeLinecap="round" />
        <path d="M33 142 L42 152 L51 142" fill="none" stroke={C.hot} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x={28} y={158} width={28} height={4} rx="2" fill={C.faint} />
      </Panel>
      <Beam d="M70 142 L 88 142" delay={0.1} />
      <Arrow x={88} y={142} s={6} />

      {/* Uygulama */}
      <rect x={92} y={86} width={64} height={116} rx="14" fill={C.accent} opacity="0.1" filter={`url(#${ids.bloom})`} />
      <Phone x={92} y={86} w={64} h={116} hot>
        <rect x={102} y={104} width={44} height={34} rx="5" fill={`url(#${ids.panelHot})`} stroke={C.accent} strokeWidth="0.8" />
        <Lines x={104} y={148} w={40} rows={3} gap={11} thick={3} accentFirst />
      </Phone>
      <Beam d="M156 142 L 168 142" delay={0.2} />

      {/* Geri donus adimlari: her adimda daha az parlak hucre */}
      {STEPS.map((s, i) => (
        <g key={s.x}>
          <Panel x={s.x} y={104} w={72} h={76} hot={i === 0}>
            <Grid x={s.x + 9} y={116} cols={5} rows={2} cell={9} gap={3} hot={s.hot} />
            <rect x={s.x + 12} y={152} width={48} height={14} rx="7" fill="transparent" stroke={i === 0 ? C.hot : C.line} strokeWidth="0.9" />
          </Panel>
          {i < STEPS.length - 1 && <Beam d={`M${s.x + 72} 142 L ${s.x + 84} 142`} delay={0.3 + i * 0.1} faint={i > 0} />}
        </g>
      ))}

      {/* Bildirim kayip kullaniciyi geri cagirir */}
      <Bubble x={300} y={32} w={70} h={32} side="left" rows={2} hot />
      <path className="sv-flow" d="M300 50 C 200 50, 140 52, 124 82" fill="none" stroke={C.accent} strokeWidth="1.3" strokeDasharray="4 6" />
      <path d="M370 50 C 420 50, 450 70, 456 102" fill="none" stroke={C.line} strokeWidth="1" strokeDasharray="3 5" />

      {/* Geri donen kullanici -> sepet -> siparis */}
      <Beam d="M492 142 L 512 142" delay={0.7} />
      <Arrow x={512} y={142} s={6} />
      <Panel x={516} y={110} w={52} h={64}>
        <Cart x={542} y={142} s={22} />
      </Panel>
      <Beam d="M568 142 L 582 142" delay={0.9} />
      <Panel x={582} y={110} w={46} h={64}>
        <circle cx={605} cy={142} r={14} fill={C.accent} fillOpacity="0.2" stroke={C.hot} strokeWidth="1.1" />
        <Check x={605} y={142} s={12} />
      </Panel>

      {/* Mobil web / PWA: ayni sepete ikinci yol */}
      <Browser x={176} y={236} w={176} h={92}>
        <Lines x={190} y={266} w={92} rows={3} gap={12} thick={4} />
        <rect x={296} y={262} width={42} height={42} rx="6" fill="#FFFFFF" fillOpacity="0.05" stroke={C.line} strokeWidth="0.8" />
      </Browser>
      <Beam d="M352 282 C 450 282, 520 260, 542 176" delay={1.1} faint />

      {/* Hic donmeyen kullanici */}
      <path d="M124 202 C 124 300, 120 340, 106 346" fill="none" stroke={C.line} strokeWidth="1" strokeDasharray="3 6" />
      <circle cx={92} cy={346} r={13} fill={C.bg2} stroke={C.line} strokeWidth="0.9" />
      <Cross x={92} y={346} s={10} />
    </g>
  );
}
