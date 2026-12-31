// Telefon ekranı için keskin site gezisi: sanal saatle kare kare, 2x (860×1860). Ekran yayını 450 px verdiği için reklamda bulanık kalıyordu.
// Yalnız sayfa açar ve kaydırır. Kullanım (kit-v2 içinden): node aday/reklam-01/ekran-cek.mjs <parça> [adım=1] [çıktı kökü=aday/reklam-01/kare]  → <kök>/<parça>/NNNN.jpg
import { chromium } from "../../node_modules/playwright-core/index.mjs";
import { mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const M = "https://3monkeysbozuyuk.vercel.app", N = "https://www.nexosinvestment.com/tr", A = "https://alpsigortabilecik.com", K = "https://kabizzu.vercel.app/";
// n: kare (30/sn), y: kaydırma, isin: başlamadan önce sayfanın oturma süresi (sn)
const S = {
  ana: { url: M + "/", n: 180, y: (i) => 2240 * ease((i - 24) / 146) },
  menu: { url: M + "/menu", n: 120, y: (i) => 1250 * ease((i - 14) / 98) },
  "nexos-villa": { url: N + "/emlak?tip=villa", n: 300, isin: 5, kapat: 1, onden: 3200, y: (i) => 2300 * ease((i - 40) / 235) },
  "alp-kasko": { url: A + "/hizmetler/kasko", n: 150, y: (i) => 1500 * ease((i - 30) / 105) },
  "alp-teklif": { url: A + "/teklif-al", n: 150, y: (i) => 260 * ease((i - 60) / 70) },
  "kabizzu-ana": { url: K, n: 300, isin: 7, y: (i) => 3500 * ease((i - 30) / 62) + 4500 * ease((i - 104) / 190) },
};
const [ad, adim = "1", kok] = process.argv.slice(2), s = S[ad], D = join(kok || join(dirname(fileURLToPath(import.meta.url)), "kare"), ad);
await rm(D, { recursive: true, force: true }); await mkdir(D, { recursive: true });
const b = await chromium.launch({ channel: "chrome", args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
const p = await b.newPage({ viewport: { width: 430, height: 930 }, deviceScaleFactor: 2 });
await p.clock.install(); await p.goto(s.url, { waitUntil: "load", timeout: 45000 }); await p.waitForTimeout(2500);
for (let i = 0; i < (s.isin || 3) * 20; i++) await p.clock.runFor(50);
await p.waitForTimeout(1200);
// çerez kutusunu kabul etmeden, çarpısıyla kapat
if (s.kapat) { await p.evaluate(() => [...document.querySelectorAll("button")].find((b) => /^(Kabul Et|Accept)$/.test(b.textContent.trim()))?.parentElement.querySelectorAll("button")[1]?.click()); for (let i = 0; i < 20; i++) await p.clock.runFor(50); }
// görünce beliren kartlar ve geç yüklenen görseller hazır olsun: önce baştan sona gez, sonra başa dön
if (s.onden) { for (let y = 0; y <= s.onden; y += 300) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(150); await p.clock.runFor(600); } await p.waitForTimeout(1500); await p.evaluate(() => window.scrollTo(0, 0)); await p.clock.runFor(1500); }
// CSS animasyonları gerçek saatle akar; duraklatıp kare başına 33 ms ilerlet
const css = (ms) => p.evaluate((ms) => document.getAnimations().forEach((a) => { if (a.playState === "running") { a.pause(); a.__o = 1; } if (a.__o) { a.currentTime = (a.currentTime || 0) + ms; const e = a.effect?.getComputedTiming().endTime; if (e !== Infinity && a.currentTime >= e) { a.finish(); a.__o = 0; } } }), ms);
const t0 = Date.now();
for (let i = 0; i < s.n; i += +adim) {
  await p.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), s.y(i));
  await p.clock.runFor(33 * +adim); await css((1000 / 30) * +adim);
  await p.screenshot({ path: join(D, String(i + 1).padStart(4, "0") + ".jpg"), type: "jpeg", quality: 92 });
}
console.log(ad, s.n, "kare", ((Date.now() - t0) / 1000).toFixed(1), "sn"); await Promise.race([b.close(), new Promise((r) => setTimeout(r, 4000))]); process.exit(0); // kapanış bazen asılı kalıyor
