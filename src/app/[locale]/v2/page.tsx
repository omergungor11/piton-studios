import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';

const loadHomeV2 = process.env.NODE_ENV === 'development'
  ? () => import('@/components/home-v2/home-v2')
  : null;

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'homeV2.meta' });

  return {
    title: t('title'),
    description: t('description'),
    robots: { index: false, follow: false },
  };
}

/**
 * Ana sayfa V2: site-v2 tasarım yonunun (piton-v2/solv taslagi) yerel prototipi. Yalnizca gelistirmede acilir
 * (prod'da 404, noindex); nav, sitemap ve llms.txt'te yok. Plan: piton-plans/site-v2/plan.md, adim 1.
 */
export default async function Page({ params }: Props) {
  const { locale } = await params;

  if (!loadHomeV2 || !routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  setRequestLocale(locale);
  const { default: HomeV2 } = await loadHomeV2();

  return (
    <NextIntlClientProvider>
      <HomeV2 />
    </NextIntlClientProvider>
  );
}
