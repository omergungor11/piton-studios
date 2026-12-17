'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { locales } from '@/i18n/config';
import { getPathname } from '@/i18n/navigation';

/** Anasayfanın motorunu (runtime) kullanan iç sayfalar; yeni sayfa taşındıkça buraya eklenir. */
const ENGINE_PAGES = new Set(
  locales.flatMap((locale) => (['/services', '/projects', '/about'] as const).map((href) => getPathname({ locale, href }))),
);
const V2 = new RegExp(`^/(${locales.join('|')})/v2(/|$)`);

/**
 * Sitenin genel katmanlari (layout.tsx) icin: bu yol anasayfa motorunu mu kullaniyor? Layout NextIntlClientProvider
 * disinda oldugundan next-intl'in usePathname'i kullanilamaz, ham yola bakilir.
 */
export function useIsHomeV2() {
  const path = usePathname().replace(/\/$/, '');
  return V2.test(path) || ENGINE_PAGES.has(path);
}

/** Motorlu sayfalar kendi kaydirma dongusunu ve yukleme ekranini getirir; sitenin genel katmanlari orada render edilmez. */
export default function NotOnV2({ children }: { children: ReactNode }) {
  return useIsHomeV2() ? null : <>{children}</>;
}
