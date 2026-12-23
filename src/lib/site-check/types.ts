/** Ücretsiz site kontrolünün sunucu ile sayfa arasındaki ortak tipleri. */

export type CheckErrorCode = 'invalid' | 'notFound' | 'blocked' | 'unreachable' | 'certificate' | 'timeout' | 'notHtml' | 'rateLimit' | 'failed';

/** Kendi kontrolümüzün bulguları. `null`: sayfadan anlaşılamadı (içeriği tarayıcıda oluşan siteler, yanıt vermeyen dosya). */
export interface SiteFacts {
  url: string;
  host: string;
  https: boolean;
  titleLength: number;
  descriptionLength: number;
  shareImage: boolean;
  whatsapp: boolean | null;
  phone: boolean | null;
  sitemap: boolean | null;
}
export type SiteCheckResponse = { ok: true; facts: SiteFacts } | { ok: false; error: CheckErrorCode };

export interface GoogleScores {
  performance: number | null;
  accessibility: number | null;
  bestPractices: number | null;
  seo: number | null;
  /** Ana içeriğin görünme süresi (LCP), saniye. */
  seconds: number | null;
}
export type GoogleStrategy = 'mobile' | 'desktop';
export type GoogleResponse =
  | { ok: true; strategy: 'mobile'; scores: GoogleScores; /** Telefon genişliğinde; yalnız masaüstü görüntüsü gelmezse kullanılır. */ image: string | null }
  | { ok: true; strategy: 'desktop'; image: string }
  | { ok: false; error: 'invalid' | 'rateLimit' | 'quota' | 'notConfigured' | 'failed' };

export const TITLE_RANGE = [10, 60] as const;
export const DESCRIPTION_RANGE = [50, 160] as const;
export const LCP_TARGET = 2.5;

/** Sayfada gösterilen kontroller, sırasıyla. Metinleri `messages/v2/innerSiteCheck` → `checks.<anahtar>`. */
export const CHECK_KEYS = ['https', 'title', 'description', 'share', 'whatsapp', 'phone', 'sitemap', 'speed'] as const;
export type CheckKey = (typeof CHECK_KEYS)[number];
