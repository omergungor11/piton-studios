/**
 * /llms.txt — LLM crawler'lari icin duz metin site ozeti (llmstxt.org onerisi).
 *
 * Amac: bir dil modeli siteyi tarayamadan ya da JS calistiramadan da
 * "Piton ne yapar, hangi hizmetleri verir, hangi soruya nerede yanit
 * var" sorularini tek istekte cevaplayabilsin. Her SSS sorusu kalici
 * anchor'iyla listelenir; model dogrudan o adrese atif yapabilir.
 *
 * Dil: TR (varsayilan). Ceviri eksikse soru id'siyle listelenir, uretim patlamaz.
 */
import trMessages from '@/messages/tr.json';
import enMessages from '@/messages/en.json';
import ruMessages from '@/messages/ru.json';
import { SERVICES, WORKS } from '@/lib/data';
import { SECTORS } from '@/lib/sectors';
import { SOLUTIONS } from '@/lib/solutions';
import { LOCATIONS, NORTH_CYPRUS_WORKS } from '@/lib/locations';
import { getAllPosts } from '@/lib/blog';
import { FAQ_ITEMS, FAQ_COUNT, FAQ_UPDATED } from '@/lib/faq';
import { readFaqEntries } from '@/lib/faq-content';
import { absoluteUrl } from '@/lib/seo';
import { SITE, SITE_URL } from '@/lib/site';
import { PROJECT_LIST_WORKS } from '@/lib/project-list';
import type { Locale } from '@/i18n/config';

export const dynamic = 'force-static';

/** JSON import'u kesin tiplenir; slug ile dinamik erisim icin gevsetiliyor. */
type LlmsMessages = {
  servicesList?: Record<string, { title?: string; desc?: string } | undefined>;
  sectorItems?: Record<string, { title?: string } | undefined>;
  solutionItems?: Record<string, { title?: string } | undefined>;
  locationItems?: Record<string, { title?: string } | undefined>;
  works?: Record<string, { title?: string; summary?: string; caseStudy?: unknown } | undefined>;
};
const MESSAGES = trMessages as unknown as LlmsMessages;

/**
 * Vaka calismasi olan ve projeler tablosunda gorunen isler. Tablodan bilincli
 * gizlenen projeler (project-list.ts) burada da listelenmez.
 */
function caseStudyLines(locale: Locale, messages: LlmsMessages, conceptLabel: string): string[] {
  const out: string[] = [];
  for (const work of PROJECT_LIST_WORKS) {
    const item = messages.works?.[work.slug];
    if (!item?.caseStudy || !item.title) continue;
    const url = absoluteUrl(locale, { pathname: '/projects/[slug]', params: { slug: work.slug } });
    const concept = work.client === SITE.name ? ` (${conceptLabel})` : '';
    out.push(`- [${item.title}](${url})${concept}${item.summary ? `: ${item.summary}` : ''}`);
  }
  return out;
}

/**
 * Kuzey Kibris'taki isler: KKTC sayfasindaki listeyle ayni kaynak (locations.ts). Projeler tablosundan
 * gizli olanlar da burada; KKTC sayfasi onlara zaten link veriyor.
 */
function northCyprusLines(locale: Locale, messages: LlmsMessages): string[] {
  return NORTH_CYPRUS_WORKS.map((work) => {
    const item = messages.works?.[work.slug];
    const url = absoluteUrl(locale, { pathname: '/projects/[slug]', params: { slug: work.slug } });
    const summary = item?.summary ?? work.summary;
    return `- [${item?.title ?? work.title}](${url})${summary ? `: ${summary}` : ''}`;
  });
}

