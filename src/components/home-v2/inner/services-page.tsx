import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import { SERVICES } from '@/lib/data';
import { waProps } from '../sections';
import { Closing, InnerShell, Label, Opening, pad } from './shell';
import ServicesSchema, { type SchemaNode } from './services-schema';
import ServicesMotion from './services-motion';
import ServicesTech from './services-hero';
import './services-list.css';

/** Hizmet → pricingPage içindeki bant; bandı olmayan hizmette fiyat satırı çıkmaz. */
const PRICE_KEY: Record<string, string> = {
  'web-design': 'packages.corporate',
  ecommerce: 'packages.ecommerce',
  'web-app': 'packages.webapp',
  'mobile-app': 'packages.mobile',
  automation: 'ai',
  'ai-integration': 'ai',
};

const ARROW = (
  <svg className="text-link__arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

export default async function ServicesPage() {
  const locale = (await getLocale()) as Locale;
  const [t, list, pricing, visuals, wa] = await Promise.all([
    getTranslations('v2Inner.services'),
    getTranslations('servicesList'),
    getTranslations('pricingPage'),
    getTranslations('serviceVisuals'),
    waProps(),
  ]);
  const count = SERVICES.length;

  const nodes: SchemaNode[] = SERVICES.map(({ slug, tools }, i) => ({
    slug,
    n: pad(i + 1),
    title: list(`${slug}.title`),
    desc: list(`${slug}.desc`),
    items: list.raw(`${slug}.items`) as string[],
    tools,
    price: PRICE_KEY[slug] ? pricing(`${PRICE_KEY[slug]}.price`) : undefined,
    href: getPathname({ locale, href: { pathname: '/services/[slug]', params: { slug } } }),
    alt: visuals(`${slug}.alt`),
  }));

  return (
    <InnerShell page="services">
      <Opening location="" title="" statement="" label={t('open')} direct dark>
        <ServicesTech />
        <div className="inner-services-open">
          <p className="inner-services-open__lede" data-arrive="">
            {t('lede1', { count })} <span>{t('lede2')}</span>
          </p>
          <p className="inner-services-open__hint" data-arrive="">
            <i aria-hidden="true"></i>
            <span data-mode="wide">{t('hintWide')}</span>
            <span data-mode="tall">{t('hintTall')}</span>
            <a href="#dizin">{t('skip')}</a>
          </p>
        </div>
      </Opening>

      <ServicesSchema
        label={<Label n={2}>{t('map')}</Label>}
        nodes={nodes}
        wa={wa('services')}
        copy={{
          title: t('mapTitle'),
          hint: t('mapHint'),
          scope: t('drawer.scope'),
          stack: t('drawer.stack'),
          price: t('price'),
          detail: t('drawer.detail'),
          close: t('drawer.close'),
        }}
      />

      <section className="home-section inner-services-index" id="dizin" data-nav-compact="" {...wa('services')}>
        <Label n={3}>{t('index')}</Label>
        <h2 className="home-section__heading">{t('indexTitle')}</h2>
        <p className="inner-services-lede" data-reveal="fade">{t('indexText', { count })}</p>
        <ol className="inner-services-dir">
          {nodes.map((node) => (
            <li key={node.slug}>
              <a href={node.href} className="inner-services-row">
                <span className="inner-services-row__no" aria-hidden="true">{node.n}</span>
                <span className="inner-services-row__title">{node.title}</span>
                <span className="inner-services-row__desc">{node.desc}</span>
                <span className={`inner-services-row__price${node.price ? '' : ' is-quote'}`}>
                  {node.price ? <span className="visually-hidden">{t('price')}: </span> : null}
                  {node.price ?? t('quote')}
                </span>
                <span className="inner-services-row__arrow">{ARROW}</span>
              </a>
            </li>
          ))}
        </ol>
      </section>
      <Closing text={t('end')} />
      <ServicesMotion />
    </InnerShell>
  );
}
