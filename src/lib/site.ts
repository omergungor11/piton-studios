import { locales, defaultLocale, type Locale } from '@/i18n/config';

/**
 * Kanonik site adresi. Vercel preview deploy'larinda VERCEL_URL uzerinden turetilir,
 * production'da NEXT_PUBLIC_SITE_URL ile sabitlenir.
 */
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');
  }
  if (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return 'http://localhost:3000';
}

export const SITE_URL = resolveSiteUrl();

export const SITE = {
  url: SITE_URL,
  name: 'Piton',
  /** Eski marka adi (2026-10'a kadar). Domain ayni kaldigi icin JSON-LD'de alternateName olarak kalir. */
  formerName: 'Piton Studios',
  email: 'hi@pitonstudios.com',
  /** Anasayfadaki "Muhatabiniz" bolumunde ve Hakkimizda'da yazan kurucu; JSON-LD ve llms.txt buradan okur. */
  founder: 'Ömer Faruk Güngör',
  logo: `${SITE_URL}/piton-logo-512.png`,
  social: [
    'https://instagram.com/pitonstudios',
    'https://www.linkedin.com/company/piton-studios',
    'https://github.com/omergungor11',
    'https://www.facebook.com/profile.php?id=100089359021738',
    'https://www.upwork.com/freelancers/~014180d98345b05f82',
    'https://www.behance.net/pitonstudios',
    'https://www.fiverr.com/users/pitonstudios/portfolio',
    // Clutch profili 2026-12 yayinda (oturumsuz acilir). TechBehemoths profili Cloudflare
    // dogrulamasi arkasinda, herkese acik oldugu dogrulanamadi; dogrulaninca eklenir.
    'https://clutch.co/profile/piton',
    // Dribbble (omer-faruk-arlec) bilerek yok: hesap "Limited account", cikis yapmis
    // ziyaretciye ve crawler'a 404 donuyor — sameAs'e 404 veren profil yazilmaz.
  ],
} as const;

/** OG locale kodlari — Open Graph `og:locale` icin. */
export const OG_LOCALE: Record<Locale, string> = {
  tr: 'tr_TR',
  en: 'en_US',
  ru: 'ru_RU',
};

export { locales, defaultLocale };
export type { Locale };
