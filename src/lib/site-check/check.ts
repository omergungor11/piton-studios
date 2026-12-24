import { analyzeHtml, decodeHtml } from './analyze';
import { CheckError, fetchPublic, parsePublicUrl } from './fetch-public';
import type { SiteFacts } from './types';

const PAGE_MS = 12_000;
const FILE_MS = 6_000;

async function hasSitemap(origin: string): Promise<boolean | null> {
  const signal = AbortSignal.timeout(FILE_MS);
  const read = async (path: string) => {
    const page = await fetchPublic(new URL(path, origin), { signal, maxBytes: 60_000 });
    return page.status === 200 ? page.body.toString('utf8') : '';
  };
  const [robots, sitemap] = await Promise.allSettled([read('/robots.txt'), read('/sitemap.xml')]);
  if (robots.status === 'fulfilled' && /^\s*sitemap:\s*\S+/im.test(robots.value)) return true;
  if (sitemap.status === 'fulfilled') return /<(urlset|sitemapindex)\b/i.test(sitemap.value);
  return null;
}

export async function checkSite(input: string): Promise<SiteFacts> {
  const start = parsePublicUrl(input);
  const open = (url: URL, ms: number) => fetchPublic(url, { signal: AbortSignal.timeout(ms), maxBytes: 2_000_000 });
  let page;
  try {
    page = await open(start, PAGE_MS);
  } catch (error) {
    // Güvenli bağlantı kurulamadıysa site yine de açılıyor olabilir: bulgu "güvenli değil" olur, hata değil.
    if (start.protocol !== 'https:' || !(error instanceof CheckError) || !['unreachable', 'certificate'].includes(error.code)) throw error;
    const plain = new URL(start);
    plain.protocol = 'http:';
    page = await open(plain, FILE_MS).catch(() => {
      throw error;
    });
  }
  if ([401, 403, 429, 503].includes(page.status)) throw new CheckError('blocked');
  if (page.status !== 200) throw new CheckError('unreachable');
  if (page.contentType && !/html/i.test(page.contentType)) throw new CheckError('notHtml');
  return { ...analyzeHtml(decodeHtml(page.body, page.contentType), page.url), sitemap: await hasSitemap(page.url.origin) };
}
