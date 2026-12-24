import type { GoogleResponse, GoogleStrategy } from './types';

const ENDPOINT = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';
/** Sade site 6-9 sn, 3B ya da animasyonlu site 1 dakikanın üstünde ölçülüyor (canlıda, 2026-12-23). */
const TIMEOUT_MS = 170_000;
/** Vercel işlev yanıtı 4,5 MB ile sınırlı; tam sayfa görüntüsü bunu aşarsa küçük ilk ekran görüntüsü kullanılır. */
const MAX_IMAGE_CHARS = 3_500_000;

interface Lighthouse {
  runtimeError?: { code?: string };
  categories?: Record<string, { score?: number | null } | undefined>;
  audits?: Record<string, { numericValue?: number; details?: { data?: string; screenshot?: { data?: string } } } | undefined>;
  /** Google'ın referansında yazmıyor ama Lighthouse çıktısında var; bu yüzden aşağıda yedeği de okunur. */
  fullPageScreenshot?: { screenshot?: { data?: string } };
}

/** `url` önceden `parsePublicUrl`'den geçmiş olmalı. Anahtar ve ziyaretçinin adresi loglanmaz. */
export async function runGoogle(url: URL, strategy: GoogleStrategy): Promise<GoogleResponse> {
  const key = process.env.PAGESPEED_API_KEY;
  if (!key) {
    console.error('[site-check] PAGESPEED_API_KEY tanımlı değil.');
    return { ok: false, error: 'notConfigured' };
  }
  const query = new URLSearchParams({ url: url.href, strategy, key });
  for (const category of strategy === 'mobile' ? ['performance', 'accessibility', 'best-practices', 'seo'] : ['performance']) query.append('category', category);

  let lighthouse: Lighthouse | undefined;
  try {
    const response = await fetch(`${ENDPOINT}?${query}`, { signal: AbortSignal.timeout(TIMEOUT_MS), cache: 'no-store' });
    if (!response.ok) {
      const reason = ((await response.json().catch(() => null)) as { error?: { status?: string } } | null)?.error?.status;
      console.error('[site-check] PageSpeed hatası', response.status, reason);
      return { ok: false, error: response.status === 429 ? 'quota' : 'failed' };
    }
    lighthouse = ((await response.json()) as { lighthouseResult?: Lighthouse }).lighthouseResult;
  } catch (error) {
    console.error('[site-check] PageSpeed yanıt vermedi', (error as Error).name);
    return { ok: false, error: 'failed' };
  }
  const failure = lighthouse?.runtimeError?.code;
  if (!lighthouse || (failure && failure !== 'NO_ERROR')) return { ok: false, error: 'failed' };

  const full = lighthouse.fullPageScreenshot?.screenshot?.data ?? lighthouse.audits?.['full-page-screenshot']?.details?.screenshot?.data;
  const shot = full && full.length < MAX_IMAGE_CHARS ? full : lighthouse.audits?.['final-screenshot']?.details?.data;
  const image = shot?.startsWith('data:image/') ? shot : null;
  if (strategy === 'desktop') return image ? { ok: true, strategy, image } : { ok: false, error: 'failed' };

  const score = (name: string) => {
    const value = lighthouse.categories?.[name]?.score;
    return typeof value === 'number' ? Math.round(value * 100) : null;
  };
  const lcp = lighthouse.audits?.['largest-contentful-paint']?.numericValue;
  return {
    ok: true,
    strategy,
    image,
    scores: {
      performance: score('performance'),
      accessibility: score('accessibility'),
      bestPractices: score('best-practices'),
      seo: score('seo'),
      seconds: typeof lcp === 'number' ? Math.round(lcp / 100) / 10 : null,
    },
  };
}
