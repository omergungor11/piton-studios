import { getLocale, getMessages, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import JsonLd from '@/components/json-ld';
import { landingText } from '@/lib/landing';
import { SERVICES, WORKS } from '@/lib/data';
import { LOCATIONS } from '@/lib/locations';
import { SECTORS, messageString, sectorFallbackTitle, sectorText } from '@/lib/sectors';
import { SOLUTIONS, getSolutionsBySector } from '@/lib/solutions';
import { absoluteUrl, breadcrumbJsonLd, organizationJsonLd, webPageJsonLd } from '@/lib/seo';
import { ARROW, waLink, waProps } from '../sections';
import { InnerShell, Label } from './shell';
import type { LandingKind } from './landing-page';
import SectorMap from './sector-map';
import './landing.css';

type Row = { key: string; href: string; title: string; summary: string; meta?: string };
type Group = { key: string; title?: string; rows: Row[] };

/** İlk cümle: dizin satırında tam giriş metni yerine kısa özet; tam metin detay sayfasında. */
const firstSentence = (text?: string) => (text ?? '').split(/(?<=[.!?])\s/)[0];

/** Çözüm ve şehir listesi proje dizinindeki gibi taranabilir satırlar; sektörler bağlantı şeması (sector-map.tsx). */
export default async function LandingHubPage({ kind }: { kind: LandingKind }) {
  const locale = (await getLocale()) as Locale;
  const ns = kind === 'sector' ? 'sectorsPage' : kind === 'solution' ? 'solutionsPage' : 'locationsPage';
  const [messages, page, t, inner, home, wa] = await Promise.all([
    getMessages(),
    getTranslations(ns),
    getTranslations('v2InnerLanding'),
    getTranslations('v2Inner'),
    getTranslations('homeV2'),
    waProps(),
  ]);
  const path = (pathname: '/sectors/[slug]' | '/solutions/[slug]' | '/locations/[slug]', slug: string) =>
    getPathname({ locale, href: { pathname, params: { slug } } });
  const sectorTitle = (slug: string) => sectorText(messages, slug, 'title') ?? sectorFallbackTitle(slug);

  let groups: Group[];
  if (kind === 'sector') {
    groups = [];
  } else if (kind === 'solution') {
    // Sektör sırası sectors.ts ile aynı; çözümü olmayan sektör atlanır.
    groups = SECTORS.map((sector) => ({
      key: sector.slug,
      title: sectorTitle(sector.slug),
      rows: SOLUTIONS.filter((x) => x.sectorSlug === sector.slug).map((x) => {
        const text = landingText(messages, 'solutionItems', x.slug);
        return { key: x.slug, href: path('/solutions/[slug]', x.slug), title: text.title, summary: firstSentence(text.intro) };
      }),
    })).filter((g) => g.rows.length > 0);
  } else {
    // Proje sayısı yazılmaz: şehir sayfasındaki işlerin bir kısmı sektör referansıdır.
    groups = (['cyprus', 'turkey'] as const).map((region) => ({
      key: region,
      title: page(region),
      rows: LOCATIONS.filter((l) => l.region === region).map((l) => {
        const text = landingText(messages, 'locationItems', l.slug);
        return { key: l.slug, href: path('/locations/[slug]', l.slug), title: text.title, summary: firstSentence(text.intro) };
      }),
    }));
  }

  const total = groups.reduce((sum, g) => sum + g.rows.length, 0);
  const url = absoluteUrl(locale, kind === 'sector' ? '/sectors' : kind === 'solution' ? '/solutions' : '/locations');
  let n = 0;

  const shortName = (slug: string) => sectorText(messages, slug, 'short') ?? sectorTitle(slug);
  const serviceName = (slug: string) => messageString(messages, ['servicesList', slug, 'title']) ?? slug;
  const sectorMap = kind === 'sector' ? (
    <SectorMap
      sectors={SECTORS.map((s) => {
        const solutions = getSolutionsBySector(s.slug).map((x) => landingText(messages, 'solutionItems', x.slug).title);
        return {
          slug: s.slug,
          name: shortName(s.slug),
          pain: sectorText(messages, s.slug, 'painPoints.1') ?? '',
          href: path('/sectors/[slug]', s.slug),
          services: s.serviceSlugs,
          shots: s.workSlugs
            .filter((id) => WORKS.some((w) => w.slug === id && w.previews?.desktop))
            .slice(0, 3)
            .map((id) => ({ slug: id, title: messageString(messages, ['works', id, 'title']) ?? id })),
          lines: (solutions.length > 0 ? solutions : s.serviceSlugs.map(serviceName)).slice(0, 3),
        };
      })}
      services={SERVICES.filter((x) => SECTORS.some((s) => s.serviceSlugs.includes(x.slug))).map((x) => ({
        slug: x.slug,
        name: serviceName(x.slug),
        href: getPathname({ locale, href: { pathname: '/services/[slug]', params: { slug: x.slug } } }),
        note: t('sectorMap.serviceIn', { count: SECTORS.filter((s) => s.serviceSlugs.includes(x.slug)).length }),
      }))}
      copy={{
        label: page('eyebrow'),
        title: t('sectorMap.mapTitle'),
        sectorPage: t('sectorMap.sectorPage'),
        servicePage: t('sectorMap.servicePage'),
        sectorsList: t('sectorMap.sectorsList'),
        servicesList: t('sectorMap.servicesList'),
      }}
    />
  ) : null;

  return (
    <InnerShell page={`${kind}s`}>
      <JsonLd
        data={[
          organizationJsonLd(),
          {
            ...webPageJsonLd({ url, name: page('metaTitle'), description: page('metaDescription'), locale, breadcrumbUrl: `${url}#breadcrumb` }),
            '@type': 'CollectionPage',
          },
          {
            ...breadcrumbJsonLd([
              { name: 'Piton', url: absoluteUrl(locale, '/') },
              { name: page('title'), url },
            ]),
            '@id': `${url}#breadcrumb`,
          },
        ]}
      />

      {sectorMap ? (
        <section className="home-section home-about home-about--direct surface-white inner-sectors" data-surface-layer="silk" data-bend="0" id="about" data-section-label={page('eyebrow')} {...wa('default')}>
          <div className="about__pin about__pin--stage">
            {sectorMap}
            <p className="inner-sectors__note">{page('subtitle')}</p>
          </div>
        </section>
      ) : (
        <section className="home-section inner-landing-hub" id="about" data-section-label={page('title')} {...wa('default')}>
          <Label n={++n}>{page('eyebrow')}</Label>
          <div className="inner-landing-hub__head">
            <h1 className="home-section__heading inner-landing-hub__title">{page('title')}</h1>
            <div className="inner-landing-hub__side">
              <p data-reveal="fade">{page('subtitle')}</p>
              <span className="inner-landing-hub__count">{t(`hubCount.${kind}`, { count: total })}</span>
            </div>
          </div>
          {groups.map((group) => (
            <div key={group.key} className="inner-landing-hub__group">
              {group.title ? (
                <div className="inner-landing-hub__grouphead">
                  <h2 className="inner-landing-sub">{group.title}</h2>
                  <span>{t(`hubCount.${kind}`, { count: group.rows.length })}</span>
                </div>
              ) : null}
              <ul className="index__list inner-landing-hub__list">
                {group.rows.map((row) => (
                  <li key={row.key}>
                    <a href={row.href} className="index__row">
                      <span className="index__title">{row.title}</span>
                      <span className="index__kind">{row.summary}</span>
                      <span className="index__year">{row.meta ?? ''}</span>
                      {ARROW}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      <section className="home-section inner-closing inner-landing-closing" id="next" {...wa('default')}>
        <h2 className="home-section__heading" data-reveal="fade">{page('ctaTitle')}</h2>
        <p className="inner-landing-closing__sub" data-reveal="fade">{page('ctaSub')}</p>
        <div className="inner-landing-open__actions">
          <a href={waLink(home('wa.default.message'))} className="btn-white btn-glass" target="_blank" rel="noopener">{inner('write')}</a>
        </div>
      </section>
    </InnerShell>
  );
}
