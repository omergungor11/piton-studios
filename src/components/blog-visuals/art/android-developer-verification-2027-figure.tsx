'use client';

import { Ambient, ArtFrame, Arrow, Beam, Browser, C, Check, Cross, Doc, Grid, Lines, Panel, Phone, Shield, Stack, useArt } from '../kit';

/**
 * Dogrulama akisi. Solda gelistirici: kimlik belgesi ve onay. Ortada kayit paneli (uygulama yigini, biri vurgulu).
 * Kayittan uc dagitim kanalina isik yollari: uygulama magazasi, ikinci bir magaza ve dogrudan indirme. Uc kanal
 * sagdaki telefona baglanir; telefonun ustunde kalkan. Altta kayitsiz paketin yolu kesik ve carpida biter. En altta
 * kurumun yonetilen magazasi (kalkanli panel) ayri, soluk bir yolla dogrudan telefona gider.
 */
export default function AndroidDeveloperVerification2027Figure({ label }: { label: string }) {
  return (
    <ArtFrame label={label}>
      <Ambient cx={320} cy={180} r={290} />
      <Scene />
    </ArtFrame>
  );
}

const CHANNELS = [{ y: 30 }, { y: 112 }, { y: 194 }] as const;

function Scene() {
  const ids = useArt();
  return (
    <g>
      {/* Gelistirici kimligi */}
      <Doc x={28} y={92} w={72} h={94} hot rows={4} />
      <Check x={90} y={178} s={14} />
      <Beam d="M100 139 L 142 139" delay={0.1} />

      {/* Kayit */}
      <rect x={142} y={88} width={108} height={102} rx="12" fill={C.accent} opacity="0.08" filter={`url(#${ids.bloom})`} />
      <Panel x={142} y={88} w={108} h={102} hot>
        <Stack x={158} y={104} w={76} count={5} gap={14} hotIndex={1} />
      </Panel>

      {/* Dagitim kanallari */}
      {CHANNELS.map((ch, i) => (
        <g key={ch.y}>
          <Beam d={`M250 139 C 280 139, 286 ${ch.y + 36}, 316 ${ch.y + 36}`} delay={0.3 + i * 0.2} faint={i !== 0} />
          {i < 2 ? (
            <Panel x={316} y={ch.y} w={120} h={72}>
              <Grid x={332} y={ch.y + 14} cols={4} rows={2} cell={16} gap={7} hot={i === 0 ? [1] : []} />
            </Panel>
          ) : (
            <Browser x={316} y={ch.y} w={120} h={72}>
              <path d={`M350 ${ch.y + 30} L 350 ${ch.y + 52} M 342 ${ch.y + 44} L 350 ${ch.y + 52} L 358 ${ch.y + 44}`} fill="none" stroke={C.muted} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <Lines x={372} y={ch.y + 32} w={50} rows={2} gap={11} thick={3} />
            </Browser>
          )}
          <Beam d={`M436 ${ch.y + 36} C 470 ${ch.y + 36}, 476 150, 512 150`} delay={0.6 + i * 0.2} faint />
        </g>
      ))}

      {/* Telefon */}
      <Phone x={512} y={70} w={100} h={190} hot>
        <Grid x={526} y={98} cols={3} rows={3} cell={20} gap={7} hot={[4]} />
        <Lines x={528} y={196} w={70} rows={3} gap={11} thick={3} accentFirst />
      </Phone>
      <Shield x={562} y={50} s={20} />

      {/* Kayitsiz paket */}
      <path d="M250 176 C 270 250, 300 300, 330 300" fill="none" stroke={C.line} strokeWidth="1.2" strokeDasharray="3 5" />
      <circle cx={342} cy={300} r={11} fill={C.bg2} stroke={C.hot} strokeWidth="1" />
      <Cross x={342} y={300} s={8} />

      {/* Yonetilen kurumsal magaza */}
      <Panel x={392} y={290} w={110} h={72}>
        <Shield x={418} y={326} s={16} hot={false} />
        <Lines x={440} y={314} w={50} rows={3} gap={11} thick={3} />
      </Panel>
      <path className="sv-flow" d="M502 326 C 540 326, 562 300, 562 260" fill="none" stroke={C.accent} strokeWidth="1.2" strokeDasharray="4 6" />
      <Arrow x={562} y={266} angle={-90} s={8} />
    </g>
  );
}
