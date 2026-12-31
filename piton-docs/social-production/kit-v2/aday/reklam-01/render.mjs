// Durağan kareler: node aday/reklam-01/render.mjs <temel adres> <çıktı klasörü> [bb,a,c]  (sunucu kökü kit-v2)
import { chromium } from "../../node_modules/playwright-core/index.mjs";
import { mkdir } from "node:fs/promises";
const [base, out, ads = "bb,a,c"] = process.argv.slice(2); await mkdir(out, { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
await Promise.all(ads.split(",").flatMap((ad) => [1350, 1920].map(async (h) => {
  const p = await b.newPage({ viewport: { width: 1080, height: h } });
  await p.goto(`${base}/aday/reklam-01/reklam.html?ad=${ad}&h=${h}`, { waitUntil: "networkidle" }); await p.evaluate(() => document.fonts.ready);
  const k = await p.$$eval("img", (a) => a.filter((i) => !i.naturalWidth).map((i) => i.src)); if (k.length) { console.error("yüklenmeyen", k); process.exitCode = 1; }
  // metin satırı ya da kutusu kareden taşıyor mu
  const t = await p.evaluate(() => [...document.querySelectorAll("p,.liste div")].filter((e) => e.scrollWidth > e.clientWidth + 1 || e.getBoundingClientRect().right > 1081).map((e) => e.textContent.slice(0, 30))); if (t.length) console.log("taşan", ad, h, t);
  await p.screenshot({ path: `${out}/${ad}-${h}.png` });
})));
await b.close();
