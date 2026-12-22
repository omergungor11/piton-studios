'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { useRouter, usePathname } from '@/i18n/navigation';
import { locales, type Locale } from '@/i18n/config';
import { SLUG_PATHNAMES, resolveSlug } from '@/lib/slugs';

type ReplaceTarget = Parameters<ReturnType<typeof useRouter>['replace']>[0];

/**
 * Dil seçici (language-switcher.tsx ile aynı mantık): URL'deki slug önce kanonik kimliğe çevrilir,
 * hedef dilin slug'ına dönüşümü useRouter yapar (bkz. src/lib/slugs.ts).
 */
export default function V2LanguageSwitch({ className }: { className?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const t = useTranslations('v2.shell');

  const switchTo = (next: Locale) => {
    if (next === locale) return;
    const kind = SLUG_PATHNAMES[pathname];
    const slug = params?.slug;
    const nextParams =
      kind && typeof slug === 'string' ? { ...params, slug: resolveSlug(kind, slug, locale) ?? slug } : params;
    router.replace({ pathname, params: nextParams } as unknown as ReplaceTarget, { locale: next });
  };

  return (
    <div className={`v2-lang ${className ?? ''}`} role="group" aria-label={t('language')}>
      {locales.map((loc) => (
        <button
          key={loc}
          type="button"
          lang={loc}
          aria-label={t(`languages.${loc}`)}
          aria-pressed={loc === locale}
          onClick={() => switchTo(loc)}
        >
          {loc.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
