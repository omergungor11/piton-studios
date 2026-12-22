import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import { ARROW, waProps } from '../sections';
import ServiceScene from '../service-scene';
import BudgetRuler, { type BudgetBand } from './budget-ruler';
import { InnerShell, Label, Steps, pad } from './shell';
import { PageClosing, PageHead } from './pages-head';

export interface PricingPostLink {
  slug: string;
  title: string;
}

const PACKAGES = ['template', 'corporate', 'ecommerce', 'webapp', 'mobile'] as const;
const GROWTH = ['seo-geo', 'google-ads', 'meta-ads'] as const;
/** Paket → hizmet sahnesi ve hizmet sayfası (eşleme bugünkü PACKAGE_ART ile aynı). */
const PACKAGE_SERVICE: Record<(typeof PACKAGES)[number], string> = {
  template: 'web-design',
  corporate: 'custom-software',
  ecommerce: 'ecommerce',
  webapp: 'web-app',
  mobile: 'mobile-app',
};
const FAQ_IDS = ['website-cost', 'pricing-model', 'whats-included-in-price', 'payment-schedule', 'ecommerce-cost'] as const;

const amounts = (price: string) => (price.match(/\d[\d.,]*/g) ?? []).map((n) => Number(n.replace(/\D/g, '')));

interface Row {
  key: string;
  scene: string;
  title: string;
  desc: string;
  includes: string[];
  unit: string;
  price: string;
  service: string;
  extra?: { note: string; roi: string; link?: { href: string; title: string; lead: string } };
}

