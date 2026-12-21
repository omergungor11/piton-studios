'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useLocale } from 'next-intl';

export interface FaqLink {
  title: string;
  href: string;
}

export interface FaqRow {
  id: string;
  q: string;
  a: string;
  detail: string[];
  list: string[];
  services: FaqLink[];
  posts: FaqLink[];
}

export interface FaqGroup {
  id: string;
  n: string;
  title: string;
  desc: string;
  items: FaqRow[];
}

export interface FaqLabels {
  page: string;
  title: string;
  lead: string;
  placeholder: string;
  empty: string;
  results: string;
  count: string;
  updated: string;
  updatedDate: string;
  jump: string;
  featured: string;
  copyLink: string;
  relatedServices: string;
  relatedPosts: string;
  reset: string;
}

/** `#faq-{id}` hedefindeki soruyu açar; kaydırmayı motor yapar. */
function openTarget(hash: string): HTMLDetailsElement | null {
  const id = decodeURIComponent(hash.replace(/^.*#/, ''));
  if (!id.startsWith('faq-')) return null;
  const el = document.getElementById(id);
  if (!(el instanceof HTMLDetailsElement)) return null;
  el.open = true;
  return el;
}

/**
 * SSS: arama + kategori gezinmesi + soru listesi. Cevaplar native `<details>` içinde ve kapalıyken de DOM'da;
 * aramaya uymayan soru silinmez, `hidden` alır. İlk iki bölüm (giriş, liste) tek durum paylaştığı için birlikte çizilir.
 */
export default function FaqSearch({ groups, labels, featured, arrow }: { groups: FaqGroup[]; labels: FaqLabels; featured: { id: string; q: string }[]; arrow: ReactNode }) {
  const locale = useLocale();
  const [query, setQuery] = useState('');

  useEffect(() => {
    // Doğrudan #faq-… ile gelince motorun açılış kaydırması hedefi ekrana getirmediyse (giriş bitince) burada getirilir.
    const first = openTarget(window.location.hash);
    const settle = first
      ? window.setTimeout(() => {
          const top = first.getBoundingClientRect().top;
          if (top < 0 || top > window.innerHeight * 0.6) window.scrollTo({ top: top + window.scrollY, behavior: 'auto' });
        }, 2500)
      : undefined;
    const onHash = () => openTarget(window.location.hash);
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href*="#faq-"]');
      if (link) openTarget(link.getAttribute('href') ?? '');
    };
    window.addEventListener('hashchange', onHash);
    document.addEventListener('click', onClick);
    return () => {
      window.clearTimeout(settle);
      window.removeEventListener('hashchange', onHash);
      document.removeEventListener('click', onClick);
    };
  }, []);

  const haystack = useMemo(() => {
    const map = new Map<string, string>();
    for (const g of groups) for (const r of g.items) map.set(r.id, [r.q, r.a, ...r.detail, ...r.list].join(' ').toLocaleLowerCase(locale));
    return map;
  }, [groups, locale]);

  const needle = query.trim().toLocaleLowerCase(locale);
  const searching = needle.length > 0;
  const matches = (id: string) => !searching || (haystack.get(id) ?? '').includes(needle);
  const matchCount = groups.reduce((sum, g) => sum + g.items.filter((r) => matches(r.id)).length, 0);

  return (
    <>
      <section className="home-section home-about home-about--direct surface-white inner-pages-head inner-faq-head" data-surface-layer="silk" data-bend="0" id="about" data-section-label={labels.page}>
        <div className="about__pin about__pin--stage">
          <p className="section-label"><span>01</span>{labels.page}</p>
          <h1 className="home-section__heading inner-pages-head__title">{labels.title}</h1>
          <p className="inner-pages-head__lead">{labels.lead}</p>
          <div className="inner-faq-search">
            <label className="visually-hidden" htmlFor="faq-search">{labels.placeholder}</label>
            <input id="faq-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={labels.placeholder} autoComplete="off" />
            <p className="inner-faq-search__status" aria-live="polite">
              {searching ? (
                <>
                  {labels.results.replace('{count}', String(matchCount))}{' '}
                  <button type="button" className="inner-faq-search__reset" onClick={() => setQuery('')}>{labels.reset}</button>
                </>
              ) : (
                <>
                  {labels.count} · {labels.updated}: <time dateTime={labels.updatedDate}>{labels.updatedDate}</time>
                </>
              )}
            </p>
          </div>
          <nav className="inner-faq-jump inner-pages-index" aria-label={labels.jump}>
            <ul>
              {groups.map((g) => (
                <li key={g.id}>
                  <a href={`#faq-cat-${g.id}`}>
                    <span className="inner-pages-index__n" aria-hidden="true">{g.n}</span>
                    <span className="inner-pages-index__t">{g.title}</span>
                    <span className="inner-pages-index__go" aria-hidden="true">{arrow}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <article className="home-section surface-white inner-faq-body" data-surface-shader="silk" data-nav-compact="" id="questions" aria-label={labels.page}>
        {featured.length > 0 ? (
          <div className="inner-faq-featured">
            <h2 className="inner-faq-featured__title">{labels.featured}</h2>
            <ul>
              {featured.map((f) => (
                <li key={f.id}><a href={`#faq-${f.id}`} className="text-link">{f.q}</a></li>
              ))}
            </ul>
          </div>
        ) : null}

        {groups.map((g) => (
          <section key={g.id} id={`faq-cat-${g.id}`} className="inner-faq-cat" hidden={!g.items.some((r) => matches(r.id))}>
            <div className="inner-faq-cat__head">
              <p className="inner-faq-cat__n" aria-hidden="true">{g.n}</p>
              <h2 className="inner-faq-cat__title">{g.title}</h2>
              <p className="inner-faq-cat__desc">{g.desc}</p>
            </div>
            <div className="inner-faq-list">
              {g.items.map((r) => (
                <details key={r.id} id={`faq-${r.id}`} className="inner-faq-item" hidden={!matches(r.id)} open={searching ? true : undefined}>
                  <summary>
                    <h3 className="faq-q">{r.q}</h3>
                  </summary>
                  <div className="inner-faq-answer">
                    <p className="faq-lead">{r.a}</p>
                    {r.detail.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
                    {r.list.length > 0 ? <ul>{r.list.map((line, i) => <li key={i}>{line}</li>)}</ul> : null}
                    <div className="inner-faq-links">
                      <a href={`#faq-${r.id}`} className="inner-faq-links__copy">{labels.copyLink} #</a>
                      {r.services.length > 0 ? (
                        <p>
                          <span>{labels.relatedServices}</span>
                          {r.services.map((s) => <a key={s.href} href={s.href} className="text-link">{s.title} {arrow}</a>)}
                        </p>
                      ) : null}
                      {r.posts.length > 0 ? (
                        <p>
                          <span>{labels.relatedPosts}</span>
                          {r.posts.map((s) => <a key={s.href} href={s.href} className="text-link">{s.title} {arrow}</a>)}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
        {searching && matchCount === 0 ? <p className="inner-faq-empty">{labels.empty}</p> : null}
      </article>
    </>
  );
}
