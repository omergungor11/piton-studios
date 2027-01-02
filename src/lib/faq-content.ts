/**
 * SSS ceviri metinlerini `messages.faqItems` icinden guvenli sekilde okur.
 *
 * Ceviriler asamali uretiliyor — bir soru henuz cevrilmemis olabilir.
 * Bu yuzden burada hicbir sey firlatmaz; eksik kayit sessizce atlanir ve
 * ne JSON-LD'ye ne de llms.txt'e girer. Yariyla dolu bir FAQPage dugumu
 * uretmektense o soruyu hic yayinlamamak dogru davranis.
 *
 * Yapi: src/lib/faq.ts — metinler: src/messages/{tr,en,ru}.json
 */
import { SERVICES, WORKS } from './data';
import { FAQ_ITEMS } from './faq';
import { NORTH_CYPRUS_WORKS } from './locations';

/**
 * Cevaplardaki sayilar elle yazilmaz, portfolyodan hesaplanir: ayni sayi SSS,
 * JSON-LD ve llms.txt'te ayni kalsin. Yapay zeka yanitlari tutarsiz sayiyi
 * alintilamaz ya da yanlisini alintilar.
 *   {projectCount}        portfolyodaki tum projeler
 *   {clientProjectCount}  musteri isleri (konsept ve studyo ici projeler haric)
 *   {serviceCount}        hizmet alanlari (SERVICES)
 *   {northCyprusProjectCount}  Kuzey Kibris'taki isler (locations.ts, "KKTC" etiketi)
 */
const FAQ_TOKENS: Record<string, string> = {
  projectCount: String(WORKS.length),
  clientProjectCount: String(WORKS.filter((work) => work.client !== 'Piton').length),
  serviceCount: String(SERVICES.length),
  northCyprusProjectCount: String(NORTH_CYPRUS_WORKS.length),
};

export function fillFaqTokens(value: string): string {
  return value.replace(/\{(\w+)\}/g, (match, key: string) => FAQ_TOKENS[key] ?? match);
}

export interface FaqEntry {
  id: string;
  q: string;
  a: string;
  detail: string[];
  list: string[];
}

/** Istemciye giden ham `faqItems` mesajlarinda da sayilar doldurulsun (HTML'de ham `{...}` kalmasin). */
export function fillFaqTokensDeep<T>(value: T): T {
  if (typeof value === 'string') return fillFaqTokens(value) as T;
  if (Array.isArray(value)) return value.map(fillFaqTokensDeep) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, fillFaqTokensDeep(inner)])) as T;
  }
  return value;
}

function text(value: unknown): string {
  return typeof value === 'string' ? fillFaqTokens(value.trim()) : '';
}

function textList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map(text).filter(Boolean);
}

/** FAQ_ITEMS sirasini koruyarak cevirisi tamamlanmis kayitlari dondurur. */
export function readFaqEntries(messages: unknown): FaqEntry[] {
  const root = messages as Record<string, unknown> | null | undefined;
  const namespace = root?.faqItems;
  if (!namespace || typeof namespace !== 'object') return [];

  const bag = namespace as Record<string, unknown>;
  const entries: FaqEntry[] = [];

  for (const item of FAQ_ITEMS) {
    const raw = bag[item.id];
    if (!raw || typeof raw !== 'object') continue;

    const record = raw as Record<string, unknown>;
    const q = text(record.q);
    const a = text(record.a);
    if (!q || !a) continue;

    entries.push({
      id: item.id,
      q,
      a,
      detail: textList(record.detail),
      list: textList(record.list),
    });
  }

  return entries;
}

/**
 * JSON-LD `acceptedAnswer.text` ve llms.txt icin duz metin cevap.
 * HTML yok — lead, ek paragraflar ve madde isaretleri bos satirla ayrilir.
 */
export function faqPlainAnswer(entry: FaqEntry): string {
  return [entry.a, ...entry.detail, ...entry.list.map((line) => `- ${line}`)].join('\n\n');
}
