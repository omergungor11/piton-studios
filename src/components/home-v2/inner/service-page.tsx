import type { CSSProperties } from 'react';
import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import { type Service, SERVICES } from '@/lib/data';
import { SERVICE_FLOWS } from '@/components/service-visuals/flows';
import ServiceStage from '@/components/v2-services/service-stage';
import ServicePartners from '@/components/v2-services/partners';
import { worksForService } from '@/components/v2-services/works-for-service';
import { ARROW, projectHref, waLink, waProps } from '../sections';
import ProjectCarousel, { type CarouselProject } from '../project-carousel';
import { InnerShell, Label, Steps, carouselItems, pad } from './shell';
import RelatedServiceArt from './related-service-art';
import './service.css';

/** Hizmet → pricingPage içindeki bant (hizmetler sayfasıyla aynı eşleme); bandı olmayan hizmette fiyat satırı çıkmaz. */
const PRICE_KEY: Record<string, string> = {
  'web-design': 'packages.corporate',
  ecommerce: 'packages.ecommerce',
  'web-app': 'packages.webapp',
  'mobile-app': 'packages.mobile',
  automation: 'ai',
  'ai-integration': 'ai',
};
const PARTNERS: Record<string, string[]> = { 'google-ads': ['google', 'meta'], 'seo-geo': ['google'] };
/** `servicesList.<slug>.answer` cümlesinin altında link verilen işler: sorunun doğrudan cevabı ve kanıtı yan yana. */
const ANSWER_WORKS: Record<string, string[]> = { 'web-app': ['nexos-investment', 'fur-crm'] };
const EMAIL = 'hi@pitonstudios.com';

type ServiceVisual = { alt: string; flow: { title: string; caption: string; nodes: Record<string, string> } };
export type RelatedSolution = { slug: string; title: string };

