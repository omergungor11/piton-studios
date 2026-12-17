// Satır 02 galeri: galeri.html'deki 3240×1440 tuvali çeker, üç 1080×1440 kareye keser.
// Kullanım: node satir-02/render.mjs   → satir-02/out/galeri-{1,2,3}.png + galeri-onizleme.png
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { extname, join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { chromium } from "../node_modules/playwright-core/index.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, "out");
const PREVIEWS = resolve(ROOT, "../../../../public/assets/previews");
const TYPES = { ".html": "text/html", ".woff2": "font/woff2", ".webp": "image/webp", ".svg": "image/svg+xml", ".png": "image/png" };
const server = createServer(async (req, res) => {
  try {
    const u = decodeURIComponent(new URL(req.url, "http://x").pathname);
    // Proje ekranları sitenin kendi klasöründen okunur (kopya tutulmaz): ekran/<slug>.webp, ekran/<slug>-m.webp
    const e = u.match(/^\/assets\/ekran\/([a-z0-9-]+?)(-m)?\.webp$/);
    const p = e ? join(PREVIEWS, e[2] ? "mobile" : "desktop", e[1] + ".webp") : resolve(ROOT, "." + u);
    if (!e && !p.startsWith(ROOT)) throw 0;
    const body = await readFile(p); res.writeHead(200, { "content-type": TYPES[extname(p)] || "application/octet-stream" }); res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 3300, height: 1500 } });
await page.goto(`http://127.0.0.1:${server.address().port}/galeri.html`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const broken = await page.$$eval("img", (a) => a.filter((i) => !i.naturalWidth).map((i) => i.getAttribute("src")));
if (broken.length) { console.error("yüklenmeyen görsel:", broken); process.exitCode = 1; }
const full = join(OUT, "galeri-tam.png");
await (await page.$("#stage")).screenshot({ path: full });
await browser.close(); server.close();

for (let i = 0; i < 3; i++)
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", full, "-vf", `crop=1080:1440:${i * 1080}:0`, join(OUT, `galeri-${i + 1}.png`)]);
// Profil ızgarası önizlemesi: kareler arasında 3 px boşluk
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", join(OUT, "galeri-1.png"), "-i", join(OUT, "galeri-2.png"), "-i", join(OUT, "galeri-3.png"),
  "-filter_complex", "[0]pad=1083:1440:0:0:white[a];[1]pad=1083:1440:0:0:white[b];[a][b][2]hstack=3,scale=1620:-1", join(OUT, "galeri-onizleme.png")]);
console.log("✓ galeri-1/2/3.png, galeri-onizleme.png");
