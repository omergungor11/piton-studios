import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import { SERVICES } from '@/lib/data';
import { ARROW, waProps } from '../sections';
import ServiceScene from '../service-scene';
import BudgetRuler, { type BudgetBand } from './budget-ruler';
import { Closing, InnerShell, Label, Opening, Steps, pad } from './shell';

/** Hizmet → pricingPage içindeki bant; bandı olmayan hizmette fiyat satırı çıkmaz. */
const PRICE_KEY: Record<string, string> = {
  'web-design': 'packages.corporate',
  ecommerce: 'packages.ecommerce',
  'web-app': 'packages.webapp',
  'mobile-app': 'packages.mobile',
  automation: 'ai',
  'ai-integration': 'ai',
};
const PACKAGES = ['template', 'corporate', 'ecommerce', 'webapp', 'mobile'] as const;
const DIMS = ['automation', 'ai', 'performance', 'visibility', 'conversion', 'maintenance'] as const;

/** "35.000–120.000 ₺", "€3,350+" → sayılar. Tek kaynak fiyat metnidir, rakamlar ikinci kez yazılmaz. */
const amounts = (price: string) => (price.match(/\d[\d.,]*/g) ?? []).map((n) => Number(n.replace(/\D/g, '')));

export default async function ServicesPage() {
  const locale = (await getLocale()) as Locale;
  const [t, list, page, hero, pricing, impact, wa] = await Promise.all([
    getTranslations('v2Inner.services'),
    getTranslations('servicesList'),
    getTranslations('servicesPage'),
    getTranslations('v2Services.hero'),
    getTranslations('pricingPage'),
    getTranslations('impact'),
    waProps(),
  ]);
  const count = SERVICES.length;
  const bands: BudgetBand[] = PACKAGES.map((key) => {
    const price = pricing(`packages.${key}.price`);
    const [min, max] = amounts(price);
    return { key, name: pricing(`packages.${key}.name`), price, min, max };
  });

  return (
    <InnerShell page="services">
      <Opening location={t('location', { count })} title={hero('title')} statement={t('statement')} label={t('open')} line1={t('line1', { count })} line2={t('line2')} copy={[page('subtitle')]} />

      <section className="home-section home-services" data-scroll-buffer="0.7" id="services" data-nav-compact="" {...wa('services')}>
        <Label n={2}>{t('open')}</Label>
        <div className="services__head">
          <h2 className="home-section__heading">
            {t('listTitle1')}<br /><span>{t('listTitle2')}</span>
          </h2>
        </div>
        <div className="services">
          <aside className="services__aside" aria-hidden="true">
            <div className="services__counter services__scenes">
              <span className="services__digits">
                {SERVICES.map(({ slug }) => (
                  <span key={slug}><ServiceScene slug={slug} /></span>
                ))}
              </span>
            </div>
          </aside>
          <ol className="services__list">
            {SERVICES.map(({ slug }, i) => (
              <li key={slug} className="service" data-reveal="row" {...wa('service', list(`${slug}.title`))}>
                <span className="service__num" aria-hidden="true">{pad(i + 1)}</span>
                <h3 className="service__title">{list(`${slug}.title`)}</h3>
                <div className="service__body">
                  <p className="service__text">{list(`${slug}.desc`)}</p>
                  <ul className="service__tags">
                    {(list.raw(`${slug}.items`) as string[]).map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  {PRICE_KEY[slug] ? (
                    <p className="service__price"><span>{t('price')}</span> {pricing(`${PRICE_KEY[slug]}.price`)}</p>
                  ) : null}
                  <a href={getPathname({ locale, href: { pathname: '/services/[slug]', params: { slug } } })} className="text-link service__more">
                    {t('more')} {ARROW}
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-section inner-ruler" id="budget" data-nav-compact="">
        <Label n={3}>{t('ruler.label')}</Label>
        <h2 className="home-section__heading">{t('ruler.title')}</h2>
        <BudgetRuler
          bands={bands}
          locale={locale}
          currency={locale === 'tr' ? 'TRY' : 'EUR'}
          copy={{ input: t('ruler.input'), fits: t('ruler.fits'), start: t('ruler.start'), none: t('ruler.none'), cta: t('ruler.cta'), message: t.raw('ruler.message') as string, note: t('ruler.note') }}
        />
      </section>

      <Steps
        n={4}
        id="impact"
        label={t('impact')}
        heading={t('impactTitle')}
        items={DIMS.map((key) => ({ key, title: impact(`dims.${key}.label`), text: impact(`dims.${key}.detail`).split(/(?<=\.)\s/)[0], chips: [impact(`dims.${key}.head`)] }))}
      />
      <Closing text={t('end')} />
    </InnerShell>
  );
}
