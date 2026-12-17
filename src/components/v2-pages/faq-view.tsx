'use client';

import '@/styles/v2/pages/pages.css';
import { useEffect, useMemo, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/components/navigation/intent-link';
import PageShell from '@/components/page-shell';
import Surface from '@/components/v2/surface';
import ClosingBlock from '@/components/v2/closing-block';
import { ArrowIcon, PlusIcon } from '@/components/v2/icons';
import PageHead from '@/components/v2-pages/page-head';
import { SERVICES } from '@/lib/data';
import { FAQ_CATEGORIES, FAQ_ITEMS, FAQ_COUNT, FAQ_UPDATED, type FaqItem } from '@/lib/faq';

export interface FaqPostLink {
  slug: string;
  title: string;
}

interface Props {
  /** translationKey -> blog yazisi; sunucuda cozulur, burada yalnizca okunur. */
  postLinks: Record<string, FaqPostLink | null>;
}

interface FaqEntry {
  item: FaqItem;
  q: string;
  a: string;
  detail: string[];
  list: string[];
  haystack: string;
}

const SERVICE_SLUGS = new Set(SERVICES.map((service) => service.slug));

/** `#faq-{id}` adresiyle gelen ziyaretçi için ilgili soruyu açar ve görünür yere kaydırır. */
function useOpenHashTarget() {
  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id.startsWith('faq-')) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        el.scrollIntoView({ block: 'center' });
      }
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);
}

export default function FaqView({ postLinks }: Props) {
  const t = useTranslations('faqPage');
  const ti = useTranslations('faqItems');
  const ts = useTranslations('servicesList');
  const locale = useLocale();
  const [query, setQuery] = useState('');
  useOpenHashTarget();

  // Çevirisi tamamlanmamış sorular hiç render edilmez.
  const entries = useMemo<FaqEntry[]>(() => {
    const rows: FaqEntry[] = [];
    for (const item of FAQ_ITEMS) {
      if (!ti.has(`${item.id}.q`) || !ti.has(`${item.id}.a`)) continue;
      const q = ti(`${item.id}.q`);
      const a = ti(`${item.id}.a`);
      const detail = ti.has(`${item.id}.detail`) ? (ti.raw(`${item.id}.detail`) as string[]) : [];
      const list = ti.has(`${item.id}.list`) ? (ti.raw(`${item.id}.list`) as string[]) : [];
      rows.push({ item, q, a, detail, list, haystack: [q, a, ...detail, ...list].join(' ').toLocaleLowerCase(locale) });
    }
    return rows;
  }, [ti, locale]);

  const needle = query.trim().toLocaleLowerCase(locale);
  const searching = needle.length > 0;
  const matches = (entry: FaqEntry) => !searching || entry.haystack.includes(needle);
  const matchCount = entries.filter(matches).length;
  const featured = entries.filter((entry) => entry.item.featured);

  const renderItem = (entry: FaqEntry) => {
    const { item } = entry;
    const services = (item.services ?? []).filter((slug) => SERVICE_SLUGS.has(slug));
    const posts = (item.posts ?? []).map((key) => postLinks[key]).filter((post): post is FaqPostLink => Boolean(post));

    return (
      <details key={item.id} id={`faq-${item.id}`} className="v2-pages-qa" hidden={!matches(entry)} open={searching ? true : undefined}>
        <summary>
          <h3 className="v2-pages-qa__q">{entry.q}</h3>
          <span className="v2-pages-qa__icon" aria-hidden="true">
            <PlusIcon size={16} />
          </span>
        </summary>
        <div className="v2-pages-qa__a">
          <p className="faq-lead v2-pages-qa__lead">{entry.a}</p>
          {entry.detail.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
          {entry.list.length > 0 ? (
            <ul>
              {entry.list.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          ) : null}
          <div className="v2-pages-qa__links">
            <a href={`#faq-${item.id}`} className="v2-link v2-muted">
              {t('copyLink')} #
            </a>
            {services.map((slug) => (
              <Link key={slug} href={{ pathname: '/services/[slug]', params: { slug } }} className="v2-link">
                {ts(`${slug}.title`)} <ArrowIcon />
              </Link>
            ))}
            {posts.map((post) => (
              <Link key={post.slug} href={{ pathname: '/blog/[slug]', params: { slug: post.slug } }} className="v2-link">
                {post.title} <ArrowIcon />
              </Link>
            ))}
          </div>
        </div>
      </details>
    );
  };

  return (
    <PageShell bare>
      <PageHead title={t('subtitle')} lead={t('lead')} label={t('title')} size="heading">
        <div className="v2-pages-faqsearch">
          <label className="v2-visually-hidden" htmlFor="faq-search">
            {t('searchPlaceholder')}
          </label>
          <input id="faq-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('searchPlaceholder')} />
          <p className="v2-muted" aria-live="polite">
            {searching ? (
              t('resultCount', { count: matchCount })
            ) : (
              <>
                {t('countLabel', { count: FAQ_COUNT })} · {t('updatedLabel')}: <time dateTime={FAQ_UPDATED}>{FAQ_UPDATED}</time>
              </>
            )}
          </p>
        </div>
        {featured.length > 0 ? (
          <ul className="v2-pages-chips">
            {featured.map((entry) => (
              <li key={entry.item.id}>
                <a href={`#faq-${entry.item.id}`}>{entry.q}</a>
              </li>
            ))}
          </ul>
        ) : null}
      </PageHead>

      <Surface tone="light" enter="sheet" label={t('title')} className="v2-pages-faq">
        <nav className="v2-pages-faq__nav" aria-label={t('title')}>
          <ul>
            {FAQ_CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <a href={`#faq-cat-${cat.id}`}>{t(`categories.${cat.id}.title`)}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="v2-pages-faq__body">
          {FAQ_CATEGORIES.map((cat) => {
            const catEntries = entries.filter((entry) => entry.item.cat === cat.id);
            return (
              <section key={cat.id} id={`faq-cat-${cat.id}`} className="v2-pages-faq__cat" hidden={!catEntries.some(matches)}>
                <h2 className="v2-heading">{t(`categories.${cat.id}.title`)}</h2>
                <p className="v2-lead v2-muted">{t(`categories.${cat.id}.desc`)}</p>
                <div>{catEntries.map(renderItem)}</div>
              </section>
            );
          })}
          {searching && matchCount === 0 ? <p className="v2-lead v2-muted">{t('searchEmpty')}</p> : null}
        </div>
      </Surface>

      <ClosingBlock tone="dark" title={t('ctaTitle')} text={t('ctaDesc')} />
    </PageShell>
  );
}
