// Kullanım: node aday/marka-d/render.mjs (kit-v2 içinden). kapak/ altına hiçbir şey yazmaz.
// 1) satir.html?seffaf=1 → seffaf-A.png, seffaf-B.png
// 2) kapak/satirlar.html?z=blok, hizmet-marka-kit.png yerine bizim katman → A-satir.png, B-satir.png (ızgaradaki gerçek zeminle)
// 3) 1080×1350 kareler: A-1..3.png, B-1..3.png
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "../../node_modules/playwright-core/index.mjs";

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, "../.."), LOGO = resolve(ROOT, "../../logo/final");
const PREVIEWS = resolve(ROOT, "../../../public/assets/previews");
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".webp": "image/webp", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg" };
let katman = null;
const server = createServer(async (req, res) => {
  try {
    const u = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const e = u.match(/^(?:\/satir-02)?\/assets\/ekran\/([a-z0-9-]+?)(-m)?\.webp$/);
    const own = e && join(ROOT, "ekran", e[1] + (e[2] || "") + ".webp");
    let p = e ? (existsSync(own) ? own : join(PREVIEWS, e[2] ? "mobile" : "desktop", e[1] + ".webp")) : resolve(ROOT, "." + u);
    if (u.startsWith("/__logo/")) p = resolve(LOGO, u.slice(8));
    else if (!e && !p.startsWith(ROOT)) throw 0;
    const body = katman && u === "/kapak/out/hizmet-marka-kit.png" ? katman : await readFile(p);
    res.writeHead(200, { "content-type": TYPES[extname(p)] || "application/octet-stream", "cache-control": "no-store" }); res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ channel: "chrome" });
const open = async (url) => {
  const page = await browser.newPage({ viewport: { width: 3400, height: 2100 } });
  await page.goto(base + url, { waitUntil: "networkidle" });
  await page.waitForFunction(() => !document.querySelector("script[type=module]") || document.body.dataset.ready);
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode().catch(() => {}))]));
  return page;
};
const page = await open("/aday/marka-d/satir.html?seffaf=1");
const broken = await page.$$eval("img", (a) => a.filter((i) => !i.naturalWidth).map((i) => i.getAttribute("src")));
if (broken.length) { console.error("yüklenmeyen görsel:", broken); process.exitCode = 1; }
const L = {};
for (const [ad, id] of [["A", "marka-d-a"], ["B", "marka-d-b"]]) {
  L[ad] = await (await page.$(`[data-id=${id}]`)).screenshot({ omitBackground: true });
  await writeFile(join(HERE, `seffaf-${ad}.png`), L[ad]);
}
await page.close();
for (const ad of ["A", "B"]) {
  katman = L[ad];
  const p = await open("/kapak/satirlar.html?z=blok");
  const el = await p.$('[data-id="grup-satir-38"]');
  const png = await el.screenshot({ path: join(HERE, `${ad}-satir.png`) });
  const q = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  for (let n = 0; n < 3; n++) {
    await q.setContent(`<body style="margin:0;overflow:hidden"><img src="data:image/png;base64,${png.toString("base64")}" style="display:block;width:3240px;margin-left:${-n * 1080}px">`);
    await q.screenshot({ path: join(HERE, `${ad}-${n + 1}.png`) });
  }
  await q.close(); await p.close();
}
await browser.close(); server.close();
console.log("✓ render");
