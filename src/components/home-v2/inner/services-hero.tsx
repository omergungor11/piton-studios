import type { CSSProperties } from 'react';
import { SERVICES } from '@/lib/data';

/**
 * Hizmetler açılışının arka planı (Ömer, 2026-12-21: "teknoloji şeritleri, geniş alanda, hep farklı teknoloji").
 * Hizmetlerde kullandığımız araçların tamamı, eğik şeritlerde zıt yönlere kayar. Liste veriden üretilir; bir araç yalnız
 * bir şeritte ve bir kez geçer, şerit ekrandan uzun olduğu için aynı ad ekranda iki kez görünmez.
 * Hareket CSS'te (services-list.css), hareketi azalt açıkken durur. Dekoratif: ekran okuyucudan gizli.
 */
const ROWS = 7;
const TOOLS = [...new Set(SERVICES.flatMap((s) => s.tools ?? []))];

export default function ServicesTech() {
  const rows = Array.from({ length: ROWS }, (_, r) => TOOLS.filter((_, i) => i % ROWS === r));
  return (
    <div className="inner-services-tech" aria-hidden="true">
      {rows.map((tools, r) => {
        const words = tools.map((tool, i) => (
          <span key={tool} className={(i + r) % 5 === 0 ? 'is-accent' : undefined}>
            {tool}
          </span>
        ));
        return (
          <div key={r} className="inner-services-tech__row" style={{ '--r': r } as CSSProperties}>
            {/* Şerit iki kez yazılır: yarısı kadar kayınca başa döner, dikiş görünmez. */}
            <div className="inner-services-tech__run">{words}</div>
            <div className="inner-services-tech__run">{words}</div>
          </div>
        );
      })}
    </div>
  );
}
