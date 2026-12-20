// Sahne dili video kaydı: window.DUR ve window.frame(t) sunan bir HTML sayfasını kare kare çeker (belirlenimli, kare atlamaz).
// Kullanım (kit-v2 içinden): node sahne-video.mjs hareket/<ad>.html --w 1080 --h 1920 [--fps 30] [--acilis <logo mp4>] [--shot 1.5,4]
//   --shot: video yerine yalnız bu saniyelerin PNG'leri (hızlı gözle denetim) → hareket/out/<ad>-<h>-t<sn>.png
// Çıktı: <klasör>/out/<ad>-<w>x<h>.mp4 (H.264, crf 16, yuv420p, faststart; sessiz).
import { createServer } from "node:http";
import { readFile, mkdir, rm } from "node:fs/promises";
import { extname, join, dirname, resolve, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { chromium } from "./node_modules/playwright-core/index.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const PREVIEWS = resolve(ROOT, "../../../public/assets/previews");
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".woff2": "font/woff2",
  ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4" };
const file = process.argv[2];
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const W = +arg("w", 1080), H = +arg("h", 1920), FPS = +arg("fps", 30), ACILIS = arg("acilis"), SHOT = arg("shot");
if (!file) { console.error("kullanım: node sahne-video.mjs <klasör>/<ad>.html --w 1080 --h 1920"); process.exit(2); }

const server = createServer(async (req, res) => {
  try {
    const u = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const e = u.match(/\/ekran\/([a-z0-9-]+?)(-m)?\.webp$/); // sitenin proje ekranları (kopya tutulmaz)
    const p = e ? join(PREVIEWS, e[2] ? "mobile" : "desktop", e[1] + ".webp") : resolve(ROOT, "." + u);
    if (!e && !p.startsWith(ROOT)) throw 0;
    const body = await readFile(p);
    res.writeHead(200, { "content-type": TYPES[extname(p)] || "application/octet-stream" }); res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;
const OUT = join(ROOT, dirname(file), "out"); await mkdir(OUT, { recursive: true });
const name = basename(file, ".html");

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: W, height: H } });
const errs = []; page.on("pageerror", (e) => errs.push(e.message));
await page.goto(`${base}/${file}?w=${W}&h=${H}`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const broken = await page.$$eval("img", (a) => a.filter((i) => !i.naturalWidth).map((i) => i.getAttribute("src")));
if (broken.length || errs.length) { console.error("✗", broken, errs); process.exit(1); }
const DUR = await page.evaluate(() => window.DUR);

if (SHOT) {
  for (const t of SHOT.split(",").map(Number)) {
    await page.evaluate((t) => window.frame(t), t);
    await page.screenshot({ path: join(OUT, `${name}-${H}-t${t}.png`) });
  }
  await browser.close(); server.close(); console.log(`✓ ${SHOT} sn kareleri → ${OUT}`); process.exit(0);
}
const DIR = join(OUT, `${name}-${H}-kareler`);
await rm(DIR, { recursive: true, force: true }); await mkdir(DIR, { recursive: true });
const N = Math.round(DUR * FPS);
for (let n = 0; n < N; n++) {
  await page.evaluate((t) => window.frame(t), n / FPS);
  await page.screenshot({ path: join(DIR, `${String(n).padStart(4, "0")}.png`) });
}
await browser.close(); server.close();
if (errs.length) { console.error("✗ JS hatası:", errs); process.exit(1); }
const out = join(OUT, `${name}-${W}x${H}.mp4`), raw = ACILIS ? out.replace(/\.mp4$/, "-ham.mp4") : out;
// Renk: kareler bt709 matrisiyle çevrilir ve video öyle etiketlenir. Etiketsiz (bt601 çevrilmiş) videoyu tarayıcı bt709 diye çözüyor,
// renkler bir ton kayıyor ve video karesi yanındaki durağan kareyle ızgarada birleşmiyor (sınırda çizgi).
const enc = ["-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-movflags", "+faststart"];
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", join(DIR, "%04d.png"), "-vf", "scale=out_color_matrix=bt709:out_range=tv", ...enc, raw]);
if (ACILIS) { // sayfa siyaha iner, logo açılışı siyahtan başlar
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", raw, "-i", ACILIS, "-filter_complex",
    `[1]scale=${W}:${H}:force_original_aspect_ratio=decrease,pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2:black,fps=${FPS},setsar=1[b];[0][b]concat=n=2:v=1[v]`, "-map", "[v]", ...enc, out]);
  await rm(raw);
}
await rm(DIR, { recursive: true });
console.log(`✓ ${out} (${N} kare${ACILIS ? " + logo açılışı" : ""})`);