const INTRO =
  'Piton (eski adiyla Piton Studios), 2021 yilinda kurulmus, Eskisehir merkezli bagimsiz bir dijital studyodur. ' +
  'Agirlikli olarak KKTC (Kuzey Kibris) ve Turkiye\'deki isletmelere hizmet verir; surec uzaktan yurur, Turkiye ve KKTC\'deki musterilerle gerektiginde yuz yuze gorusulur. ' +
  'Web tasarimi ve gelistirme, ozel web uygulamalari ve yazilim (ERP/CRM dahil), e-ticaret, mobil/PWA, SEO ve GEO, ' +
  'Google Ads, yapay zeka entegrasyonu, is sureci otomasyonu ve bulut altyapisi hizmetleri verir. ' +
  'Kullanilan ana teknolojiler: Next.js, React, TypeScript, Node.js, Vercel. ' +
  `Kurucusu ${SITE.founder}; teklif, tasarim ve kod ayni kiside, buyuk islerde Saiber ile ortak calisilir. ` +
  'Site tr, en ve ru dillerinde yayindadir.';

const LOCALE_LABELS = {
  en: { heading: 'English', services: 'Services', locations: 'Locations', northCyprus: 'Projects in North Cyprus', cases: 'Case studies', faq: 'FAQ', concept: 'concept' },
  ru: { heading: 'Русский', services: 'Услуги', locations: 'Регионы', northCyprus: 'Проекты на Северном Кипре', cases: 'Кейсы', faq: 'Вопросы и ответы', concept: 'концепт' },
} as const;

/** Bir dilin hizmet, bolge, vaka ve SSS adresleri; metinler o dilin messages dosyasindan. */
function localeSection(
  locale: Locale,
  raw: Parameters<typeof readFaqEntries>[0],
  labels: (typeof LOCALE_LABELS)[keyof typeof LOCALE_LABELS],
): string[] {
  const messages = raw as unknown as LlmsMessages;
  const faqEntries = new Map(readFaqEntries(raw).map((entry) => [entry.id, entry]));
  const out: string[] = [`## ${labels.heading}`, '', `### ${labels.services}`, ''];
  for (const service of SERVICES) {
    const title = messages.servicesList?.[service.slug]?.title ?? service.title;
    out.push(`- [${title}](${absoluteUrl(locale, { pathname: '/services/[slug]', params: { slug: service.slug } })})`);
  }
  out.push('', `### ${labels.locations}`, '');
  for (const location of LOCATIONS) {
    const title = messages.locationItems?.[location.slug]?.title ?? location.slug;
    out.push(`- [${title}](${absoluteUrl(locale, { pathname: '/locations/[slug]', params: { slug: location.slug } })})`);
  }
  out.push('', `### ${labels.northCyprus} (${NORTH_CYPRUS_WORKS.length})`, '');
  out.push(...northCyprusLines(locale, messages));
  out.push('', `### ${labels.cases}`, '');
  out.push(...caseStudyLines(locale, messages, labels.concept));
  const faqUrl = absoluteUrl(locale, '/faq');
  out.push('', `### ${labels.faq} (${faqUrl})`, '');
  for (const item of FAQ_ITEMS) {
    const entry = faqEntries.get(item.id);
    if (entry) out.push(`- [${entry.q}](${faqUrl}#faq-${item.id})`);
  }
  out.push('');
  return out;
}

/** Turkce bilmeyen model ve kullanicilar icin ayni ozetin Ingilizcesi. */
const INTRO_EN =
  'Piton (formerly Piton Studios) is an independent digital studio founded in 2021 and based in Eskisehir, Turkey. ' +
  'It works remotely (in-person meetings possible in Turkey and North Cyprus), mainly for businesses in North Cyprus (TRNC) and Turkey, building websites, ' +
  'e-commerce stores, custom web applications and software (including ERP/CRM), automation and AI integrations. ' +
  `Founded by ${SITE.founder}, who scopes, designs and builds each project; larger projects are delivered together with partner Saiber. ` +
  'English pages: ';

