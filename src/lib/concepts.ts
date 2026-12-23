import { WORKS, type Work } from '@/lib/data';

/**
 * Konseptler sayfasının sırası ve hangi sitenin sayfa içindeki pencerede çalıştığı.
 * Metinler `messages/v2/innerConcepts` → `items.<slug>` altında (`try` = denenecek tek şey, `what` = nasıl yapıldığı).
 */
export interface Concept {
  slug: string;
  /** false: yalnız yeni sekmede açılır. */
  live: boolean;
}

export const CONCEPTS: Concept[] = [
  { slug: 'marisland', live: true },
  { slug: 'grail', live: true },
  { slug: 'favori', live: true },
  { slug: '31-for-31', live: true },
  { slug: 'daily-food', live: true },
  { slug: 'karga', live: true },
  { slug: 'apekon', live: true },
  { slug: '3monkeys-bozuyuk', live: true },
  // Videolarını üçüncü bir sunucudan çekiyor; gizlilik metni pencerede yalnız sitenin kendi sunucusunu sayar.
  { slug: 'coffi', live: false },
  { slug: 'jefferson', live: true },
  // Açılışı 30 saniyeyi geçiyor; pencerede bekletmek yerine yeni sekmede açılır.
  { slug: 'horizonte', live: false },
  { slug: 'evolve', live: true },
  { slug: 'kabizzu', live: true },
  { slug: 'cinetic', live: true },
  { slug: 'maurice', live: true },
  { slug: 'futurist', live: true },
  { slug: 'neuneu', live: true },
  { slug: 'naiben', live: true },
  // Sitenin güvenlik başlığı (frame-ancestors 'none') pencerede açılmasını engelliyor.
  { slug: 'blue', live: false },
];

/** İkinci bölüm: tekniğin bir işletmeye ne kazandırdığı ve hangi konseptlerde görüldüğü. */
export const CONCEPT_USES = [
  { key: 'product', slugs: ['daily-food', 'favori'] },
  { key: 'story', slugs: ['3monkeys-bozuyuk', 'kabizzu', 'horizonte'] },
  { key: 'quiz', slugs: ['coffi', 'evolve'] },
  { key: 'play', slugs: ['marisland', 'grail'] },
] as const;

export function conceptWork(slug: string): Work & { url: string } {
  const work = WORKS.find((w) => w.slug === slug);
  if (!work?.url) throw new Error(`Konsept projesi ya da adresi yok: ${slug}`);
  return work as Work & { url: string };
}
