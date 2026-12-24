import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { pickMessages } from '@/lib/pick-messages';
import ConceptsPage from '@/components/home-v2/inner/concepts-page';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/lib/site';

const NAMESPACES = ['common', 'homeV2', 'v2Inner'] as const;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'v2InnerConcepts' });
  return buildPageMetadata({ locale: locale as Locale, href: '/concepts', title: t('metaTitle'), description: t('metaDescription') });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();
  return (
    <NextIntlClientProvider messages={pickMessages(messages, NAMESPACES)}>
      <ConceptsPage />
    </NextIntlClientProvider>
  );
}
