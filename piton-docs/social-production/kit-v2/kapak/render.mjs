// Kapak aileleri: kapak/*.html içindeki her .post karesini PNG olarak çeker.
// Kullanım: node kapak/render.mjs [dosya.html] → kapak/out/<data-id>.png + onizleme.jpg
// Sunucu kökü kit-v2'dir (base.css, cihaz.css ve mockup katmanları CSS mask için HTTP ister).
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "../node_modules/playwright-core/index.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const PREVIEWS = resolve(ROOT, "../../../public/assets/previews");
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".webp": "image/webp", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg" };

const server = createServer(async (req, res) => {
  try {
    const u = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const e = u.match(/^(?:\/satir-02)?\/assets\/ekran\/([a-z0-9-]+?)(-m)?\.webp$/);
    // kit-v2/ekran/ altındaki dosya sitenin önizlemesinin yerine geçer (ör. çerez bildirimi olmadan yeniden çekilen ekran)
    const own = e && join(ROOT, "ekran", e[1] + (e[2] || "") + ".webp");
    const v = u.match(/^\/vendor\/three\/(three\.[a-z.]+\.js)$/); // three.js sitenin node_modules'ünden gelir (zemin-gl.js)
    if (v) { res.writeHead(200, { "content-type": "text/javascript" }); return res.end(await readFile(resolve(ROOT, "../../../node_modules/three/build", v[1]))); }
    const p = e ? (existsSync(own) ? own : join(PREVIEWS, e[2] ? "mobile" : "desktop", e[1] + ".webp")) : resolve(ROOT, "." + u);
    if (!e && !p.startsWith(ROOT)) throw 0;
    const body = await readFile(p);
    res.writeHead(200, { "content-type": TYPES[extname(p)] || "application/octet-stream" }); res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));

const file = process.argv[2] || "kapaklar.html";
const OUT = join(HERE, "out");
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 4600, height: 2100 } });
await page.goto(`http://127.0.0.1:${server.address().port}/kapak/${file}`, { waitUntil: "networkidle" });
await page.waitForFunction(() => !document.querySelector("script[type=module]") || document.body.dataset.ready);
await page.waitForLoadState("networkidle");
await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode().catch(() => {}))]));
const broken = await page.$$eval("img", (a) => a.filter((i) => !i.naturalWidth).map((i) => i.getAttribute("src")));
if (broken.length) { console.error("yüklenmeyen görsel:", broken); process.exitCode = 1; }
let n = 0;
for (const el of await page.$$(".post, .stage")) { await el.screenshot({ path: join(OUT, (await el.getAttribute("data-id")) + ".png"), omitBackground: true }); n++; }
await page.screenshot({ path: join(OUT, file.split("/").pop().replace(".html", "").replace(/[?=&]/g, "-") + "-onizleme.jpg"), quality: 84, fullPage: true });
await browser.close(); server.close();
console.log(`✓ ${n} kare`);
