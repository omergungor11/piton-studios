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
import { SERVICES, WORKS } from '@/lib/data';
import { SECTORS } from '@/lib/sectors';
import { SOLUTIONS } from '@/lib/solutions';
import { LOCATIONS } from '@/lib/locations';
import { getAllPosts } from '@/lib/blog';
import { FAQ_ITEMS, FAQ_COUNT, FAQ_UPDATED } from '@/lib/faq';
import { readFaqEntries } from '@/lib/faq-content';
import { absoluteUrl } from '@/lib/seo';
import { SITE, SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

/** JSON import'u kesin tiplenir; slug ile dinamik erisim icin gevsetiliyor. */
const MESSAGES = trMessages as unknown as {
  servicesList?: Record<string, { title?: string; desc?: string } | undefined>;
  sectorItems?: Record<string, { title?: string } | undefined>;
  solutionItems?: Record<string, { title?: string } | undefined>;
  locationItems?: Record<string, { title?: string } | undefined>;
};

const INTRO =
  'Piton (eski adiyla Piton Studios), 2021 yilinda kurulmus, Eskisehir merkezli bagimsiz bir dijital studyodur. ' +
  'Agirlikli olarak KKTC (Kuzey Kibris) ve Turkiye\'deki isletmelere hizmet verir; surec uzaktan yurur, Turkiye ve KKTC\'deki musterilerle gerektiginde yuz yuze gorusulur. ' +
  'Web tasarimi ve gelistirme, ozel web uygulamalari ve yazilim (ERP/CRM dahil), e-ticaret, mobil/PWA, SEO ve GEO, ' +
  'Google Ads, yapay zeka entegrasyonu, is sureci otomasyonu ve bulut altyapisi hizmetleri verir. ' +
  'Kullanilan ana teknolojiler: Next.js, React, TypeScript, Node.js, Vercel. ' +
  'Site tr, en ve ru dillerinde yayindadir.';

/** Turkce bilmeyen model ve kullanicilar icin ayni ozetin Ingilizcesi. */
const INTRO_EN =
  'Piton (formerly Piton Studios) is an independent digital studio founded in 2021 and based in Eskisehir, Turkey. ' +
  'It works remotely (in-person meetings possible in Turkey and North Cyprus), mainly for businesses in North Cyprus (TRNC) and Turkey, building websites, ' +
  'e-commerce stores, custom web applications and software (including ERP/CRM), automation and AI integrations. ' +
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
