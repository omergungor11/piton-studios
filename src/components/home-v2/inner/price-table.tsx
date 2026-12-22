'use client';

import { useState } from 'react';

export interface PriceColumn {
  key: string;
  name: string;
  /** Başlangıç fiyatı ve altındaki "… kadar" / "ve üzeri" satırı. */
  from: string;
  upTo: string;
  cells: string[];
  href: string;
}

/** Paket karşılaştırması. Üzerine gelinen ya da odaklanan sütun aydınlanır; telefonda yalnız seçili sütun görünür. */
export default function PriceTable({ columns, rows, caption, feature, cta, picker }: { columns: PriceColumn[]; rows: string[]; caption: string; feature: string; cta: string; picker: string }) {
  const [active, setActive] = useState(1);
  const on = (i: number) => (i === active ? 'is-on' : undefined);
  const light = (i: number) => ({ onPointerEnter: () => setActive(i), onClick: () => setActive(i) });

  return (
    <>
      <div className="price-table__picks" role="group" aria-label={picker}>
        {columns.map((c, i) => (
          <button key={c.key} type="button" className="price-pick" aria-pressed={i === active} onClick={() => setActive(i)}>{c.name}</button>
        ))}
      </div>
      <table className="price-table">
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            <th scope="col"><span className="visually-hidden">{feature}</span></th>
            {columns.map((c, i) => (
              <th key={c.key} scope="col" className={on(i)} {...light(i)}>
                <span className="price-table__name">{c.name}</span>
                <span className="price-table__from">{c.from}</span>
                <span className="price-table__to">{c.upTo}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={row}>
              <th scope="row">{row}</th>
              {columns.map((c, i) => (
                <td key={c.key} className={on(i)} {...light(i)}>{c.cells[r]}</td>
              ))}
            </tr>
          ))}
          <tr className="price-table__asks">
            <td></td>
            {columns.map((c, i) => (
              <td key={c.key} className={on(i)} {...light(i)} onFocus={() => setActive(i)}>
                <a href={c.href} target="_blank" rel="noopener" aria-label={`${cta}: ${c.name}`}>{cta}</a>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </>
  );
}
