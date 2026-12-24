import type { SiteFacts } from './types';

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (text: string) =>
  text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, code: string) => {
    if (code[0] !== '#') return ENTITIES[code.toLowerCase()] ?? all;
    const point = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
    return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : '';
  });
const clean = (text: string) => decode(text).replace(/\s+/g, ' ').trim();

function metaContent(html: string, key: string): string {
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attrs = new Map([...tag.matchAll(/([a-z:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/gi)].map((m) => [m[1].toLowerCase(), m[2] ?? m[3] ?? m[4] ?? '']));
    if ((attrs.get('name') ?? attrs.get('property'))?.toLowerCase() === key) return clean(attrs.get('content') ?? '');
  }
  return '';
}

/** Eski Türkçe siteler windows-1254 kullanır; UTF-8 sanılırsa başlık uzunluğu yanlış çıkar. */
export function decodeHtml(body: Buffer, contentType: string): string {
  const charset = /charset=["']?([\w-]+)/i.exec(contentType)?.[1] ?? /<meta[^>]+charset=["']?([\w-]+)/i.exec(body.subarray(0, 2048).toString('latin1'))?.[1] ?? 'utf-8';
  try {
    return new TextDecoder(charset).decode(body);
  } catch {
    return new TextDecoder().decode(body);
  }
}

export function analyzeHtml(source: string, url: URL): Omit<SiteFacts, 'sitemap'> {
  const html = source.replace(/<!--[\s\S]*?-->/g, '');
  const text = clean(html.replace(/<(script|style|noscript|template|svg|head)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' '));
  // Bulunamadıysa ve sayfada neredeyse hiç metin yoksa içerik tarayıcıda oluşuyordur: "yok" denmez.
  const seen = (found: boolean) => found || (text.length < 200 ? null : false);
  return {
    url: url.href,
    host: url.hostname.replace(/^www\./, ''),
    https: url.protocol === 'https:',
    titleLength: [...clean(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? '')].length,
    descriptionLength: [...metaContent(html, 'description')].length,
    shareImage: Boolean(metaContent(html, 'og:image') || metaContent(html, 'og:image:url')),
    whatsapp: seen(/wa\.me\/|(?:api|web)\.whatsapp\.com|whatsapp:\/\//i.test(html)),
    phone: seen(/["'=]tel:[+\d(]/i.test(html)),
  };
}
