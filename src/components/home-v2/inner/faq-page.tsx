import { getLocale, getMessages, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import { SERVICES } from '@/lib/data';
import { FAQ_CATEGORIES, FAQ_COUNT, FAQ_ITEMS, FAQ_UPDATED } from '@/lib/faq';
import { readFaqEntries } from '@/lib/faq-content';
import { ARROW } from '../sections';
import { InnerShell } from './shell';
import { PageClosing } from './pages-head';
import FaqSearch, { type FaqGroup, type FaqLink } from './faq-search';

export interface FaqPostLink {
  slug: string;
  title: string;
}

const SERVICE_SLUGS = new Set(SERVICES.map((service) => service.slug));

export default async function FaqPage({ postLinks }: { postLinks: Record<string, FaqPostLink | null> }) {
  const locale = (await getLocale()) as Locale;
  const [t, ts, p, messages] = await Promise.all([getTranslations('faqPage'), getTranslations('servicesList'), getTranslations('v2InnerPages.faq'), getMessages()]);
  const entries = new Map(readFaqEntries(messages).map((entry) => [entry.id, entry]));

  const groups: FaqGroup[] = FAQ_CATEGORIES.map((cat) => ({
    id: cat.id,
    n: cat.n,
    title: t(`categories.${cat.id}.title`),
    desc: t(`categories.${cat.id}.desc`),
    items: FAQ_ITEMS.filter((item) => item.cat === cat.id && entries.has(item.id)).map((item) => {
      const entry = entries.get(item.id)!;
      const services: FaqLink[] = (item.services ?? [])
        .filter((slug) => SERVICE_SLUGS.has(slug))
        .map((slug) => ({ title: ts(`${slug}.title`), href: getPathname({ locale, href: { pathname: '/services/[slug]', params: { slug } } }) }));
      const posts: FaqLink[] = (item.posts ?? [])
        .map((key) => postLinks[key])
        .filter((post): post is FaqPostLink => Boolean(post))
        .map((post) => ({ title: post.title, href: getPathname({ locale, href: { pathname: '/blog/[slug]', params: { slug: post.slug } } }) }));
      return { id: item.id, q: entry.q, a: entry.a, detail: entry.detail, list: entry.list, services, posts };
    }),
  }));
  const featured = FAQ_ITEMS.filter((item) => item.featured && entries.has(item.id)).map((item) => ({ id: item.id, q: entries.get(item.id)!.q }));

  return (
    <InnerShell page="faq">
      <FaqSearch
        groups={groups}
        featured={featured}
        arrow={ARROW}
        labels={{
          page: t('title'),
          title: t('subtitle'),
          lead: t('lead'),
          placeholder: t('searchPlaceholder'),
          empty: t('searchEmpty'),
          results: t.raw('resultCount') as string,
          count: t('countLabel', { count: FAQ_COUNT }),
          updated: t('updatedLabel'),
          updatedDate: FAQ_UPDATED,
          jump: p('jump'),
          featured: p('featured'),
          copyLink: t('copyLink'),
          relatedServices: t('relatedServices'),
          relatedPosts: t('relatedPosts'),
          reset: p('reset'),
        }}
      />
      <PageClosing title={t('ctaTitle')} text={t('ctaDesc')} action={{ href: getPathname({ locale, href: '/contact' }), label: t('ctaButton') }} />
    </InnerShell>
  );
}
