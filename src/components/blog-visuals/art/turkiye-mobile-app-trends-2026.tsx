'use client';

import { Ambient, ArtFrame, Bars, Beam, Bubble, C, Cart, Cube, Floor, Grid, Lines, Node, Panel, Phone, Reflection, Spark, useArt } from '../kit';

/**
 * Turkiye mobil uygulama trendleri — ortada bir alisveris uygulamasi acik telefon: urun karolari, satirlar ve sepet
 * dugmesi; ustunde bildirim balonu yuzuyor. Solda yil takvimi (kasim hucresi parliyor) ve geri donus egrisi gibi
 * azalan cubuklar; sagda yukselen trend cizgili finans uygulamasi ve nabiz atan yapay zeka kupu. Isik cizgileri
 * hepsini ortadaki telefona baglar.
 */
export default function TurkiyeMobileAppTrends2026Art({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={190} r={270} />
      <Floor horizon={322} vx={320} />
      <Reflection cx={320} cy={336} rx={170} ry={12} opacity={0.4} />
      <Scene />
    </ArtFrame>
  );
}

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Yil takvimi: kasim parliyor */}
      <Panel x={28} y={74} w={150} h={124}>
        <line x1={28} y1={96} x2={178} y2={96} stroke={C.line} strokeWidth="0.8" />
        <Grid x={42} y={106} cols={4} rows={3} cell={24} gap={6} hot={[10]} />
      </Panel>
      <Beam d="M178 136 C 212 136, 222 150, 256 150" delay={0.1} />

      {/* Geri donus: azalan cubuklar */}
      <Panel x={28} y={218} w={150} h={84}>
        <Bars x={40} y={230} w={126} h={60} values={[0.92, 0.42, 0.28, 0.2]} hotIndex={0} />
      </Panel>
      <Beam d="M178 260 C 212 260, 222 240, 256 240" delay={0.3} faint />

      {/* Ortadaki alisveris uygulamasi */}
      <rect x={256} y={56} width={128} height={250} rx="18" fill={C.accent} opacity="0.1" filter={`url(#${ids.bloom})`} />
      <Phone x={256} y={56} w={128} h={250} hot>
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={270 + (i % 2) * 52}
            y={80 + Math.floor(i / 2) * 58}
            width={46}
            height={50}
            rx="7"
            fill={i === 0 ? `url(#${ids.panelHot})` : '#FFFFFF'}
            fillOpacity={i === 0 ? 1 : 0.05}
            stroke={i === 0 ? C.accent : C.line}
            strokeWidth="0.8"
          />
        ))}
        <Lines x={272} y={206} w={92} rows={3} gap={12} thick={4} accentFirst />
        <rect x={272} y={252} width={96} height={30} rx="15" fill={C.accent} fillOpacity="0.24" stroke={C.hot} strokeWidth="1" />
        <Cart x={320} y={267} s={18} />
      </Phone>

      {/* Yuzen bildirim */}
      <g className="sv-float">
        <Bubble x={350} y={30} w={74} h={34} side="left" rows={2} hot />
      </g>

      {/* Finans uygulamasi */}
      <Beam d="M384 170 C 404 170, 408 160, 428 160" delay={0.5} faint />
      <Phone x={428} y={92} w={92} h={180}>
        <rect x={438} y={116} width={72} height={60} rx="6" fill={C.bg2} stroke={C.line} strokeWidth="0.8" />
        <Spark x={444} y={124} w={60} h={44} points={[0.2, 0.3, 0.26, 0.45, 0.5, 0.72, 0.84]} />
        <Lines x={440} y={192} w={62} rows={3} gap={12} thick={4} />
        <rect x={440} y={236} width={68} height={20} rx="10" fill="transparent" stroke={C.line} strokeWidth="0.9" />
      </Phone>

      {/* Yapay zeka */}
      <Panel x={540} y={110} w={84} h={92} hot>
        <circle className="sv-pulse" cx={582} cy={152} r={24} fill="none" stroke={C.hot} strokeWidth="1" opacity="0.6" />
        <Cube x={582} y={152} s={17} hot />
      </Panel>
      <Beam d="M540 156 C 530 156, 528 200, 384 214" delay={0.7} />
      <Node x={540} y={240} r={4} />
      <Node x={570} y={262} r={4} hot />
      <Node x={600} y={240} r={4} />
    </g>
  );
}
