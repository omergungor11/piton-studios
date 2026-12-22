'use client';

import { Ambient, ArtFrame, Bars, Beam, Browser, Bubble, C, Check, Clock, Cross, Doc, Lines, Panel, Phone, Shield, Stack, useArt } from '../kit';

/**
 * Sitede ve kampanya mesajlarinda uyum akisi. Solda iki kaynak: magaza sitesi (bilgi, siparis, kampanya kosullari)
 * ve kampanya mesaji gonderen telefon. Ikisi de ortadaki onay ve kayit paneline (kalkan + katman yigini) baglanir;
 * ustte ret talebinin islenmesi icin kalan sureyi gosteren saat. Sagda iki sonuc: ustte onayli belge (uyumlu),
 * altta carpili ve yukselen cubuklu kirmizi panel (ceza).
 */
export default function TurkiyeEcommerceFines2027Figure({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={190} r={290} />
      <Scene />
    </ArtFrame>
  );
}

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Site */}
      <Browser x={20} y={44} w={160} h={124}>
        <Lines x={34} y={76} w={128} rows={3} gap={12} thick={4} accentFirst />
        <rect x={34} y={120} width={60} height={34} rx="6" fill="#FFFFFF" fillOpacity="0.05" stroke={C.line} strokeWidth="0.8" />
        <rect x={104} y={128} width={56} height={18} rx="9" fill="transparent" stroke={C.accent} strokeWidth="0.9" />
      </Browser>

      {/* Telefon */}
      <Phone x={52} y={198} w={96} h={150}>
        <Bubble x={64} y={222} w={70} h={28} side="left" rows={2} />
        <Bubble x={72} y={262} w={66} h={28} side="right" rows={2} />
      </Phone>

      <Beam d="M180 106 C 214 106, 220 190, 250 190" delay={0.1} />
      <Beam d="M148 272 C 200 272, 214 214, 250 214" delay={0.25} />

      {/* Onay ve kayit */}
      <rect x={250} y={140} width={140} height={128} rx="12" fill={C.accent} opacity="0.1" filter={`url(#${ids.bloom})`} />
      <Panel x={250} y={140} w={140} h={128} hot>
        <Stack x={266} y={160} w={70} count={4} gap={14} hotIndex={0} />
        <Shield x={362} y={176} s={30} />
        <Lines x={266} y={232} w={108} rows={2} gap={11} thick={3} />
      </Panel>

      {/* Ret suresi */}
      <Panel x={276} y={30} w={88} h={84}>
        <Clock cx={320} cy={72} r={26} hand={0.62} />
      </Panel>
      <path d="M320 114 L 320 140" stroke={C.line} strokeWidth="1" strokeDasharray="3 4" />

      {/* Uyumlu sonuc */}
      <Beam d="M390 180 C 420 180, 420 110, 452 110" delay={0.4} />
      <Panel x={452} y={56} w={160} h={108}>
        <Doc x={470} y={72} w={56} h={76} rows={4} />
        <Check x={572} y={110} s={20} />
      </Panel>

      {/* Ceza */}
      <path className="sv-flow" d="M390 236 C 420 236, 420 290, 452 290" fill="none" stroke={C.accent} strokeWidth="1.4" strokeDasharray="4 6" />
      <Panel x={452} y={222} w={160} h={128} hot>
        <Cross x={482} y={252} s={11} />
        <Bars x={506} y={240} w={92} h={92} values={[0.42, 0.58, 0.82]} hotIndex={2} />
        <rect x={466} y={336} width={134} height={1.2} fill={C.line} />
      </Panel>
    </g>
  );
}
