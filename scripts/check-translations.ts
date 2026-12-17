/**
 * Ceviri sagligi raporu.
 *
 * src/lib/data.ts icindeki her proje/hizmet icin tr/en/ru cevirilerinin
 * src/messages/*.json altinda eksiksiz olup olmadigini kontrol eder.
 *
 * Bu script, `stories.cyprokey` ve `stories.salih-defterali` cevirilerinin
 * hicbir dilde bulunmadigini ortaya cikaran seydi — o sayfalar en/ru'da
 * Turkce icerik gosteriyordu. Ceviri borcunun tekrar sessizce birikmemesi
 * icin yeni icerik ekledikten sonra calistirin.
 *
 * Calistirma: pnpm content:check
 * Cikis kodu:  eksik ceviri varsa 1 (CI'da kullanilabilir)
 */
import fs from 'node:fs';
import path from 'node:path';

import { WORKS, SERVICES, STORIES } from '../src/lib/data';
import { FAQ_ITEMS } from '../src/lib/faq';
import { LOCATIONS } from '../src/lib/locations';
import { SOLUTIONS } from '../src/lib/solutions';
import { SERVICE_FLOWS } from '../src/components/service-visuals/flows';

const LOCALES = ['tr', 'en', 'ru'] as const;
type Locale = (typeof LOCALES)[number];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Messages = Record<string, any>;

