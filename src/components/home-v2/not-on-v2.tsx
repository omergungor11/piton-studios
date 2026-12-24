'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { locales } from '@/i18n/config';
import { getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

/**
 * Anasayfanın motorunu (runtime) kullanan iç sayfalar; yeni sayfa taşındıkça buraya eklenir.
 * STATIC tam eşleşir; UNDER o şablonun altındaki bütün yolları kapsar (detay, sayfalama, etiket).
 */
const STATIC = ['/services', '/projects', '/about', '/blog', '/pricing', '/faq', '/contact', '/process', '/sectors', '/solutions', '/locations', '/concepts', '/site-check', '/privacy', '/cookies', '/terms'] as const;
const UNDER = ['/services/[slug]', '/projects/[slug]', '/blog/[slug]', '/sectors/[slug]', '/solutions/[slug]', '/locations/[slug]'] as const;
const ENGINE_PAGES = new Set(locales.flatMap((locale) => STATIC.map((href) => getPathname({ locale, href }))));
const ENGINE_PREFIXES = locales.flatMap((locale) =>
  UNDER.map((key) => {
    const template = routing.pathnames[key];
    return `/${locale}${(typeof template === 'string' ? template : template[locale]).split('[')[0]}`;
  }),
);
// Dil kökü (anasayfa) ve geliştirmedeki /v2 örnekleri.
const V2 = new RegExp(`^/(${locales.join('|')})(/v2(/.*)?)?$`);

/**
 * Sitenin genel katmanlari (layout.tsx) icin: bu yol anasayfa motorunu mu kullaniyor? Layout NextIntlClientProvider
 * disinda oldugundan next-intl'in usePathname'i kullanilamaz, ham yola bakilir.
 */
export function useIsHomeV2() {
  const path = usePathname().replace(/\/$/, '');
  return V2.test(path) || ENGINE_PAGES.has(path) || ENGINE_PREFIXES.some((prefix) => path.startsWith(prefix));
}

/** Motorlu sayfalar kendi kaydirma dongusunu ve yukleme ekranini getirir; sitenin genel katmanlari orada render edilmez. */
export default function NotOnV2({ children }: { children: ReactNode }) {
  return useIsHomeV2() ? null : <>{children}</>;
}
