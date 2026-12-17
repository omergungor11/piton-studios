import '@/styles/v2/pages/pages.css';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/components/navigation/intent-link';
import { getPathname } from '@/i18n/navigation';
import PageShell from '@/components/page-shell';
import Surface from '@/components/v2/surface';
import SplitHeading from '@/components/v2/split-heading';
import ClosingBlock from '@/components/v2/closing-block';
import { ArrowIcon } from '@/components/v2/icons';
import PricingArt from '@/components/pricing-art';
import PageHead from '@/components/v2-pages/page-head';
import type { Locale } from '@/lib/site';

export interface PricingPostLink {
  slug: string;
  title: string;
}

interface Props {
  locale: Locale;
  /** ai-otomasyon-roi blog yazisi: slug dile gore degistigi icin sunucuda cozulup buraya verilir. */
  roiPost: PricingPostLink | null;
}

const PACKAGE_KEYS = ['template', 'corporate', 'ecommerce', 'webapp', 'mobile'] as const;
/** Aylik calisan buyume hizmetleri: anahtarlar ayni zamanda hizmet sayfasi slug'i. */
const GROWTH_KEYS = ['seo-geo', 'google-ads', 'meta-ads'] as const;

/** Paket → hizmet sahnesi. Alt metinler `serviceVisuals.<slug>.alt`'tan gelir. */
const PACKAGE_ART: Record<(typeof PACKAGE_KEYS)[number], string> = {
  template: 'web-design',
  corporate: 'custom-software',
  ecommerce: 'ecommerce',
  webapp: 'web-app',
  mobile: 'mobile-app',
};
const AI_ART_SLUG = 'automation';

/** SSS sayfasindaki kalici soru anchor'lari (faq.ts id'leri). */
const FAQ_ANCHOR_IDS = ['website-cost', 'pricing-model', 'whats-included-in-price', 'payment-schedule', 'ecommerce-cost'] as const;

interface PricingFactor {
  t: string;
  d: string;
}

