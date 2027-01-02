import type { ReactNode } from 'react';
import { getLocale, getMessages, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import JsonLd from '@/components/json-ld';
import { landingRelations, landingText, type LandingEntry, type LandingText } from '@/lib/landing';
import { LOCATIONS, getLocationBySlug } from '@/lib/locations';
import { SOLUTIONS, getSolutionBySlug, getSolutionsBySector } from '@/lib/solutions';
import { getSectorBySlug, messageString, sectorFallbackTitle, sectorText } from '@/lib/sectors';
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd, organizationJsonLd, webPageJsonLd } from '@/lib/seo';
import { fillFaqTokens } from '@/lib/faq-content';
import { ARROW, projectHref, waLink, waProps } from '../sections';
import ProjectCarousel, { type CarouselProject } from '../project-carousel';
import { InnerShell, Label, carouselItems } from './shell';
import './landing.css';

export type LandingKind = 'sector' | 'solution' | 'location';

type Link = { href: string; label: string };
type Fact = { label: string; value: string; href?: string };

const PAGE_NS = { sector: 'sectorsPage', solution: 'solutionsPage', location: 'locationsPage' } as const;

/**
 * Sektör, çözüm ve şehir detayı: üçü aynı veriyi (landing.ts sözleşmesi) paylaşır, farkı yalnız ilk ekrandaki künye,
 * sayfa sonundaki bağlantı grupları ve JSON-LD türü belirler. Metinler ana messages'tan okunur, yeniden yazılmaz.
 */
