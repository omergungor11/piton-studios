// LinkedIn seti: postlar.html içindeki her .post karesini 1080×1350 JPG/PNG olarak çeker.
// Kullanım (kit-v2 içinden): node linkedin-v1/render.mjs → linkedin-v1/out/NN-ad.png + onizleme.jpg
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
let chromium;
try { ({ chromium } = await import("../node_modules/playwright-core/index.mjs")); } catch { ({ chromium } = createRequire(import.meta.url)("playwright")); }
const PREVIEWS = resolve(ROOT, "../../../public/assets/previews");
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".webp": "image/webp", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg" };
const server = createServer(async (req, res) => {
  try {
    const u = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const e = u.match(/\/assets\/ekran\/([a-z0-9-]+?)(-m)?\.webp$/);
    const own = e && join(ROOT, "ekran", e[1] + (e[2] || "") + ".webp");
    const p = e ? (existsSync(own) ? own : join(PREVIEWS, e[2] ? "mobile" : "desktop", e[1] + ".webp")) : resolve(ROOT, "." + u);
    if (!e && !p.startsWith(ROOT)) throw 0;
    const body = await readFile(p);
    res.writeHead(200, { "content-type": TYPES[extname(p)] || "application/octet-stream" }); res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const OUT = join(HERE, "out"); await mkdir(OUT, { recursive: true });
const browser = await chromium.launch(existsSync("/opt/pw-browsers/chromium") ? {} : { channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 1400 } });
await page.goto(`http://127.0.0.1:${server.address().port}/linkedin-v1/postlar.html${process.argv[2] || ""}`, { waitUntil: "networkidle" });
await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode().catch(() => {}))]));
const broken = await page.$$eval("img", (a) => a.filter((i) => !i.naturalWidth).map((i) => i.getAttribute("src")));
if (broken.length) { console.error("yüklenmeyen görsel:", broken); process.exitCode = 1; }
const over = await page.$$eval("[data-fit]", (a) => a.filter((el) => el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1).map((el) => el.closest(".post").dataset.id + " " + el.className));
if (over.length) { console.error("taşma:", over); process.exitCode = 1; }
let n = 0;
for (const el of await page.$$(".post")) { await el.screenshot({ path: join(OUT, (await el.getAttribute("data-id")) + ".png") }); n++; }
await browser.close(); server.close();
console.log(`✓ ${n} kare → ${OUT}`);
