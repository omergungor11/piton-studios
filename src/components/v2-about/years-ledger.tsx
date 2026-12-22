'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/components/navigation/intent-link';
import ProjectThumb from '@/components/v2/project-thumb';
import { onScrollFrame } from '@/components/v2/scroll-frame';

export interface LedgerWork {
  slug: string;
  title: string;
  kind: string;
  kindLang?: string;
  image?: string;
}

export interface LedgerYear {
  year: number;
  note?: string;
  countLabel: string;
  works: LedgerWork[];
}

/**
 * Yıllara göre işler: sağda yıl yıl proje kareleri, solda yapışkan sayaç (yıl + birikmiş toplam + her proje için bir nokta).
 * Bir yıl ekranın ortasını geçince sayaç o yıla geçer, noktalar o yıla kadar dolar; yılın kareleri ekrana girerken açılır.
 * Bütün kareler ve metin her zaman DOM'da; hareket azaltmada açılış yok.
 */
export default function YearsLedger({ years }: { years: LedgerYear[] }) {
  const t = useTranslations('v2About.years');
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const totals = years.reduce<number[]>((acc, y, i) => [...acc, (acc[i - 1] ?? 0) + y.works.length], []);
  const total = totals[totals.length - 1] ?? 0;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const blocks = Array.from(root.querySelectorAll<HTMLElement>('[data-year-block]'));

    let current = -1;
    const stop = onScrollFrame(() => {
      const vh = window.innerHeight;
      let idx = 0;
      for (let i = 0; i < blocks.length; i++) {
        const top = blocks[i].getBoundingClientRect().top;
        if (top <= vh * 0.55) idx = i;
        // Üstü ekranın alt kısmına girdiyse açılır; atlanan (yukarıda kalan) yıllar da açık kalır.
        if (top <= vh * 0.88 && !('shown' in blocks[i].dataset)) blocks[i].dataset.shown = '';
      }
      if (idx !== current) {
        current = idx;
        setActive(idx);
      }
    });
    root.dataset.armed = '';
    return stop;
  }, []);

  const filled = totals[active] ?? 0;
  const prevFilled = totals[active - 1] ?? 0;
  const current = years[active];

  return (
    <div ref={rootRef} className="v2-about-ledger">
      <div className="v2-about-ledger__aside" aria-hidden="true">
        <p className="v2-about-ledger__year">
          {years.map((y, i) => (
            <span key={y.year} data-on={i === active ? '' : undefined}>
              {y.year}
            </span>
          ))}
        </p>
        <p className="v2-about-ledger__count">
          <span>{current?.countLabel}</span>
          <span className="v2-muted">{t('total', { count: filled })}</span>
        </p>
        <div className="v2-about-ledger__dots">
          {Array.from({ length: total }, (_, i) => (
            <i key={i} data-s={i < prevFilled ? 'old' : i < filled ? 'new' : undefined} />
          ))}
        </div>
      </div>

      <div className="v2-about-ledger__years">
        {years.map((y) => (
          <section key={y.year} className="v2-about-ledger__block" data-year-block aria-labelledby={`v2-year-${y.year}`}>
            <header className="v2-about-ledger__head">
              <h3 id={`v2-year-${y.year}`} className="v2-title">
                {y.year}
              </h3>
              <p className="v2-muted">{y.countLabel}</p>
              {y.note ? <p className="v2-about-ledger__note">{y.note}</p> : null}
            </header>
            <ul className="v2-about-ledger__grid">
              {y.works.map((w, i) => (
                <li key={w.slug} style={{ '--i': Math.min(i, 14) } as CSSProperties}>
                  <Link href={{ pathname: '/projects/[slug]', params: { slug: w.slug } }} className="v2-about-ledger__tile">
                    <ProjectThumb title={w.title} src={w.image} kind={w.kind} kindLang={w.kindLang} sizes="(max-width: 899px) 45vw, 220px" />
                    <span className="v2-about-ledger__name">{w.title}</span>
                    <span className="v2-about-ledger__kind" lang={w.kindLang}>
                      {w.kind}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