export async function GET() {
  const entries = new Map(readFaqEntries(trMessages).map((entry) => [entry.id, entry]));
  const lines: string[] = [];

  lines.push('# Piton');
  lines.push('');
  lines.push(INTRO);
  lines.push('');
  lines.push(`> ${INTRO_EN}${absoluteUrl('en', '/')}`);
  lines.push('');
  lines.push(`Portfolyo: ${WORKS.length} proje, ${WORKS.filter((work) => work.client !== SITE.name).length} tanesi musteri isi.`);
  lines.push('');
  lines.push(`Site: ${SITE_URL}`);
  lines.push(`Son guncelleme: ${FAQ_UPDATED}`);
  lines.push('');

  lines.push('## Hizmetler');
  lines.push('');
  for (const service of SERVICES) {
    const title = MESSAGES.servicesList?.[service.slug]?.title ?? service.title;
    const url = absoluteUrl('tr', { pathname: '/services/[slug]', params: { slug: service.slug } });
    lines.push(`- [${title}](${url})`);
  }
  lines.push('');

  lines.push('## Sektorler');
  lines.push('');
  for (const sector of SECTORS) {
    const title = MESSAGES.sectorItems?.[sector.slug]?.title ?? sector.slug;
    const url = absoluteUrl('tr', { pathname: '/sectors/[slug]', params: { slug: sector.slug } });
    lines.push(`- [${title}](${url})`);
  }
  lines.push('');

  lines.push('## Cozumler');
  lines.push('');
  for (const solution of SOLUTIONS) {
    const title = MESSAGES.solutionItems?.[solution.slug]?.title ?? solution.slug;
    const url = absoluteUrl('tr', { pathname: '/solutions/[slug]', params: { slug: solution.slug } });
    lines.push(`- [${title}](${url})`);
  }
  lines.push('');

  lines.push('## Bolgeler');
  lines.push('');
  for (const location of LOCATIONS) {
    const title = MESSAGES.locationItems?.[location.slug]?.title ?? location.slug;
    const url = absoluteUrl('tr', { pathname: '/locations/[slug]', params: { slug: location.slug } });
    lines.push(`- [${title}](${url})`);
  }
  lines.push('');

  lines.push(`## KKTC'deki projeler (Kuzey Kibris, ${NORTH_CYPRUS_WORKS.length} proje)`);
  lines.push('');
  lines.push(...northCyprusLines('tr', MESSAGES));
  lines.push('');

  lines.push('## Vaka calismalari');
  lines.push('');
  lines.push(...caseStudyLines('tr', MESSAGES, 'konsept'));
  lines.push(`- [Tum projeler](${absoluteUrl('tr', '/projects')})`);
  lines.push('');

  lines.push('## SSS');
  lines.push('');
  lines.push(`${FAQ_COUNT} soru — tam sayfa: ${absoluteUrl('tr', '/faq')}`);
  lines.push('');
  for (const item of FAQ_ITEMS) {
    const entry = entries.get(item.id);
    const question = entry ? entry.q : item.id;
    lines.push(`- [${question}](${absoluteUrl('tr', '/faq')}#faq-${item.id})`);
  }
  lines.push('');

  lines.push('## Blog');
  lines.push('');
  for (const post of getAllPosts('tr')) {
    const url = absoluteUrl('tr', { pathname: '/blog/[slug]', params: { slug: post.slug } });
    lines.push(`- [${post.title}](${url}) (${post.date.slice(0, 10)})`);
  }
  lines.push('');

  // Ingilizce ("web design North Cyprus") ve Rusca sorgular icin ayni haritanin yerel adresleri.
  // KKTC'deki Rusca konusan isletmeler ayri bir kitle; Rusca sayfalar da yayinda.
  lines.push(...localeSection('en', enMessages, LOCALE_LABELS.en));
  lines.push(...localeSection('ru', ruMessages, LOCALE_LABELS.ru));

  lines.push('## Iletisim');
  lines.push('');
  lines.push(`- [E-posta: ${SITE.email}](mailto:${SITE.email})`);
  lines.push(`- [Iletisim formu](${absoluteUrl('tr', '/contact')})`);
  for (const link of SITE.social) lines.push(`- [${new URL(link).hostname.replace(/^www\./, '')}](${link})`);
  lines.push('');

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}