export default async function LandingPage({ kind, slug }: { kind: LandingKind; slug: string }) {
  const locale = (await getLocale()) as Locale;
  const [messages, page, t, inner, home, common, wa] = await Promise.all([
    getMessages(),
    getTranslations(PAGE_NS[kind]),
    getTranslations('v2InnerLanding'),
    getTranslations('v2Inner'),
    getTranslations('homeV2'),
    getTranslations('common'),
    waProps(),
  ]);

  const href = (pathname: '/sectors/[slug]' | '/solutions/[slug]' | '/locations/[slug]' | '/services/[slug]', id: string) =>
    getPathname({ locale, href: { pathname, params: { slug: id } } });
  const hubHref = getPathname({ locale, href: kind === 'sector' ? '/sectors' : kind === 'solution' ? '/solutions' : '/locations' });
  const sectorTitle = (id: string) => sectorText(messages, id, 'title') ?? sectorFallbackTitle(id);
  const serviceTitle = (id: string) => messageString(messages, ['servicesList', id, 'title']) ?? id;
  const solutionLink = (id: string): Link => ({ href: href('/solutions/[slug]', id), label: landingText(messages, 'solutionItems', id).title });

  let text: LandingText;
  let entry: LandingEntry;
  let eyebrow = page('eyebrow');
  let facts: Fact[] = [];
  let groups: { title: string; links: Link[] }[] = [];
  let solutions: Link[] = [];
  const detailTitle = messageString(messages, [PAGE_NS[kind], 'detailTitle']) ?? '';

  if (kind === 'sector') {
    const sector = getSectorBySlug(slug)!;
    const read = (key: string) => sectorText(messages, slug, key);
    const numbered = (key: string, count: number) => Array.from({ length: count }, (_, i) => read(`${key}.${i + 1}`)).filter((v): v is string => Boolean(v));
    const title = read('title') ?? sectorFallbackTitle(slug);
    const intro = read('intro');
    text = {
      title,
      metaTitle: read('metaTitle') ?? title,
      metaDescription: read('metaDescription') ?? intro ?? '',
      intro,
      bullets: numbered('bullets', 5),
      painTitle: read('painTitle'),
      painPoints: numbered('painPoints', 3),
      detail: numbered('detail', 3),
      ctaText: read('ctaText'),
    };
    entry = { ...sector, blogKeys: sector.blogSlugs ?? [] };
    solutions = getSolutionsBySector(slug).map((s) => solutionLink(s.slug));
    facts = [
      { label: t('facts.services'), value: String(sector.serviceSlugs.length) },
      { label: t('facts.projects'), value: String(sector.workSlugs.length) },
      ...(solutions.length > 0 ? [{ label: t('facts.solutions'), value: String(solutions.length) }] : []),
    ].filter((f) => f.value !== '0');
    groups = [
      {
        title: common('relatedLocations'),
        links: (sector.locationSlugs ?? []).map((id) => ({ href: href('/locations/[slug]', id), label: landingText(messages, 'locationItems', id).title })),
      },
    ];
  } else if (kind === 'solution') {
    const solution = getSolutionBySlug(slug)!;
    text = landingText(messages, 'solutionItems', slug);
    entry = { ...solution, serviceSlugs: [solution.serviceSlug] };
    eyebrow = page('eyebrowDetail');
    facts = [
      { label: t('facts.service'), value: serviceTitle(solution.serviceSlug), href: href('/services/[slug]', solution.serviceSlug) },
      { label: t('facts.sector'), value: sectorTitle(solution.sectorSlug), href: href('/sectors/[slug]', solution.sectorSlug) },
    ];
    groups = [
      {
        title: page('sector'),
        links: SOLUTIONS.filter((x) => x.slug !== slug && x.sectorSlug === solution.sectorSlug).map((x) => solutionLink(x.slug)),
      },
      {
        title: page('allSolutions'),
        links: SOLUTIONS.filter((x) => x.slug !== slug && x.sectorSlug !== solution.sectorSlug).map((x) => solutionLink(x.slug)),
      },
    ];
  } else {
    const location = getLocationBySlug(slug)!;
    text = landingText(messages, 'locationItems', slug);
    entry = location;
    eyebrow = page(location.region === 'cyprus' ? 'cyprus' : 'turkey');
    // Proje sayısı yalnız ownWorks bölgede yazılır: diğer şehir sayfalarındaki işlerin bir kısmı sektör referansıdır.
    facts = [
      { label: t('facts.region'), value: eyebrow },
      { label: t('facts.services'), value: String(location.serviceSlugs.length) },
      ...(location.ownWorks ? [{ label: t('facts.projects'), value: String(location.workSlugs.length) }] : []),
    ];
    groups = [
      {
        title: common('relatedSectors'),
        links: (location.sectorSlugs ?? []).map((id) => ({ href: href('/sectors/[slug]', id), label: sectorTitle(id) })),
      },
      {
        title: page('otherLocations'),
        links: LOCATIONS.filter((l) => l.slug !== slug)
          .sort((a, b) => Number(b.region === location.region) - Number(a.region === location.region))
          .map((l) => ({ href: href('/locations/[slug]', l.slug), label: landingText(messages, 'locationItems', l.slug).title })),
      },
    ];
  }

  const relations = landingRelations(messages, locale, entry);
  const { works, services, faqLinks, posts } = relations;
  // Görünen başlık çeviri anahtarıdır; yoksa düzyazı bölümü çıkmaz (eski görünümle aynı kural).
  if (!detailTitle) text.detail = [];

  // ---- JSON-LD: eski LandingView ile aynı düğümler
  const pageUrl = absoluteUrl(locale, ({ pathname: kind === 'sector' ? '/sectors/[slug]' : kind === 'solution' ? '/solutions/[slug]' : '/locations/[slug]', params: { slug } }) as never);
  const workTitle = (id: string, fallback: string) => messageString(messages, ['works', id, 'title']) ?? fallback;
  const workKind = (id: string, fallback: string) => messageString(messages, ['works', id, 'kind']) ?? fallback;
  const faqPath = getPathname({ locale, href: '/faq' });
  // Sayfada açılır olarak görünen sorular FAQPage olarak da yazılır: yapay zekâ yanıtları soru-cevabı bu sayfadan alıntılayabilsin.
  // Cevabı eksik soru JSON-LD'ye girmez (faq-content.ts kuralı).
  const faqAnswers = faqLinks
    .map((f) => ({ q: f.q, a: fillFaqTokens(messageString(messages, ['faqItems', f.id, 'a']) ?? '') }))
    .filter((f) => f.q && f.a);

  // ---- Projeler: ilgili işler önde; ekran görüntüsü olanlar carousel'e girer, ardından diğer projeler
  const own: CarouselProject[] = works
    .filter((w) => w.previews?.desktop)
    .map((w) => ({
      slug: w.slug,
      title: workTitle(w.slug, w.title),
      meta: `${workKind(w.slug, w.kind)} · ${w.year}`,
      image: w.previews!.desktop!,
      href: projectHref(locale, w.slug),
    }));
  const carousel = [...own, ...(await carouselItems(locale)).filter((item) => !own.some((o) => o.slug === item.slug))];

  const waMessage = home('wa.default.message');
  let n = 0;
  const no = () => ++n;
  const first = text.intro;

  const doing = text.bullets.map((bullet) => {
    const at = bullet.indexOf(' — ');
    const body = at > 0 ? bullet.slice(at + 3) : bullet;
    return { title: at > 0 ? bullet.slice(0, at) : '', body: body.charAt(0).toLocaleUpperCase(locale) + body.slice(1) };
  });

  const rows = (items: { href: string; title: string; kind?: string }[]): ReactNode => (
    <ul className="index__list inner-landing-rows">
      {items.map((item) => (
        <li key={item.href}>
          <a href={item.href} className="index__row">
            <span className="index__title">{item.title}</span>
            <span className="index__kind">{item.kind ?? ''}</span>
            {ARROW}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <InnerShell page={kind}>
      <JsonLd
        data={[
          organizationJsonLd(),
          {
            ...webPageJsonLd({
              url: pageUrl,
              name: text.metaTitle,
              description: text.metaDescription,
              locale,
              breadcrumbUrl: `${pageUrl}#breadcrumb`,
              speakableSelectors: ['h1', '.sec-intro'],
            }),
            ...(kind === 'sector' ? { '@type': 'CollectionPage' } : {}),
          },
          works.length > 0
            ? {
                '@context': 'https://schema.org',
                '@type': 'ItemList',
                '@id': `${pageUrl}#projects`,
                name: page('relatedProjects'),
                itemListElement: works.map((w, i) => ({
                  '@type': 'ListItem',
                  position: i + 1,
                  name: workTitle(w.slug, w.title),
                  url: absoluteUrl(locale, { pathname: '/projects/[slug]', params: { slug: w.slug } }),
                })),
              }
            : null,
          faqJsonLd(faqAnswers, { id: `${pageUrl}#faq`, inLanguage: locale as Locale }),
          {
            ...breadcrumbJsonLd([
              { name: 'Piton', url: absoluteUrl(locale, '/') },
              { name: page('title'), url: absoluteUrl(locale, kind === 'sector' ? '/sectors' : kind === 'solution' ? '/solutions' : '/locations') },
              { name: text.title, url: pageUrl },
            ]),
            '@id': `${pageUrl}#breadcrumb`,
          },
        ]}
      />

      <section className="home-section inner-landing-open" id="about" data-section-label={text.title} {...wa('default')}>
        <div className="inner-landing-open__copy">
          <Label n={no()}>{eyebrow}</Label>
          <h1 className="home-section__heading inner-landing-open__title">{text.title}</h1>
          {first ? <p className="inner-landing-open__lead sec-intro" data-reveal="fade">{first}</p> : null}
          <div className="inner-landing-open__actions" data-reveal="fade">
            <a href={waLink(waMessage)} className="btn-white btn-glass" target="_blank" rel="noopener">{inner('write')}</a>
            <a href={hubHref} className="text-link inner-landing-open__all" data-reveal="none">
              {kind === 'sector' ? t('allSectors') : kind === 'solution' ? t('allSolutions') : t('allLocations')}
            </a>
          </div>
        </div>
        <dl className="inner-landing-open__facts" data-reveal="fade">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.href ? <a href={fact.href}>{fact.value}</a> : fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {text.painPoints.length > 0 || text.detail.length > 0 ? (
        <section className="home-section surface-white inner-landing-glance" data-surface-shader="silk" data-nav-compact="" id="glance" {...wa('default')}>
          <Label n={no()}>{detailTitle || eyebrow}</Label>
          {text.painPoints.length > 0 ? (
            <div className="home-section__split inner-landing-glance__block">
              <h2 className="home-section__heading inner-landing-glance__heading">{text.painTitle ?? eyebrow}</h2>
              <ul className="inner-landing-glance__list">
                {text.painPoints.map((point) => <li key={point} data-reveal="fade"><span>{point}</span></li>)}
              </ul>
            </div>
          ) : null}
          {text.detail.length > 0 ? (
            <div className="home-section__split inner-landing-glance__block">
              <h2 className="home-section__heading inner-landing-glance__heading">{detailTitle}</h2>
              <div className="inner-landing-glance__prose">
                {text.detail.map((paragraph, i) => <p key={paragraph} className={i === 0 ? 'is-lead' : undefined}>{paragraph}</p>)}
              </div>
            </div>
          ) : null}
        </section>
      ) : null}

      {doing.length > 0 ? (
        <section className="home-section inner-landing-do" id="do" data-nav-compact="" {...wa('default')}>
          <Label n={no()}>{page('whatWeDo')}</Label>
          <h2 className="home-section__heading">{page('whatWeDo')}</h2>
          <ul className="inner-landing-do__list">
            {doing.map((item) => (
              <li key={item.body} data-reveal="row">
                {item.title ? <h3>{item.title}</h3> : <span aria-hidden="true"></span>}
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {services.length > 0 || solutions.length > 0 ? (
        <section className="home-section inner-landing-services" id="services" data-nav-compact="" {...wa('default')}>
          <Label n={no()}>{page('relatedServices')}</Label>
          {services.length > 0 ? (
            <>
              <h2 className="home-section__heading">{page('relatedServices')}</h2>
              {rows(services.map((s) => ({
                href: href('/services/[slug]', s.slug),
                title: serviceTitle(s.slug),
                kind: messageString(messages, ['servicesList', s.slug, 'desc']) ?? '',
              })))}
            </>
          ) : null}
          {solutions.length > 0 ? (
            <>
              <h3 className="inner-landing-sub">{common('relatedSolutions')}</h3>
              {rows(solutions.map((s) => ({ href: s.href, title: s.label })))}
            </>
          ) : null}
        </section>
      ) : null}

      <section className="home-section project-more inner-landing-works" id="works" data-nav-compact="" {...wa('projects')}>
        <Label n={no()}>{works.length > 0 ? page('relatedProjects') : t('moreWorks')}</Label>
        {works.length === 0 ? (
          <div className="home-section__split inner-landing-works__empty">
            <h2 className="home-section__heading" data-reveal="fade">{t('moreWorks')}</h2>
            <p className="inner-landing-note" data-reveal="fade">{kind === 'location' ? t('refsCity') : t('refsNone')}</p>
          </div>
        ) : (
          rows(works.map((w) => ({ href: projectHref(locale, w.slug), title: workTitle(w.slug, w.title), kind: workKind(w.slug, w.kind) })))
        )}
        <ProjectCarousel items={carousel} allHref={getPathname({ locale, href: '/projects' })} allLabel={page('viewAll')} />
      </section>

      {faqLinks.length > 0 || posts.length > 0 ? (
        <section className="home-section surface-white inner-landing-faq" data-surface-shader="silk" data-nav-compact="" id="faq" {...wa('default')}>
          <Label n={no()}>{t('faqLabel')}</Label>
          <div className="home-section__split">
            <h2 className="home-section__heading">{page('relatedFaq')}</h2>
            <div>
              {faqLinks.map((f) => (
                <details key={f.id} className="inner-landing-faq__item" id={`faq-${f.id}`}>
                  <summary>
                    <span>{f.q}</span>
                    <span className="inner-landing-faq__mark" aria-hidden="true"></span>
                  </summary>
                  <p>{fillFaqTokens(messageString(messages, ['faqItems', f.id, 'a']) ?? '')}</p>
                  <a className="text-link inner-landing-faq__more" href={`${faqPath}#faq-${f.id}`}>{t('readInFaq')} {ARROW}</a>
                </details>
              ))}
              {posts.length > 0 ? (
                <div className="inner-landing-faq__posts">
                  <h3>{page('relatedPosts')}</h3>
                  <ul>
                    {posts.map((post) => (
                      <li key={post.slug}>
                        <a href={getPathname({ locale, href: { pathname: '/blog/[slug]', params: { slug: post.slug } } })}>
                          <span>{post.title}</span>
                          {ARROW}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {groups.some((g) => g.links.length > 0) ? (
        <section className="home-section inner-landing-cross" id="related" data-nav-compact="" {...wa('default')}>
          <Label n={no()}>{t('related')}</Label>
          {groups.filter((g) => g.links.length > 0).map((group) => (
            <div key={group.title} className="inner-landing-cross__group">
              <h2 className="inner-landing-sub">{group.title}</h2>
              <ul className={`inner-landing-cross__links${kind === 'location' ? ' is-large' : ''}`}>
                {group.links.map((l) => (
                  <li key={l.href}><a href={l.href}><span>{l.label}</span>{ARROW}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ) : null}

      <section className="home-section inner-closing inner-landing-closing" id="next" {...wa('default')}>
        <h2 className="home-section__heading" data-reveal="fade">{text.ctaText ?? page('ctaTitle')}</h2>
        <p className="inner-landing-closing__sub" data-reveal="fade">{page('ctaSub')}</p>
        <div className="inner-landing-open__actions">
          <a href={waLink(waMessage)} className="btn-white btn-glass" target="_blank" rel="noopener">{inner('write')}</a>
          <a href={hubHref} className="text-link" data-reveal="none">
            {kind === 'sector' ? t('allSectors') : kind === 'solution' ? t('allSolutions') : t('allLocations')}
          </a>
        </div>
      </section>
    </InnerShell>
  );
}
