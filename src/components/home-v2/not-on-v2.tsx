'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { locales } from '@/i18n/config';

const LOCALE_PREFIX = new RegExp(`^/(${locales.join('|')})(?=/|$)`);

/**
 * Sitenin genel katmanlari (layout.tsx) icin: bu yol /v2 mi? Layout NextIntlClientProvider disinda oldugundan
 * next-intl'in usePathname'i kullanilamaz; ham yoldan dil oneki atilir. /v2 tum dillerde ayni yoldur (i18n/routing.ts).
 */
export function useIsHomeV2() {
  const pathname = usePathname();
  const path = pathname.replace(LOCALE_PREFIX, '').replace(/\/$/, '');
  return path === '/v2' || path.startsWith('/v2/');
}

/** /v2 (dev-only prototip) kendi kaydirma dongusunu ve yukleme ekranini getirir; sitenin genel katmanlari orada render edilmez. */
export default function NotOnV2({ children }: { children: ReactNode }) {
  return useIsHomeV2() ? null : <>{children}</>;
}
