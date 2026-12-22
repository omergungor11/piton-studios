'use client';

import { PARTNERS } from '@/components/partner-badges';

/** Hizmet sayfası rozetleri (site-v2): renkler yüzeyden gelir, açık ve koyu zeminde okunur. */
export default function ServicePartners({ filter }: { filter: string[] }) {
  return (
    <ul className="v2-services__badges">
      {PARTNERS.filter((p) => filter.includes(p.id)).map((p) => (
        <li key={p.id}>
          {p.icon}
          <span>{p.name}</span>
        </li>
      ))}
    </ul>
  );
}
