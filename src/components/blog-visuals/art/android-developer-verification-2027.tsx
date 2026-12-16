'use client';

import { Ambient, ArtFrame, Beam, Browser, C, Check, Cross, Cube, Doc, Floor, Grid, Lines, Panel, Phone, Reflection, Shield, useArt } from '../kit';

/**
 * Android gelistirici dogrulamasi — ortada kalkanla korunan bir telefon. Uc kaynaktan telefona uygulama paketleri
 * (kup) akar: soldaki uygulama magazasi ve sagdaki kimlik belgesiyle eslesmis kayitli paket onayla telefona ulasir.
 * Sol alttaki indirme penceresinden gelen kayitsiz paket telefonun onundeki kapida durur (carpi), yolu kesik kalir.
 */
export default function AndroidDeveloperVerification2027Art({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={170} r={260} />
      <Floor horizon={320} vx={320} />
      <Reflection cx={320} cy={336} rx={120} ry={12} opacity={0.45} />
      <Scene />
    </ArtFrame>
  );
}

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Telefon */}
      <rect x={268} y={64} width={104} height={196} rx="18" fill={C.accent} opacity="0.1" filter={`url(#${ids.bloom})`} />
      <Phone x={268} y={64} w={104} h={196} hot>
        <Grid x={282} y={92} cols={3} rows={3} cell={22} gap={6} hot={[4]} />
        <Lines x={284} y={196} w={72} rows={3} gap={11} thick={3} accentFirst />
      </Phone>
      <g className="sv-float">
        <Shield x={320} y={44} s={24} />
      </g>

      {/* Magaza (kayitli) */}
      <Panel x={40} y={56} w={132} h={104}>
        <Grid x={56} y={72} cols={4} rows={3} cell={18} gap={7} hot={[5]} />
      </Panel>
      <Beam d="M172 108 C 210 108, 230 120, 268 128" delay={0.2} />
      <Cube x={214} y={104} s={12} hot />
      <Check x={252} y={146} s={14} />

      {/* Kimlik belgesi (kayitli gelistirici) */}
      <Doc x={500} y={70} w={86} h={104} hot rows={5} />
      <Beam d="M500 122 C 450 122, 420 150, 372 156" delay={0.5} />
      <Cube x={440} y={124} s={12} hot />
      <Check x={392} y={176} s={14} />

      {/* Kayitsiz indirme */}
      <Browser x={40} y={196} w={150} h={96}>
        <rect x={56} y={226} width={52} height={50} rx="6" fill="transparent" stroke={C.line} strokeWidth="0.9" strokeDasharray="3 4" />
        <path d="M82 236 L 82 260 M 74 252 L 82 260 L 90 252" fill="none" stroke={C.muted} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <Lines x={118} y={232} w={58} rows={3} gap={11} thick={3} />
      </Browser>
      <path d="M190 244 C 220 244, 236 236, 252 232" fill="none" stroke={C.line} strokeWidth="1.2" strokeDasharray="3 5" />
      <Cube x={218} y={236} s={12} />
      <circle cx={256} cy={230} r={11} fill={C.bg2} stroke={C.hot} strokeWidth="1" />
      <Cross x={256} y={230} s={8} />
    </g>
  );
}