function messages(locale: Locale): Messages {
  const file = path.join(process.cwd(), 'src', 'messages', `${locale}.json`);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

const V2_DIR = path.join(process.cwd(), 'src', 'messages', 'v2');

type Status = 'missing' | 'draft' | 'done';

/** Zorunlu alanlarin kaci dolu? Hicbiri -> missing, hepsi -> done, arasi -> draft. */
function statusOf(entry: unknown, required: string[]): Status {
  if (!entry || typeof entry !== 'object') return 'missing';
  const obj = entry as Record<string, unknown>;
  const filled = required.filter((key) => {
    const value = obj[key];
    if (Array.isArray(value)) return value.length > 0;
    return typeof value === 'string' && value.trim().length > 0;
  });
  if (filled.length === 0) return 'missing';
  return filled.length === required.length ? 'done' : 'draft';
}

interface Row {
  locale: Locale;
  namespace: string;
  slug: string;
  status: Status;
}

/** Bir nesnedeki tum yaprak (string) yollari: { a: { b: 'x' } } -> ['a.b']. Dize ise [''] doner. */
function leafPaths(node: unknown, prefix = ''): string[] {
  if (typeof node === 'string') return [prefix];
  if (!node || typeof node !== 'object') return [];
  return Object.entries(node).flatMap(([key, value]) => leafPaths(value, prefix ? `${prefix}.${key}` : key));
}

function valueAt(node: unknown, path: string): unknown {
  if (path === '') return node;
  return path.split('.').reduce<unknown>((acc, key) => (acc && typeof acc === 'object' ? (acc as Record<string, unknown>)[key] : undefined), node);
}

function collect(): Row[] {
  const rows: Row[] = [];
  const tr = messages('tr');

  for (const locale of LOCALES) {
    const m = messages(locale);

    for (const work of WORKS) {
      rows.push({
        locale,
        namespace: 'works',
        slug: work.slug,
        status: statusOf(m.works?.[work.slug], ['title', 'summary', 'body']),
      });
    }
    for (const story of STORIES) {
      rows.push({
        locale,
        namespace: 'stories',
        slug: story.slug,
        status: statusOf(m.stories?.[story.slug], ['title', 'sub', 'body']),
      });
    }
    for (const service of SERVICES) {
      rows.push({
        locale,
        namespace: 'servicesList',
        slug: service.slug,
        status: statusOf(m.servicesList?.[service.slug], ['title', 'desc', 'longDesc']),
      });
    }
    // SSS: `detail` ve `list` opsiyonel — zorunlu olan soru ve cevap-once lead.
    for (const item of FAQ_ITEMS) {
      rows.push({
        locale,
        namespace: 'faqItems',
        slug: item.id,
        status: statusOf(m.faqItems?.[item.id], ['q', 'a']),
      });
    }
    // Sehir ve cozum landing sayfalari: meta + intro olmadan sayfa ince kalir.
    const landingKeys = ['title', 'metaTitle', 'metaDescription', 'intro', 'ctaText'];
    for (const location of LOCATIONS) {
      rows.push({
        locale,
        namespace: 'locationItems',
        slug: location.slug,
        status: statusOf(m.locationItems?.[location.slug], landingKeys),
      });
    }
    for (const solution of SOLUTIONS) {
      rows.push({
        locale,
        namespace: 'solutionItems',
        slug: solution.slug,
        status: statusOf(m.solutionItems?.[solution.slug], landingKeys),
      });
    }
    // Hizmet gorselleri: akis tanimi olan her hizmette alt metin, baslik, aciklama ve tum dugum etiketleri.
    for (const [slug, flow] of Object.entries(SERVICE_FLOWS)) {
      const v = m.serviceVisuals?.[slug];
      const nodeIds = flow.stages.flat();
      const labelled = nodeIds.filter((id) => typeof v?.flow?.nodes?.[id] === 'string' && v.flow.nodes[id].trim());
      const base = statusOf(v ? { alt: v.alt, title: v.flow?.title, caption: v.flow?.caption } : undefined, ['alt', 'title', 'caption']);
      rows.push({
        locale,
        namespace: 'serviceVisuals',
        slug,
        status: base === 'done' && labelled.length === nodeIds.length ? 'done' : base === 'missing' ? 'missing' : 'draft',
      });
    }
    // Vaka calismasi opsiyonel; ama tr'de varsa diger dillerde de olmali.
    for (const work of WORKS) {
      if (!tr.works?.[work.slug]?.caseStudy) continue;
      rows.push({
        locale,
        namespace: 'caseStudy',
        slug: work.slug,
        status: statusOf(m.works?.[work.slug]?.caseStudy, [
          'challenge',
          'solution',
          'highlights',
          'stack',
          'outcome',
        ]),
      });
    }
    // Ana sayfa V2 (dev-only prototip): tr'deki her homeV2 bolumunun butun yapraklari diger dillerde de dolu olmali.
    for (const section of Object.keys(tr.homeV2 ?? {})) {
      const leaves = leafPaths(tr.homeV2[section]);
      const filled = leaves.filter((p) => {
        const value = valueAt(m.homeV2?.[section], p);
        return typeof value === 'string' && value.trim().length > 0;
      });
      rows.push({
        locale,
        namespace: 'homeV2',
        slug: section,
        status: filled.length === 0 ? 'missing' : filled.length === leaves.length ? 'done' : 'draft',
      });
    }
    // site-v2 paket metinleri (src/messages/v2/<paket>/<dil>.json): uc dilde ayni yapraklar, hepsi dolu.
    for (const pack of fs.readdirSync(V2_DIR)) {
      const read = (l: Locale) => JSON.parse(fs.readFileSync(path.join(V2_DIR, pack, `${l}.json`), 'utf8'));
      const own = read(locale);
      const leaves = [...new Set(LOCALES.flatMap((l) => leafPaths(read(l))))];
      const filled = leaves.filter((p) => {
        const value = valueAt(own, p);
        return typeof value === 'string' && value.trim().length > 0;
      });
      rows.push({
        locale,
        namespace: 'v2Pages',
        slug: pack,
        status: filled.length === leaves.length ? 'done' : filled.length === 0 ? 'missing' : 'draft',
      });
    }
  }

  return rows;
}

function main() {
  const rows = collect();
  const problems = rows.filter((r) => r.status !== 'done');

  console.log('\n=== CEVIRI SAGLIGI ===\n');

  for (const locale of LOCALES) {
    const scoped = rows.filter((r) => r.locale === locale);
    const bad = scoped.filter((r) => r.status !== 'done');

    const byNs = (ns: string) => {
      const all = scoped.filter((r) => r.namespace === ns);
      const ok = all.filter((r) => r.status === 'done').length;
      return `${ns} ${ok}/${all.length}`;
    };

    console.log(
      `${locale}: ${byNs('works')}, ${byNs('stories')}, ${byNs('servicesList')}, ${byNs('faqItems')}, ` +
        `${byNs('locationItems')}, ${byNs('solutionItems')}, ${byNs('caseStudy')}, ${byNs('serviceVisuals')}, ${byNs('homeV2')}, ${byNs('v2Pages')}` +
        (bad.length ? `  → ${bad.length} SORUNLU` : '  ✓')
    );

    for (const row of bad) {
      console.log(`    ${row.status === 'missing' ? 'eksik' : 'kısmi'}: ${row.namespace}.${row.slug}`);
    }
  }

  console.log(`\nToplam kontrol edilen: ${rows.length}`);
  console.log(`Sorunlu: ${problems.length}`);

  if (problems.length > 0) {
    console.log('\nEksik cevirileri src/messages/{tr,en,ru}.json icine ekleyin.');
    process.exitCode = 1;
  }
}

main();
