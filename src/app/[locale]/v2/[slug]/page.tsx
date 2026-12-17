import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { PROJECT_SAMPLES } from '@/components/home-v2/project-sample';

const loadProject = process.env.NODE_ENV === 'development' ? () => import('@/components/home-v2/project-v2') : null;

export const metadata: Metadata = { title: 'Proje sayfası örneği', robots: { index: false, follow: false } };

/** Proje sayfasının anasayfa motoruyla örneği. Yalnızca geliştirmede açılır (prod'da 404, noindex). */
export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!loadProject || !Object.hasOwn(PROJECT_SAMPLES, slug)) notFound();
  setRequestLocale(locale);
  const { default: ProjectV2 } = await loadProject();
  return (
    <NextIntlClientProvider>
      <ProjectV2 slug={slug} />
    </NextIntlClientProvider>
  );
}
