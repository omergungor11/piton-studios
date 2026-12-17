'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { onScrollFrame } from './scroll-frame';

export interface CounterItem {
  id: string;
  title: string;
  /** Satır açılınca görünen içerik (metin, etiketler, bağlantı). Kapalıyken de DOM'da ve ekran okuyucuda. */
  body?: ReactNode;
  /** Başlık satırının sağındaki küçük bilgi (ör. süre, kategori). */
  meta?: ReactNode;
  /** Sayacın altında, bu satır etkinken görünen öğe (ör. hizmetin SVG sahnesi). Dekoratiftir. */
  aside?: ReactNode;
}

export interface CounterListProps {
  items: CounterItem[];
  /** Satır başlıklarının seviyesi (sayfa yapısına göre). */
  headingLevel?: 'h2' | 'h3' | 'h4';
  /** Liste için erişilebilir ad. */
  label?: string;
  className?: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Sayaçlı liste (anasayfa Hizmetler): solda yapışkan dev sayaç ve ilerleme çizgileri, sağda satırlar.
 * Ekranın ortasını geçen satır etkin olur; etkin ve üstündeki satırlar açıktır (yukarıdaki içerik kapanıp
 * sayfayı zıplatmasın diye). Yalnız gerçek sıralar ya da sayısı anlam taşıyan listeler için.
 * Dar ekranda (<900px) sayaç gizlenir, tüm satırlar açık. Kaydırma okuması karede bir, state yalnız etkin satır
 * değişince güncellenir.
 */
export default function CounterList({ items, headingLevel = 'h3', label, className }: CounterListProps) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const Heading = headingLevel;
  const total = items.length;
  const hasAside = items.some((item) => item.aside);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const rows = Array.from(list.children) as HTMLElement[];
    let last = -1;
    return onScrollFrame(() => {
      const line = window.innerHeight * 0.5;
      let index = 0;
      for (let i = 0; i < rows.length; i++) {
        if (rows[i].getBoundingClientRect().top <= line) index = i;
      }
      if (index !== last) {
        last = index;
        setActive(index);
      }
    });
  }, [items.length]);

  return (
    <div className={`v2-counter ${className ?? ''}`.trim()}>
      <div className="v2-counter__aside" aria-hidden="true">
        <div className="v2-counter__head">
          <span className="v2-counter__num">
            <span className="v2-counter__track" style={{ transform: `translateY(${-active}em)` }}>
              {items.map((item, i) => (
                <span key={item.id}>{pad(i + 1)}</span>
              ))}
            </span>
          </span>
          <span className="v2-counter__total v2-label">/{pad(total)}</span>
        </div>
        <div className="v2-counter__ticks" style={{ '--n': total } as CSSProperties}>
          {items.map((item, i) => (
            <span key={item.id} data-on={i <= active ? '' : undefined} />
          ))}
        </div>
        {hasAside ? (
          <div className="v2-counter__asides">
            {items.map((item, i) => (
              <div key={item.id} className="v2-counter__aside-item" data-on={i === active ? '' : undefined}>
                {item.aside}
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <ol ref={listRef} className="v2-counter__list" aria-label={label}>
        {items.map((item, i) => (
          <li
            key={item.id}
            className="v2-counter__row"
            data-state={i === active ? 'active' : i < active ? 'past' : 'next'}
            onFocus={() => setActive((a) => Math.max(a, i))}
          >
            <span className="v2-counter__idx v2-label" aria-hidden="true">
              {pad(i + 1)}
            </span>
            <div className="v2-counter__line">
              <Heading className="v2-counter__title">{item.title}</Heading>
              {item.meta ? <div className="v2-counter__meta">{item.meta}</div> : null}
            </div>
            {item.body ? (
              <div className="v2-counter__body">
                <div>{item.body}</div>
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
