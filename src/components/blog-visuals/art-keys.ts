/**
 * Hero sahnesi olan yazilarin `translationKey` listesi — sunucudan okunabilsin diye ayri dosya.
 * `BLOG_ART` bir istemci modulu ('use client' + next/dynamic), bu yuzden blog listesi gibi
 * sunucu bilesenleri ondan "bu yazinin sahnesi var mi" sorusunu soramaz.
 *
 * index.tsx'teki `BLOG_ART` bu listeye gore tiplenir: buraya anahtar eklenip sahne eklenmezse
 * (veya tersi) derleme hata verir, iki liste birbirinden kayamaz.
 */
export const BLOG_ART_KEYS = [
  'accessible-web-design-forms',
  'agency-vs-freelancer',
  'ai-automation-roi',
  'ai-impact-on-web-design-and-coding',
  'android-developer-verification-2027',
  'b2b-landing-page-lead-generation',
  'bot-traffic-2026',
  'e-archive-invoice-2027',
  'ecommerce-cro',
  'erp-vs-excel',
  'fast-website',
  'google-ads-ai-max-migration',
  'google-ads-vs-seo',
  'kvkk-processor-breaches-2026',
  'meta-ads-2026-changes',
  'multilingual-site',
  'nextjs-vs-wordpress',
  'project-process',
  'pwa-vs-native-app',
  'search-behavior-2026',
  'seo-to-geo',
  'shopify-vs-custom-ecommerce',
  'site-builder-vs-professional-website',
  'turkiye-accessibility-circular',
  'turkiye-e-export-support-2027',
  'turkiye-ecommerce-fines-2027',
  'turkiye-ecommerce-review-discount-rules',
  'website-cost',
  'website-maintenance',
  'website-redesign-seo-migration',
  'whatsapp-business-api',
  'whatsapp-service-message-pricing',
] as const;

export type BlogArtKey = (typeof BLOG_ART_KEYS)[number];

export function hasBlogArt(key: string): key is BlogArtKey {
  return (BLOG_ART_KEYS as readonly string[]).includes(key);
}
