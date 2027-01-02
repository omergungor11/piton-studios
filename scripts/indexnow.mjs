/**
 * IndexNow: canli sitemap'teki adresleri Bing ve IndexNow kullanan diger arama motorlarina bildirir.
 * ChatGPT ve Copilot aramasi kismen Bing dizinine dayaniyor; Google IndexNow kullanmaz.
 *
 * Anahtar `public/<anahtar>.txt` dosyasidir (IndexNow kurali: dosya adi ve icerigi ayni, herkese acik,
 * gizli degil). Production deploy'dan sonra `.github/workflows/indexnow.yml` calistirir; elle:
 *   node scripts/indexnow.mjs            # canli sitemap'in tamami
 *   node scripts/indexnow.mjs --dry-run  # gondermeden listele
 * Ziyaretci verisi gonderilmez; yalniz sayfa adresleri.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://www.pitonstudios.com';
const HOST = new URL(SITE).host;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const dryRun = process.argv.includes('--dry-run');

const publicDir = join(import.meta.dirname, '..', 'public');
const keyFile = readdirSync(publicDir).find((name) => /^[a-f0-9]{32}\.txt$/.test(name));
if (!keyFile) throw new Error('IndexNow anahtar dosyasi public/ altinda yok');
const key = readFileSync(join(publicDir, keyFile), 'utf8').trim();
if (`${key}.txt` !== keyFile) throw new Error('Anahtar dosyasinin adi ve icerigi ayni olmali');

const sitemap = await fetch(`${SITE}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`sitemap.xml ${sitemap.status}`);
const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((match) => match[1].trim())
  .filter((url) => new URL(url).host === HOST);
if (urls.length === 0) throw new Error('sitemap.xml adres icermiyor');

console.log(`${urls.length} adres, anahtar ${keyFile}`);
if (dryRun) {
  console.log(urls.slice(0, 10).join('\n'));
  process.exit(0);
}

// IndexNow tek istekte en fazla 10.000 adres kabul eder.
for (let i = 0; i < urls.length; i += 10000) {
  const urlList = urls.slice(i, i + 10000);
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key, keyLocation: `${SITE}/${keyFile}`, urlList }),
  });
  console.log(`IndexNow ${response.status} (${urlList.length} adres)`);
  // 200 ve 202 kabul; 429 cok sik gonderim, bir sonraki deploy'da tekrar denenir.
  if (response.status !== 200 && response.status !== 202 && response.status !== 429) {
    console.error(await response.text());
    process.exit(1);
  }
}
