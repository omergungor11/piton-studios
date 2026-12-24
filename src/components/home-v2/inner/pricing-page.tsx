import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import { PACKAGES, formatMoney, parseBand, type PackageKey } from '@/lib/pricing';
import { ARROW, waLink, waProps } from '../sections';
import BudgetRuler from './budget-ruler';
import PriceFinder, { type FinderCopy } from './price-finder';
import PriceTable from './price-table';
import { InnerShell, Label } from './shell';
import { PageClosing, PageHead } from './pages-head';
import './pricing.css';

export interface PricingPostLink {
  slug: string;
  title: string;
}

const GROWTH = ['seo-geo', 'google-ads', 'meta-ads'] as const;
/** Paket → hizmet sayfası. */
const PACKAGE_SERVICE: Record<PackageKey, string> = {
  template: 'web-design',
  corporate: 'custom-software',
  ecommerce: 'ecommerce',
  webapp: 'web-app',
  mobile: 'mobile-app',
};
const FAQ_IDS = ['website-cost', 'pricing-model', 'whats-included-in-price', 'payment-schedule', 'ecommerce-cost'] as const;
const ROWS = ['delivery', 'design', 'system', 'languages', 'seo', 'after'] as const;

interface Item {
  key: string;
  title: string;
  desc: string;
  price: string;
  unit: string;
  includes: string[];
  service: string;
}

export default async function PricingPage({ roiPost }: { roiPost: PricingPostLink | null }) {
  const locale = (await getLocale()) as Locale;
  const currency = locale === 'tr' ? 'TRY' : 'EUR';
  const [t, p, s, wa] = await Promise.all([
    getTranslations('pricingPage'),
    getTranslations('v2InnerPages.pricing'),
    getTranslations('v2Inner.services'),
    waProps(),
  ]);
  const lines = (key: string) => t.raw(key) as string[];

  const packages = PACKAGES.map((key) => {
    const price = t(`packages.${key}.price`);
    return { key, name: t(`packages.${key}.name`), price, ...parseBand(price), cells: p.raw(`table.cells.${key}`) as string[] };
  });
  const packageItems: Item[] = packages.map(({ key, name, price }) => ({
    key,
    title: name,
    desc: t(`packages.${key}.desc`),
    price,
    unit: t('bandLabel'),
    includes: lines(`packages.${key}.includes`),
    service: PACKAGE_SERVICE[key],
  }));
  const extraItems: Item[] = [
    ...GROWTH.map((key) => ({
      key,
      title: t(`growth.items.${key}.name`),
      desc: t(`growth.items.${key}.desc`),
      price: t(`growth.items.${key}.price`),
      unit: key === 'seo-geo' ? t('growth.monthlyLabel') : t('growth.adsLabel'),
      includes: lines(`growth.items.${key}.includes`),
      service: key,
    })),
    { key: 'ai', title: t('ai.name'), desc: t('ai.desc'), price: t('ai.price'), unit: t('ai.priceLabel'), includes: lines('ai.points'), service: 'automation' },
  ];

  /** Satır kapalıyken ad ve fiyat, açılınca kapsam listesi; metin kapalıyken de DOM'da durur. */
  const list = (items: Item[]) => (
    <div className="price-list">
      {items.map((item) => (
        <details key={item.key} className="price-item" {...wa('service', item.title)}>
          <summary>
            <h3 className="price-item__title">{item.title}</h3>
            <span className="price-item__price">{item.price} <span>{item.unit}</span></span>
          </summary>
          <div className="price-item__body">
            <div>
              <p>{item.desc}</p>
              {item.key === 'ai' ? (
                <p>
                  {t('ai.roi')}
                  {roiPost ? <> {t('ai.roiLinkLabel')} <a href={getPathname({ locale, href: { pathname: '/blog/[slug]', params: { slug: roiPost.slug } } })} className="inner-pages-inline">{roiPost.title}</a></> : null}
                </p>
              ) : null}
              <a href={getPathname({ locale, href: { pathname: '/services/[slug]', params: { slug: item.service } } })} className="btn-white btn-glass btn-glass--quiet">{s('more')}</a>
            </div>
            <ul aria-label={t('includesLabel')}>
              {item.includes.map((line) => <li key={line}>{line}</li>)}
            </ul>
          </div>
        </details>
      ))}
    </div>
  );

  return (
    <InnerShell page="pricing">
      <PageHead label={t('title')} title={p('headTitle')} lead={p('headLead')} leadClassName="pricing-lead" dark>
        <PriceFinder
          packages={packages.map(({ key, name, min, max, cells }) => ({ key, name, min, max, delivery: cells[0], after: cells[5] }))}
          copy={p.raw('finder') as FinderCopy}
          currency={currency}
        />
      </PageHead>

      <section className="home-section inner-price-table" id="packages" data-nav-compact="" {...wa('services')}>
        <Label n={2}>{p('packagesLabel')}</Label>
        <h2 className="home-section__heading">{p('table.title')}</h2>
        <PriceTable
          columns={packages.map(({ key, name, min, max, cells }) => ({
            key,
            name,
            from: formatMoney(min, currency),
            upTo: max ? p('table.upTo', { price: formatMoney(max, currency) }) : p('finder.open'),
            cells,
            href: waLink(p('table.message', { package: name })),
          }))}
          rows={ROWS.map((row) => p(`table.rows.${row}`))}
          caption={p('table.caption')}
          feature={p('table.feature')}
          cta={p('table.cta')}
          picker={p('finder.type')}
        />
        <p className="pricing-note inner-pages-note">{t('note')}</p>
        <h3 className="price-list__heading">{p('table.includes')}</h3>
        {list(packageItems)}
      </section>

      <section className="home-section inner-ruler" id="budget" data-nav-compact="">
        <Label n={3}>{s('ruler.label')}</Label>
        <h2 className="home-section__heading">{s('ruler.title')}</h2>
        <BudgetRuler
          bands={packages.map(({ key, name, price, min, max }) => ({ key, name, price, min, max }))}
          currency={currency}
          copy={{ input: s('ruler.input'), fits: s('ruler.fits'), over: s('ruler.over'), start: s('ruler.start'), none: s('ruler.none'), cta: s('ruler.cta'), message: s.raw('ruler.message') as string, note: s('ruler.note') }}
        />
      </section>

      <section className="home-section inner-price-extras" id="growth" data-nav-compact="" {...wa('services')}>
        <Label n={4}>{p('extrasLabel')}</Label>
        <h2 className="home-section__heading">{p('extrasTitle')}</h2>
        <p className="inner-pages-links__lead">{p('extrasLead')}</p>
        {list(extraItems)}
        <p className="inner-pages-note">{t('growth.note')}</p>
      </section>

      <section className="home-section inner-pages-links" id="faq" data-nav-compact="">
        <Label n={5}>{p('faqLabel')}</Label>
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
