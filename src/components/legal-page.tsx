import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { pickMessages } from '@/lib/pick-messages';
import JsonLd from '@/components/json-ld';
import LegalView from '@/components/home-v2/inner/legal-page-view';
import { LEGAL, LEGAL_HREF, LEGAL_READY, type LegalPage } from '@/lib/legal';
import { getLegalDocument } from '@/lib/legal-content';
import {
  buildPageMetadata,
  absoluteUrl,
  breadcrumbJsonLd,
  organizationJsonLd,
  webPageJsonLd,
} from '@/lib/seo';
import type { Locale } from '@/lib/site';

const NAMESPACES = ['common', 'homeV2', 'v2Inner'] as const;

export async function buildLegalMetadata(locale: string, page: LegalPage): Promise<Metadata> {
  if (!LEGAL_READY) return { title: 'Not Found', robots: { index: false, follow: false } };

  const doc = getLegalDocument(locale as Locale, page);
  return buildPageMetadata({
    locale: locale as Locale,
    href: LEGAL_HREF[page],
    title: doc.title,
    description: doc.description,
  });
}

export default async function LegalPageView({ locale, page }: { locale: string; page: LegalPage }) {
  setRequestLocale(locale);
  // Veri sorumlusu bilgisi eksikse metin yayina cikmaz.
  if (!LEGAL_READY) notFound();

  const doc = getLegalDocument(locale as Locale, page);
  const messages = await getMessages();
  const url = absoluteUrl(locale as Locale, LEGAL_HREF[page]);

  return (
    <NextIntlClientProvider messages={pickMessages(messages, NAMESPACES)}>
      <JsonLd
        data={[
          organizationJsonLd(),
          webPageJsonLd({
            url,
            name: doc.title,
            description: doc.description,
            locale: locale as Locale,
            dateModified: LEGAL.updated,
          }),
          breadcrumbJsonLd([
            { name: 'Piton', url: absoluteUrl(locale as Locale, '/') },
            { name: doc.title, url },
          ]),
        ]}
      />
      <LegalView page={page} doc={doc} />
    </NextIntlClientProvider>
  );
}
