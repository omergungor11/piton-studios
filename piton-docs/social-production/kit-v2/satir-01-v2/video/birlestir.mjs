// Kayıt karelerini kapak HTML'inin içine koyup video yapar: kadraj, maske, karartma ve yazı durağan kapakla birebir aynı kalır.
// Kullanım: node video/birlestir.mjs --post posts/1-sorun.html --id 1-sorun-s1 --frames <dir> --order <sıra> --out <mp4>
//   --order: "a-b" (ileri), "b-a" (geri), "a-b-a" (ileri + geri, kesintisiz döngü); a, b kare numaraları
//   --hold <sn>: son kareyi bu kadar beklet (dağılmadan sonra boşluk gibi)
import { createServer } from "node:http";
import { readFile, mkdir, rm } from "node:fs/promises";
import { extname, join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { chromium } from "../../node_modules/playwright-core/index.mjs";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const FRAMES = resolve(arg("frames")), POST = arg("post"), ID = arg("id"), OUT = resolve(arg("out")), FPS = +arg("fps", 30);
const [a, b, c] = arg("order").split("-").map(Number);
const seq = [];
for (let i = a; a <= b ? i <= b : i >= b; i += a <= b ? 1 : -1) seq.push(i);
if (c !== undefined) for (let i = b + (c < b ? -1 : 1); c < b ? i > c : i < c; i += c < b ? -1 : 1) seq.push(i); // son kare tekrar etmez, döngü dikişsiz

for (let h = Math.round(+arg("hold", 0) * FPS); h > 0; h--) seq.push(seq[seq.length - 1]); // --hold <sn>: son kareyi beklet

const TYPES = { ".html": "text/html", ".css": "text/css", ".woff2": "font/woff2", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml" };
const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const p = path.startsWith("/__kayit/") ? join(FRAMES, path.slice(9)) : resolve(ROOT, "." + path);
    const body = await readFile(p);
    res.writeHead(200, { "content-type": TYPES[extname(p)] || "application/octet-stream" }); res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

const tmp = OUT.replace(/\.mp4$/, "") + "-kareler";
await rm(tmp, { recursive: true, force: true }); await mkdir(tmp, { recursive: true });
const br = await chromium.launch({ channel: "chrome" });
const page = await br.newPage({ viewport: { width: 1200, height: 2000 } });
await page.goto(`${base}/${POST}`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const sel = `.post[data-id="${ID}"]`;
const el = await page.$(sel);
for (let k = 0; k < seq.length; k++) {
  const name = `f${String(seq[k]).padStart(4, "0")}.jpg`;
  await page.$eval(`${sel} img.scene`, async (img, src) => { img.src = src; await img.decode(); }, `/__kayit/${name}`);
  await el.screenshot({ path: join(tmp, `k${String(k).padStart(4, "0")}.png`) });
}
await br.close(); server.close();
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", join(tmp, "k%04d.png"),
  "-c:v", "libx264", "-preset", "slow", "-crf", "16", "-pix_fmt", "yuv420p", "-movflags", "+faststart", OUT]);
await rm(tmp, { recursive: true, force: true });
console.log(`${seq.length} kare, ${(seq.length / FPS).toFixed(1)} sn → ${OUT}`);
