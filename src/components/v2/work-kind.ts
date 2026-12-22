import type { Work } from '@/lib/data';

type WorksT = { has: (key: string) => boolean; (key: string): string };

/**
 * Projenin kategori metni ve dili. `works.<slug>.kind` yalnız bazı projelerde çevrili; yoksa data.ts'teki
 * İngilizce `kind` döner ve `lang: 'en'` gelir. Bu dil etiketi gereklidir: büyük harf etiketlerde
 * Türkçe kural "Automation"ı "AUTOMATİON" yapar.
 */
export function workKind(works: WorksT, work: Pick<Work, 'slug' | 'kind'>): { text: string; lang?: string } {
  const key = `${work.slug}.kind`;
  return works.has(key) ? { text: works(key) } : { text: work.kind, lang: 'en' };
}
