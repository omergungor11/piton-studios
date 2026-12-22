import type { ComponentProps } from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/components/navigation/intent-link';
import type { Href } from '@/lib/seo';

type LinkHref = ComponentProps<typeof Link>['href'];

type Props = {
  page: number;
  totalPages: number;
  /** Sayfa numarasından href üretir; blog listesi ve konu listesi farklı rotalar kullanır. */
  hrefFor: (page: number) => Href;
};

/** Her zaman ilk, son, aktif ve komşu sayfalar; aradaki boşluklar '…' ile işaretlenir. */
function pageWindow(page: number, total: number): (number | 'gap')[] {
  const wanted = new Set<number>([1, total, page - 1, page, page + 1]);
  if (page <= 3) [2, 3].forEach((n) => wanted.add(n));
  if (page >= total - 2) [total - 1, total - 2].forEach((n) => wanted.add(n));

  const numbers = [...wanted].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);

  const out: (number | 'gap')[] = [];
  let previous = 0;
  for (const n of numbers) {
    if (previous && n - previous > 1) out.push('gap');
    out.push(n);
    previous = n;
  }
  return out;
}

export default async function BlogPagination({ page, totalPages, hrefFor }: Props) {
  if (totalPages <= 1) return null;

  const t = await getTranslations('v2Blog');
  const items = pageWindow(page, totalPages);
  // seo.Href parametre tipleri gevşek; Link'in kesin birleşim tipine çevriliyor.
  const href = (n: number) => hrefFor(n) as LinkHref;

  return (
    <nav className="v2-blog-pager" aria-label={t('pagination.label')}>
      <ul className="v2-blog-pager__list">
        {page > 1 && (
          <li>
            <Link href={href(page - 1)} rel="prev" className="v2-blog-pager__link v2-blog-pager__link--edge">
              <span aria-hidden="true">←</span> {t('pagination.prev')}
            </Link>
          </li>
        )}

        {items.map((item, i) =>
          item === 'gap' ? (
            <li key={`gap-${i}`}>
              <span className="v2-blog-pager__gap" aria-hidden="true">
                …
              </span>
            </li>
          ) : item === page ? (
            <li key={item}>
              <span className="v2-blog-pager__current" aria-current="page">
                {item}
              </span>
            </li>
          ) : (
            <li key={item}>
              <Link href={href(item)} className="v2-blog-pager__link" aria-label={t('pagination.goToPage', { page: item })}>
                {item}
              </Link>
            </li>
          )
        )}

        {page < totalPages && (
          <li>
            <Link href={href(page + 1)} rel="next" className="v2-blog-pager__link v2-blog-pager__link--edge">
              {t('pagination.next')} <span aria-hidden="true">→</span>
            </Link>
          </li>
        )}
      </ul>
      <p className="v2-blog-pager__status v2-muted">{t('pagination.status', { page, total: totalPages })}</p>
    </nav>
  );
}
