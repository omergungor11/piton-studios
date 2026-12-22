'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { locales } from '@/i18n/config';

const HOME = new RegExp(`^/(${locales.join('|')})/?$`);

/**
 * Eski anasayfaya ait genel katmanlar (Preloader, SnakeScroll) yalnız `/` (dil kökü) üzerinde render edilir;
 * iç sayfalar v2 kabuğunu kullanır ve bunları göstermez. Layout NextIntlClientProvider dışında: ham yol okunur.
 */
export default function LegacyHomeOnly({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return HOME.test(pathname) ? <>{children}</> : null;
}
