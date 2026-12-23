const WINDOW_MS = 10 * 60 * 1000;

/** Bellek içi sınır (iletişim formundaki gibi): her sunucu örneği kendi sayacını tutar, IP en fazla 10 dakika durur. */
export function createLimit(max: number) {
  const hits = new Map<string, { count: number; since: number }>();
  return (request: Request): boolean => {
    const now = Date.now();
    for (const [ip, entry] of hits) if (now - entry.since > WINDOW_MS) hits.delete(ip);
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
    const entry = hits.get(ip) ?? { count: 0, since: now };
    entry.count++;
    hits.set(ip, entry);
    return entry.count > max;
  };
}

/** Uç noktalar yalnız kendi sayfamız içindir; başka siteden gelen tarayıcı isteği kotayı harcamasın. */
export const fromOtherSite = (request: Request) => request.headers.get('sec-fetch-site') === 'cross-site';
