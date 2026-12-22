// 3 Monkey Burger House (canlı: 3monkeysbozuyuk.vercel.app) ekranları. Yalnız sayfa açar ve kaydırır; form, sipariş, arama düğmesi yok.
import { chromium } from "../../node_modules/playwright-core/index.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const OUT = join(dirname(fileURLToPath(import.meta.url)), "ekran");
const B = "https://3monkeysbozuyuk.vercel.app";
const b = await chromium.launch({ channel: "chrome" });
for (const [k, W, H] of [["d", 1100, 748], ["m", 430, 932]]) {
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  for (const [yol, ad, ys] of [["/menu", "menu", [0, 500, 1000, 1600, 2400]], ["/", "ana", [0]]]) {
    await p.goto(B + yol, { waitUntil: "networkidle", timeout: 120000 }); await p.waitForTimeout(2500);
    console.log(k, yol, await p.evaluate(() => document.documentElement.scrollHeight));
    for (const y of ys) { await p.evaluate((s) => window.scrollTo(0, s), y); await p.waitForTimeout(1200); await p.screenshot({ path: join(OUT, `${k}-${ad}-${y}.png`) }); }
  }
  await p.close();
}
await b.close();