export default async function PricingPage({ roiPost }: { roiPost: PricingPostLink | null }) {
  const locale = (await getLocale()) as Locale;
  const [t, p, s, wa] = await Promise.all([
    getTranslations('pricingPage'),
    getTranslations('v2InnerPages.pricing'),
    getTranslations('v2Inner.services'),
    waProps(),
  ]);
  const href = (slug: string) => getPathname({ locale, href: { pathname: '/services/[slug]', params: { slug } } });
  const lines = (key: string) => t.raw(key) as string[];

  const projectRows: Row[] = [
    ...PACKAGES.map((key) => ({
      key,
      scene: PACKAGE_SERVICE[key],
      title: t(`packages.${key}.name`),
      desc: t(`packages.${key}.desc`),
      includes: lines(`packages.${key}.includes`),
      unit: t('bandLabel'),
      price: t(`packages.${key}.price`),
      service: PACKAGE_SERVICE[key],
    })),
    {
      key: 'ai',
      scene: 'automation',
      title: t('ai.name'),
      desc: t('ai.desc'),
      includes: lines('ai.points'),
      unit: t('ai.priceLabel'),
      price: t('ai.price'),
      service: 'automation',
      extra: {
        note: t('ai.eyebrow'),
        roi: t('ai.roi'),
        link: roiPost ? { href: getPathname({ locale, href: { pathname: '/blog/[slug]', params: { slug: roiPost.slug } } }), title: roiPost.title, lead: t('ai.roiLinkLabel') } : undefined,
      },
    },
  ];
  const growthRows: Row[] = GROWTH.map((key) => ({
    key,
    scene: key,
    title: t(`growth.items.${key}.name`),
    desc: t(`growth.items.${key}.desc`),
    includes: lines(`growth.items.${key}.includes`),
    unit: key === 'seo-geo' ? t('growth.monthlyLabel') : t('growth.adsLabel'),
    price: t(`growth.items.${key}.price`),
    service: key,
  }));

  const bands: BudgetBand[] = PACKAGES.map((key) => {
    const price = t(`packages.${key}.price`);
    const [min, max] = amounts(price);
    return { key, name: t(`packages.${key}.name`), price, min, max };
  });
  const factors = t.raw('factors.items') as { t: string; d: string }[];

  const list = (rows: Row[], more: string) => (
    <div className="services">
      <aside className="services__aside" aria-hidden="true">
        <div className="services__counter services__scenes">
          <span className="services__digits">
            {rows.map((row) => (
              <span key={row.key}><ServiceScene slug={row.scene} /></span>
            ))}
          </span>
        </div>
      </aside>
      <ol className="services__list">
        {rows.map((row, i) => (
          <li key={row.key} className="service" data-reveal="row" {...wa('service', row.title)}>
            <span className="service__num" aria-hidden="true">{pad(i + 1)}</span>
            <h3 className="service__title">{row.title}</h3>
            <div className="service__body">
              <div>
                {row.extra ? <p className="inner-pages-aside">{row.extra.note}</p> : null}
                <p className="service__text">{row.desc}</p>
                {row.extra ? (
                  <p className="service__text inner-pages-roi">
                    {row.extra.roi}
                    {row.extra.link ? (
                      <>
                        {' '}{row.extra.link.lead} <a href={row.extra.link.href} className="inner-pages-inline">{row.extra.link.title}</a>
                      </>
                    ) : null}
                  </p>
                ) : null}
                <p className="service__price"><span>{row.unit}</span> {row.price}</p>
              </div>
              <ul className="service__tags" aria-label={t('includesLabel')}>
                {row.includes.map((line) => <li key={line}>{line}</li>)}
              </ul>
              <a href={href(row.service)} className="text-link service__more">{more} {ARROW}</a>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );

  return (
    <InnerShell page="pricing">
      <PageHead label={t('title')} title={t('subtitle')} lead={t('lead')} leadClassName="pricing-lead">
        <nav className="inner-pages-index" aria-label={t('title')}>
          <ul>
            {[
              ['packages', p('packagesLabel')],
              ['budget', s('ruler.label')],
              ['growth', p('growthLabel')],
              ['factors', p('factorsLabel')],
            ].map(([id, name], i) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <span className="inner-pages-index__n" aria-hidden="true">{pad(i + 1)}</span>
                  <span className="inner-pages-index__t">{name}</span>
                  <span className="inner-pages-index__go" aria-hidden="true">{ARROW}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHead>

      <section className="home-section home-services inner-pages-priced" data-scroll-buffer="0.7" id="packages" data-nav-compact="" {...wa('services')}>
        <Label n={2}>{p('packagesLabel')}</Label>
        <div className="services__head">
          <h2 className="home-section__heading">
            {p('packagesTitle1')}<br /><span>{p('packagesTitle2')}</span>
          </h2>
        </div>
        {list(projectRows, s('more'))}
        <p className="pricing-note inner-pages-note">{t('note')}</p>
      </section>

      <section className="home-section inner-ruler" id="budget" data-nav-compact="">
        <Label n={3}>{s('ruler.label')}</Label>
        <h2 className="home-section__heading">{s('ruler.title')}</h2>
        <BudgetRuler
          bands={bands}
          locale={locale}
          currency={locale === 'tr' ? 'TRY' : 'EUR'}
          copy={{ input: s('ruler.input'), fits: s('ruler.fits'), start: s('ruler.start'), none: s('ruler.none'), cta: s('ruler.cta'), message: s.raw('ruler.message') as string, note: s('ruler.note') }}
        />
      </section>

      <section className="home-section home-services inner-pages-priced" data-scroll-buffer="0.7" id="growth" data-nav-compact="" {...wa('services')}>
        <Label n={4}>{p('growthLabel')}</Label>
        <div className="services__head">
          <h2 className="home-section__heading">{t('growth.title')}</h2>
          <p className="services__intro">{t('growth.lead')}</p>
        </div>
        {list(growthRows, t('growth.linkLabel'))}
        <p className="inner-pages-note">{t('growth.note')}</p>
      </section>

      <Steps
        n={5}
        id="factors"
        label={p('factorsLabel')}
        heading={t('factors.title')}
        note={t('factors.lead')}
        items={factors.map((f) => ({ key: f.t, title: f.t, text: f.d }))}
      />

      <section className="home-section inner-pages-links" id="faq" data-nav-compact="">
        <Label n={6}>{p('faqLabel')}</Label>
        <h2 className="home-section__heading">{t('faq.title')}</h2>
        <p className="inner-pages-links__lead">{t('faq.lead')}</p>
        <ul className="inner-pages-links__list">
          {FAQ_IDS.map((id) => (
            <li key={id} data-reveal="row">
              <a href={`${getPathname({ locale, href: '/faq' })}#faq-${id}`}>
                <span>{t(`faq.links.${id}`)}</span>
                <span className="inner-pages-links__go" aria-hidden="true">{ARROW}</span>
              </a>
            </li>
          ))}
        </ul>
        <a href={getPathname({ locale, href: '/faq' })} className="text-link">{p('faqMore')} {ARROW}</a>
      </section>

      <PageClosing title={t('cta.title')} text={t('cta.desc')} action={{ href: getPathname({ locale, href: '/contact' }), label: t('cta.button') }} />
    </InnerShell>
  );
}
