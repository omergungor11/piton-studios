// Telefon ekranı için keskin site gezisi: sanal saatle kare kare, 2x (860×1860). Ekran yayını 450 px verdiği için reklamda bulanık kalıyordu.
// Yalnız sayfa açar ve kaydırır. Kullanım (kit-v2 içinden): node aday/reklam-01/ekran-cek.mjs <ana|menu> [adım=1]  → aday/reklam-01/kare/<parça>/NNNN.jpg
import { chromium } from "../../node_modules/playwright-core/index.mjs";
import { mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const B = "https://3monkeysbozuyuk.vercel.app", ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const S = { ana: { yol: "/", n: 180, y: (i) => 2240 * ease((i - 24) / 146) }, menu: { yol: "/menu", n: 120, y: (i) => 1250 * ease((i - 14) / 98) } };
const [ad, adim = "1"] = process.argv.slice(2), s = S[ad], D = join(dirname(fileURLToPath(import.meta.url)), "kare", ad);
await rm(D, { recursive: true, force: true }); await mkdir(D, { recursive: true });
const b = await chromium.launch({ channel: "chrome", args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
const p = await b.newPage({ viewport: { width: 430, height: 930 }, deviceScaleFactor: 2 });
await p.clock.install(); await p.goto(B + s.yol, { waitUntil: "networkidle", timeout: 60000 });
for (let i = 0; i < 60; i++) await p.clock.runFor(50);
await p.waitForTimeout(1200);
// CSS animasyonları gerçek saatle akar; duraklatıp kare başına 33 ms ilerlet
const css = () => p.evaluate(() => document.getAnimations().forEach((a) => { if (a.playState === "running") { a.pause(); a.__o = 1; } if (a.__o) { a.currentTime = (a.currentTime || 0) + 1000 / 30; const e = a.effect?.getComputedTiming().endTime; if (e !== Infinity && a.currentTime >= e) { a.finish(); a.__o = 0; } } }));
const t0 = Date.now();
for (let i = 0; i < s.n; i += +adim) {
  await p.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), s.y(i));
  await p.clock.runFor(33 * +adim); await css();
  await p.screenshot({ path: join(D, String(i + 1).padStart(4, "0") + ".jpg"), type: "jpeg", quality: 92 });
}
console.log(ad, s.n, "kare", ((Date.now() - t0) / 1000).toFixed(1), "sn"); await b.close();
