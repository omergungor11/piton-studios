// birlestir.py için katmanlar: node aday/reklam-01/katman.mjs <temel adres> <geçici klasör> [ad=b-restoran]
import { chromium } from "../../node_modules/playwright-core/index.mjs";
import { mkdir, writeFile } from "node:fs/promises";
const [base, T, ad = "b-restoran"] = process.argv.slice(2); await mkdir(T, { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
await Promise.all([1350, 1920].flatMap((h) => [["k", "&ekran=k"], ["w", "&ekran=w"], ["acilis", "&acilis=1"], ["durum", "&durum=1"], ["kutu", ""]].map(async ([n, e]) => {
  const p = await b.newPage({ viewport: { width: 1080, height: h } });
  await p.goto(`${base}/aday/reklam-01/reklam.html?ad=${ad}&h=${h}${e}`, { waitUntil: "networkidle" }); await p.evaluate(() => document.fonts.ready);
  if (n === "kutu") return writeFile(`${T}/kutu-${h}.json`, JSON.stringify(await p.evaluate(() => { const e = document.getElementById("scr"), r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, pay: parseFloat(getComputedStyle(e).objectPosition.split(" ")[1]) }; })));
  await p.screenshot({ path: `${T}/${n}-${h}.png`, omitBackground: n !== "kutu" });
})));
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 2000))]); process.exit(0);
