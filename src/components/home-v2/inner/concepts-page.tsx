import { getLocale, getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/config';
import JsonLd from '@/components/json-ld';
import { CONCEPTS, CONCEPT_USES, conceptWork } from '@/lib/concepts';
import { absoluteUrl, breadcrumbJsonLd, organizationJsonLd, webPageJsonLd } from '@/lib/seo';
import { projectHref, waProps } from '../sections';
import ConceptWindow from './concept-window';
import { Closing, InnerShell, Label } from './shell';

/** Konseptler: siteler sayfanın içindeki pencerede canlı çalışır (concept-window.tsx), altında tekniklerin işe yaradığı yerler. */
export default async function ConceptsPage() {
  const locale = (await getLocale()) as Locale;
  const [t, works, wa] = await Promise.all([getTranslations('v2InnerConcepts'), getTranslations('works'), waProps()]);
  const url = absoluteUrl(locale, '/concepts');
  const items = CONCEPTS.map(({ slug, live }) => ({
    slug,
    live,
    title: works(`${slug}.title`),
    kind: works(`${slug}.kind`),
    url: conceptWork(slug).url,
    href: projectHref(locale, slug),
    task: t(`items.${slug}.try`),
    what: t(`items.${slug}.what`),
  }));

  return (
    <InnerShell page="concepts">
      <JsonLd
        data={[
          organizationJsonLd(),
          {
            ...webPageJsonLd({ url, name: t('metaTitle'), description: t('metaDescription'), locale, breadcrumbUrl: `${url}#breadcrumb` }),
            '@type': 'CollectionPage',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            '@id': `${url}#concepts`,
            name: t('label'),
            itemListElement: items.map((item, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: item.title,
              url: absoluteUrl(locale, { pathname: '/projects/[slug]', params: { slug: item.slug } }),
            })),
          },
          {
            ...breadcrumbJsonLd([
              { name: 'Piton', url: absoluteUrl(locale, '/') },
              { name: t('label'), url },
            ]),
            '@id': `${url}#breadcrumb`,
          },
        ]}
      />

      <section className="home-section home-about home-about--direct inner-concepts" data-bend="0" id="about" data-section-label={t('label')} {...wa('projects')}>
        <div className="about__pin about__pin--stage">
          <ConceptWindow
            items={items}
            copy={{
              label: t('label'),
              title: t('title'),
              note: t('note'),
              run: t('run'),
              tab: t('tab'),
              newTab: t('newTab'),
              close: t('close'),
              loading: t('loading'),
              project: t('project'),
              prev: t('prev'),
              next: t('next'),
              list: t('list'),
            }}
          />
        </div>
      </section>

      <section className="home-section inner-concepts-uses" id="uses" data-nav-compact="" {...wa('projects')}>
        <Label n={2}>{t('usesLabel')}</Label>
        <h2 className="home-section__heading">{t('usesTitle')}</h2>
        <ul>
          {CONCEPT_USES.map((use) => (
            <li key={use.key} data-reveal="row">
              <h3>{t(`uses.${use.key}.title`)}</h3>
              <p>{t(`uses.${use.key}.text`)}</p>
              <p className="inner-concepts-uses__links">
                {use.slugs.map((slug) => <a key={slug} href={projectHref(locale, slug)}>{works(`${slug}.title`)}</a>)}
              </p>
            </li>
          ))}
        </ul>
      </section>
      <Closing text={t('end')} />
    </InnerShell>
  );
}