export default async function PricingContent({ locale, roiPost }: Props) {
  const t = await getTranslations({ locale, namespace: 'pricingPage' });
  const tp = await getTranslations({ locale, namespace: 'v2Pages.pricing' });
  const tv = await getTranslations({ locale, namespace: 'serviceVisuals' });
  const faqPath = getPathname({ href: '/faq', locale });
  const factors = t.raw('factors.items') as PricingFactor[];
  const aiPoints = t.raw('ai.points') as string[];

  return (
    <PageShell bare>
      <PageHead title={t('subtitle')} lead={t('lead')} leadClassName="pricing-lead" label={t('title')} />

      {/* Paketler: fiyat sütunu hizalı satırlar, yan yana okunup karşılaştırılır. */}
      <Surface tone="light" enter="sheet" label={tp('packagesTitle')} className="v2-pages-priced">
        <SplitHeading size="heading" text={tp('packagesTitle')} />
        <ul className="v2-pages-rows">
          {PACKAGE_KEYS.map((key) => {
            const includes = t.raw(`packages.${key}.includes`) as string[];
            return (
              <li key={key} className="v2-pages-row">
                <div className="v2-pages-row__name">
                  <div className="v2-pages-art">
                    <PricingArt slug={PACKAGE_ART[key]} label={tv(`${PACKAGE_ART[key]}.alt`)} />
                  </div>
                  <h3 className="v2-title">{t(`packages.${key}.name`)}</h3>
                  <p className="v2-muted">{t(`packages.${key}.desc`)}</p>
                </div>
                <p className="v2-pages-row__price">
                  <span className="v2-pages-row__value">{t(`packages.${key}.price`)}</span>
                  <span className="v2-pages-row__unit">{t('bandLabel')}</span>
                </p>
                <div className="v2-pages-row__list">
                  <p className="v2-visually-hidden">{t('includesLabel')}</p>
                  <ul>
                    {includes.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="pricing-note v2-pages-note v2-muted">{t('note')}</p>
      </Surface>

      <Surface tone="dark" enter="sheet" label={t('growth.title')} className="v2-pages-priced">
        <SplitHeading size="heading" text={t('growth.title')} />
        <p className="v2-lead v2-muted v2-pages-sectionlead">{t('growth.lead')}</p>
        <ul className="v2-pages-rows">
          {GROWTH_KEYS.map((key) => {
            const includes = t.raw(`growth.items.${key}.includes`) as string[];
            const label = key === 'seo-geo' ? t('growth.monthlyLabel') : t('growth.adsLabel');
            return (
              <li key={key} className="v2-pages-row">
                <div className="v2-pages-row__name">
                  <div className="v2-pages-art">
                    <PricingArt slug={key} label={tv(`${key}.alt`)} />
                  </div>
                  <h3 className="v2-title">{t(`growth.items.${key}.name`)}</h3>
                  <p className="v2-muted">{t(`growth.items.${key}.desc`)}</p>
                  <Link href={{ pathname: '/services/[slug]', params: { slug: key } }} className="v2-link">
                    {t('growth.linkLabel')} <ArrowIcon />
                  </Link>
                </div>
                <p className="v2-pages-row__price">
                  <span className="v2-pages-row__value">{t(`growth.items.${key}.price`)}</span>
                  <span className="v2-pages-row__unit">{label}</span>
                </p>
                <div className="v2-pages-row__list">
                  <ul>
                    {includes.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="v2-pages-note v2-muted">{t('growth.note')}</p>
      </Surface>

      <Surface tone="light" enter="sheet" label={t('ai.name')} className="v2-pages-ai">
        <div className="v2-pages-ai__main">
          <p className="v2-label v2-muted">{t('ai.eyebrow')}</p>
          <h2 className="v2-heading">{t('ai.name')}</h2>
          <p className="v2-pages-row__price">
            <span className="v2-pages-row__value">{t('ai.price')}</span>
            <span className="v2-pages-row__unit">{t('ai.priceLabel')}</span>
          </p>
          <p className="v2-lead">{t('ai.desc')}</p>
          <p className="v2-muted v2-prose">{t('ai.roi')}</p>
          {roiPost ? (
            <p className="v2-muted">
              {t('ai.roiLinkLabel')}{' '}
              <Link href={{ pathname: '/blog/[slug]', params: { slug: roiPost.slug } }} className="v2-link">
                {roiPost.title} <ArrowIcon />
              </Link>
            </p>
          ) : null}
        </div>
        <div className="v2-pages-ai__side">
          <div className="v2-pages-art v2-pages-art--wide">
            <PricingArt slug={AI_ART_SLUG} label={tv(`${AI_ART_SLUG}.alt`)} />
          </div>
          <div className="v2-pages-row__list">
            <p className="v2-visually-hidden">{t('includesLabel')}</p>
            <ul>
              {aiPoints.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </Surface>

      <Surface tone="dark" enter="sheet" label={t('factors.title')} className="v2-pages-factors">
        <div className="v2-pages-split">
          <div>
            <SplitHeading size="heading" text={t('factors.title')} />
            <p className="v2-lead v2-muted v2-pages-sectionlead">{t('factors.lead')}</p>
          </div>
          <dl className="v2-pages-defs">
            {factors.map((f) => (
              <div key={f.t}>
                <dt className="v2-title">{f.t}</dt>
                <dd className="v2-muted">{f.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Surface>

      <Surface tone="light" enter="sheet" label={t('faq.title')} className="v2-pages-faqlinks">
        <div className="v2-pages-split">
          <div>
            <SplitHeading size="heading" text={t('faq.title')} />
            <p className="v2-lead v2-muted v2-pages-sectionlead">{t('faq.lead')}</p>
          </div>
          <ul className="v2-pages-linklist">
            {FAQ_ANCHOR_IDS.map((id) => (
              <li key={id}>
                <a href={`${faqPath}#faq-${id}`}>
                  <span>{t(`faq.links.${id}`)}</span>
                  <ArrowIcon size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Surface>

      <ClosingBlock tone="dark" title={t('cta.title')} text={t('cta.desc')} />
    </PageShell>
  );
}