export default async function ServicePage({ service, relatedSolutions }: { service: Service; relatedSolutions: RelatedSolution[] }) {
  const locale = (await getLocale()) as Locale;
  const [t, list, detail, v2, visuals, pricing, inner, list2, works, common, pages, wa] = await Promise.all([
    getTranslations('v2InnerService'),
    getTranslations('servicesList'),
    getTranslations('serviceDetail'),
    getTranslations('v2Services.detail'),
    getTranslations('serviceVisuals'),
    getTranslations('pricingPage'),
    getTranslations('v2Inner'),
    getTranslations('v2Inner.services'),
    getTranslations('works'),
    getTranslations('common'),
    getTranslations('v2InnerPages.pricing'),
    waProps(),
  ]);

  const slug = service.slug;
  const title = list(`${slug}.title`);
  const features = list.raw(`${slug}.features`) as { title: string; desc: string }[];
  const process = list.raw(`${slug}.process`) as { step: string; title: string; desc: string }[];
  const faq = list.raw(`${slug}.faq`) as { q: string; a: string }[];
  const stats = list.raw(`${slug}.stats`) as { value: string; label: string }[];
  const whyUs = detail.raw('whyUsItems') as string[];
  const visual = visuals.has(slug) ? (visuals.raw(slug) as ServiceVisual) : null;
  const flow = visual ? SERVICE_FLOWS[slug] : undefined;
  const price = PRICE_KEY[slug] ? pricing(`${PRICE_KEY[slug]}.price`) : null;
  const serviceHref = (id: string) => getPathname({ locale, href: { pathname: '/services/[slug]', params: { slug: id } } });
  const related = service.relatedServices.filter((id) => SERVICES.some((s) => s.slug === id));
  const next = SERVICES[(SERVICES.findIndex((s) => s.slug === slug) + 1) % SERVICES.length];
  const message = detail('ctaWpText', { title });

  // Bu hizmetle yapılmış, ekran görüntüsü olan işler önde; carousel dolsun diye ardından diğer projeler.
  const matched = worksForService(slug, 8).filter((w) => w.previews?.desktop);
  const own: CarouselProject[] = matched.map((w) => ({
    slug: w.slug,
    title: works(`${w.slug}.title`),
    meta: `${works(`${w.slug}.kind`)} · ${w.year}`,
    image: w.previews!.desktop!,
    href: projectHref(locale, w.slug),
  }));
  const carousel = [...own, ...(await carouselItems(locale)).filter((item) => !own.some((o) => o.slug === item.slug))];

  // Bölüm numaraları yalnız var olan bölümleri sayar.
  let n = 0;
  const no = () => ++n;

  return (
    <InnerShell page="service">
      <section className="home-section inner-service-open" id="about" data-section-label={common('services')} {...wa('service', title)}>
        <div className="inner-service-open__copy">
          <Label n={no()}>{common('services')}</Label>
          <h1 className="home-section__heading inner-service-open__title">{title}</h1>
          <p className="inner-service-open__lead" data-reveal="fade">{list(`${slug}.desc`)}</p>
          {price ? (
            <p className="service__price inner-service-open__price" data-reveal="fade"><span>{list2('price')}</span> {price}</p>
          ) : null}
          <div className="inner-service-open__actions" data-reveal="fade">
            <a href={waLink(message)} className="btn-white btn-glass" target="_blank" rel="noopener">{inner('write')}</a>
            {PRICE_KEY[slug]?.startsWith('packages.') ? (
              <a href={`${getPathname({ locale, href: '/pricing' })}?is=${PRICE_KEY[slug].slice('packages.'.length)}`} className="btn-white btn-glass btn-glass--quiet">{pages('estimate')}</a>
            ) : null}
            <a href={getPathname({ locale, href: '/services' })} className="text-link inner-service-open__all" data-reveal="none">{t('all')}</a>
          </div>
        </div>
        {visual ? (
          <div className="inner-service-open__scene">
            <ServiceStage slug={slug} label={visual.alt} />
          </div>
        ) : null}
      </section>

      <section className="home-section surface-white inner-service-glance" data-surface-shader="silk" data-nav-compact="" id="glance" {...wa('service', title)}>
        <Label n={no()}>{v2('glance')}</Label>
        <p className="inner-service-glance__text" data-reveal="fade">{list(`${slug}.longDesc`)}</p>
        {list.has(`${slug}.answer`) ? (
          <p className="inner-service-glance__answer" data-reveal="fade">
            {list(`${slug}.answer`)}
            {(ANSWER_WORKS[slug] ?? []).map((id) => (
              <a key={id} href={projectHref(locale, id)} className="text-link">{works(`${id}.title`)} {ARROW}</a>
            ))}
          </p>
        ) : null}
        {stats.length > 0 ? (
          <dl className="inner-service-glance__stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {whyUs.length > 0 ? (
          <div className="inner-service-glance__why">
            <h2>{v2('whyUs')}</h2>
            <ul>
              {whyUs.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ) : null}
      </section>

      {features.length > 0 ? (
        <section className="home-section home-services inner-service-scope" data-scroll-buffer="0.7" id="scope" data-nav-compact="" {...wa('service', title)}>
          <Label n={no()}>{v2('scope')}</Label>
          <div className="services__head">
            <h2 className="home-section__heading">{detail('whatsIncluded')}</h2>
          </div>
          <div className="services">
            <aside className="services__aside" aria-hidden="true">
              <div className="services__counter">
                <span className="services__digits">{features.map((_, i) => <span key={i}>{pad(i + 1)}</span>)}</span>
                <span className="services__total">/{pad(features.length)}</span>
              </div>
            </aside>
            <ol className="services__list">
              {features.map((feature, i) => (
                <li key={feature.title} className="service" data-reveal="row">
                  <span className="service__num" aria-hidden="true">{pad(i + 1)}</span>
                  <h3 className="service__title">{feature.title}</h3>
                  <div className="service__body"><p className="service__text">{feature.desc}</p></div>
                </li>
              ))}
            </ol>
          </div>
          {service.tools.length > 0 ? (
            <p className="tech-stack" data-reveal="fade">
              <span>{v2('tools')}</span>{` ${service.tools.join(' · ')}`}
            </p>
          ) : null}
        </section>
      ) : null}

      {visual && flow ? (
        <section className="home-section inner-service-flow" id="flow" data-nav-compact="" {...wa('service', title)}>
          <Label n={no()}>{detail('flowLabel')}</Label>
          <h2 className="home-section__heading">{visual.flow.title}</h2>
          <p className="inner-service-flow__caption" data-reveal="fade">{visual.flow.caption}</p>
          <ol className="inner-service-flow__track" style={{ '--stages': flow.stages.length } as CSSProperties}>
            {flow.stages.map((stage, i) => (
              <li key={i} className="inner-service-flow__stage" data-reveal="row">
                <span className="inner-service-flow__index" aria-hidden="true">{pad(i + 1)}</span>
                <ul>
                  {stage.map((id) => (
                    <li key={id} className={id === flow.core ? 'is-core' : undefined}>{visual.flow.nodes[id] ?? id}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {process.length > 0 ? (
        <Steps
          n={no()}
          id="process"
          label={detail('theProcess')}
          heading={detail('howWeWork')}
          items={process.map((step) => ({ key: step.step, title: step.title, text: step.desc }))}
        />
      ) : null}

      <section className="home-section project-more" id="works" data-nav-compact="" {...wa('projects')}>
        <Label n={no()}>{own.length > 0 ? v2('works') : t('otherWorks')}</Label>
        <ProjectCarousel items={carousel} allHref={getPathname({ locale, href: '/projects' })} allLabel={inner('all')} />
      </section>

      {faq.length > 0 || PARTNERS[slug] ? (
        <section className="home-section surface-white inner-service-faq" data-surface-shader="silk" data-nav-compact="" id="faq" {...wa('service', title)}>
          <Label n={no()}>{t('faq')}</Label>
          <div className="home-section__split">
            <h2 className="home-section__heading">{detail('commonQuestions')}</h2>
            <div>
              {faq.map((item, i) => (
                <details key={item.q} className="inner-service-faq__item" id={`faq-${i + 1}`}>
                  <summary>
                    <span>{item.q}</span>
                    <span className="inner-service-faq__mark" aria-hidden="true"></span>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
              {PARTNERS[slug] ? (
                <div className="inner-service-faq__partners">
                  <ServicePartners filter={PARTNERS[slug]} />
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      <section className="home-section inner-service-related" id="related" data-nav-compact="" {...wa('service', title)}>
        <Label n={no()}>{t('related')}</Label>
        <h2 className="home-section__heading inner-service-related__heading">{related.length > 0 ? detail('youMightNeed') : common('relatedSolutions')}</h2>
        {related.length > 0 ? (
          <ol className="inner-service-related__list">
            {related.map((id, i) => (
              <li key={id} data-reveal="row">
                <a href={serviceHref(id)} className="inner-service-related__row">
                  <span className="inner-service-related__num" aria-hidden="true">{pad(i + 1)}</span>
                  <RelatedServiceArt slug={id} />
                  <span className="inner-service-related__title">{list(`${id}.title`)}</span>
                  <span className="inner-service-related__text">{list(`${id}.desc`)}</span>
                  {ARROW}
                </a>
              </li>
            ))}
          </ol>
        ) : null}
        {relatedSolutions.length > 0 ? (
          <>
            {related.length > 0 ? <p className="inner-service-related__group" data-reveal="fade">{common('relatedSolutions')}</p> : null}
            <ol className="inner-service-related__list">
              {relatedSolutions.map((s, i) => (
                <li key={s.slug} data-reveal="row">
                  <a href={getPathname({ locale, href: { pathname: '/solutions/[slug]', params: { slug: s.slug } } })} className="inner-service-related__row is-solution">
                    <span className="inner-service-related__num" aria-hidden="true">{pad(i + 1)}</span>
                    <span className="inner-service-related__title">{s.title}</span>
                    {ARROW}
                  </a>
                </li>
              ))}
            </ol>
          </>
        ) : null}
        <a href={serviceHref(next.slug)} className="inner-service-next">
          <span>{v2('next')}</span>
          <strong>{list(`${next.slug}.title`)}</strong>
          {ARROW}
        </a>
      </section>

      <section className="home-section inner-closing inner-service-closing" id="next" {...wa('service', title)}>
        <h2 className="home-section__heading" data-reveal="fade">{detail('ctaTitle')}</h2>
        <p className="inner-service-closing__sub" data-reveal="fade">{detail('ctaSub')}</p>
        <div className="inner-service-open__actions">
          <a href={waLink(message)} className="btn-white btn-glass" target="_blank" rel="noopener">{inner('write')}</a>
          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent(detail('ctaEmailSubject', { title }))}&body=${encodeURIComponent(detail('ctaEmailBody', { title }))}`}
            className="text-link"
            data-reveal="none"
          >
            {detail('ctaEmailBtn')}
          </a>
        </div>
      </section>
    </InnerShell>
  );
}
