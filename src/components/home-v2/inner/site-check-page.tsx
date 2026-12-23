import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import JsonLd from '@/components/json-ld';
import { LEGAL_READY } from '@/lib/legal';
import { absoluteUrl, breadcrumbJsonLd, organizationJsonLd, webPageJsonLd } from '@/lib/seo';
import { CHECK_KEYS } from '@/lib/site-check/types';
import { waProps } from '../sections';
import { Closing, InnerShell, Label } from './shell';
import SiteCheck from './site-check';

/** Ücretsiz site kontrolü: ziyaretçinin adresi önce bizim sunucumuzda, sonra Google PageSpeed'de ölçülür (site-check.tsx). */
export default async function SiteCheckPage() {
  const locale = (await getLocale()) as Locale;
  const [t, wa] = await Promise.all([getTranslations('v2InnerSiteCheck'), waProps()]);
  const url = absoluteUrl(locale, '/site-check');

  return (
    <InnerShell page="site-check">
      <JsonLd
        data={[
          organizationJsonLd(),
          webPageJsonLd({ url, name: t('metaTitle'), description: t('metaDescription'), locale, breadcrumbUrl: `${url}#breadcrumb` }),
          {
            ...breadcrumbJsonLd([
              { name: 'Piton', url: absoluteUrl(locale, '/') },
              { name: t('label'), url },
            ]),
            '@id': `${url}#breadcrumb`,
          },
        ]}
      />
      <section className="home-section home-about home-about--direct inner-check" data-bend="0" id="about" data-section-label={t('label')} {...wa('default')}>
        <div className="about__pin about__pin--stage">
          <Label n={1}>{t('label')}</Label>
          <SiteCheck privacyHref={LEGAL_READY ? getPathname({ locale, href: '/privacy' }) : undefined} />
        </div>
      </section>

      <section className="home-section inner-check-why" id="why" data-nav-compact="" {...wa('default')}>
        <Label n={2}>{t('whyLabel')}</Label>
        <h2 className="home-section__heading">{t('whyTitle')}</h2>
        <ul>
          {CHECK_KEYS.map((key) => (
            <li key={key} data-reveal="row">
              <h3>{t(`checks.${key}.name`)}</h3>
              <p>{t(`checks.${key}.why`)}</p>
            </li>
          ))}
        </ul>
      </section>
      <Closing text={t('end')} />
    </InnerShell>
  );
}
