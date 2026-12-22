import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages, getTranslations } from 'next-intl/server';
import { pickMessages } from '@/lib/pick-messages';
import { getPathname } from '@/i18n/navigation';
import { WORKS } from '@/lib/data';
import { SLUGS, type SlugKind } from '@/lib/slugs';
import { getAllPosts } from '@/lib/blog';
import type { Locale } from '@/lib/site';
import PageShell from '@/components/page-shell';
import DarkSearch, { type NfCandidate, type NfLink } from '@/components/v2-not-found/dark-search';

/**
 * Dile özel 404 (site-v2 "Karanlıkta ara"). `[locale]/[...rest]` eşleşmeyen her yolu buraya düşürür; kök
 * `app/not-found.tsx` yalnız dil önekini bile çözemeyen istekler için kalır. HTTP durumu Next tarafından 404 verilir.
 * Link ve kabuk istemci bileşeni: intl context'i (common + v2 + v2About) bu yüzden burada sarılır.
 */

/** Kürenin içinde 404 rakamlarının arkasından akan gerçek projeler (hepsinin masaüstü görüntüsü var). */
const WALL = [
  'velair-experience', 'nexos-investment', 'grail', 'coffi', 'futurist', 'ambalaj-cini', 'evolve', 'karga',
  'apekon', 'alp-sigorta', 'sammys-hotel', '31-for-31', 'radyo-juke', 'fur-crm', 'arslan-estates',
];

type Href = Parameters<typeof getPathname>[0]['href'];

const SLUG_ROUTE: Record<SlugKind, string> = {
  services: '/services/[slug]',
  sectors: '/sectors/[slug]',
  solutions: '/solutions/[slug]',
  locations: '/locations/[slug]',
};
const SLUG_LABEL_NS: Record<SlugKind, string> = {
  services: 'servicesList',
  sectors: 'sectorItems',
  solutions: 'solutionItems',
  locations: 'locationItems',
};

export default async function LocaleNotFound() {
  const locale = (await getLocale()) as Locale;
  const messages = await getMessages();
  const [tc, tv, tw, tAll] = await Promise.all([
    getTranslations('common'),
    getTranslations('v2About.notFound'),
    getTranslations('works'),
    getTranslations(),
  ]);

  const path = (href: Href) => getPathname({ href, locale });

  const links: NfLink[] = [
    { href: '/', label: tc('home') },
    { href: '/projects', label: tc('projects') },
    { href: '/services', label: tc('services') },
    { href: '/pricing', label: tc('pricing') },
    { href: '/blog', label: tc('blog') },
    { href: '/contact', label: tc('contact') },
  ];

  // Öneri adayları: yerel yol + görünen ad. Düzenleme mesafesi istemcide, yazılan adrese göre hesaplanır.
  const candidates: NfCandidate[] = [
    ...links.map((l) => ({ path: path(l.href), label: l.label })),
    { path: path('/about'), label: tc('about') },
    { path: path('/faq'), label: tc('faq') },
    { path: path('/sectors'), label: tc('sectors') },
    { path: path('/solutions'), label: tc('menu.solutions') },
    { path: path('/process'), label: tv('process') },
    { path: path('/locations'), label: tv('locations') },
    ...WORKS.map((w) => ({
      path: path({ pathname: '/projects/[slug]', params: { slug: w.slug } }),
      label: tw.has(`${w.slug}.title`) ? tw(`${w.slug}.title`) : w.title,
    })),
    ...(Object.keys(SLUGS) as SlugKind[]).flatMap((kind) =>
      Object.keys(SLUGS[kind]).map((id) => {
        const key = `${SLUG_LABEL_NS[kind]}.${id}.title`;
        return {
          path: path({ pathname: SLUG_ROUTE[kind], params: { slug: id } } as Href),
          label: tAll.has(key) ? tAll(key) : id,
        };
      })
    ),
    ...getAllPosts(locale).map((p) => ({
      path: path({ pathname: '/blog/[slug]', params: { slug: p.slug } }),
      label: p.title,
    })),
  ];

  const wall = WALL.map((slug) => WORKS.find((w) => w.slug === slug)?.previews?.desktop).filter((s): s is string => Boolean(s));

  return (
    <NextIntlClientProvider messages={pickMessages(messages, ['common', 'notFound', 'v2About'])}>
      <PageShell bare immersive>
        <DarkSearch links={links} candidates={candidates} wall={wall} />
      </PageShell>
    </NextIntlClientProvider>
  );
}
