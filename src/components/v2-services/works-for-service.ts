import { WORKS, type Work } from '@/lib/data';

/**
 * Hizmet → ilgili projeler. Veride açık bir ilişki alanı yok; `kind` ve `tags` metninden eşlenir.
 * Eşleşme yoksa boş döner ve bölüm hiç çizilmez (uydurma ilişki kurulmaz).
 */
const MATCH: Record<string, (w: Work) => boolean> = {
  'web-design': (w) => /web design/i.test(w.kind),
  'web-app': (w) => /web app|saas|full-stack/i.test(w.kind),
  'custom-software': (w) => /full-stack|saas/i.test(w.kind),
  'erp-crm': (w) => w.tags.some((t) => /^(crm|erp)$/i.test(t)),
  ecommerce: (w) => /e-commerce/i.test(w.kind) || w.tags.includes('E-commerce'),
  automation: (w) => /automation/i.test(w.kind),
  'ai-integration': (w) => /\bai\b/i.test(w.kind),
  'ai-consulting': (w) => /\bai\b/i.test(w.kind),
  'data-engineering': (w) => /data|analytics|reporting/i.test(w.kind) || w.tags.some((t) => /analytics|reporting/i.test(t)),
  'seo-geo': (w) => w.tags.includes('SEO') || /seo/i.test(w.kind),
};

export function worksForService(slug: string, limit = 3): Work[] {
  const match = MATCH[slug];
  if (!match) return [];
  const found = WORKS.filter(match);
  // Ekran görüntüsü olanlar önce; kendi içinde veri sırası (slider sırası) korunur.
  return [...found.filter((w) => w.previews?.desktop), ...found.filter((w) => !w.previews?.desktop)].slice(0, limit);
}
