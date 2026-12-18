import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';
import { InnerShell, Steps } from './shell';
import { PageClosing, PageHead } from './pages-head';

const STEPS = ['1', '2', '3', '4', '5', '6'] as const;

export default async function ProcessPage() {
  const locale = (await getLocale()) as Locale;
  const [t, p, nav] = await Promise.all([getTranslations('processScene'), getTranslations('v2InnerPages.process'), getTranslations('homeV2.header')]);
  return (
    <InnerShell page="process">
      <PageHead label={t('eyebrow')} title={t.raw('title').replace(/<\/?accent>/g, '')} lead={t('sub')} />
      <Steps
        n={2}
        id="steps"
        label={p('stepsLabel')}
        heading={p('stepsTitle')}
        items={STEPS.map((k) => ({ key: k, title: t(`steps.${k}.title`), text: t(`steps.${k}.desc`) }))}
      />
      <PageClosing title={t('cta')} text={t('footNote')} action={{ href: getPathname({ locale, href: '/contact' }), label: nav('contact') }} />
    </InnerShell>
  );
}
