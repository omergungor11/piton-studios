// Satır 02 kayan galeri videosu: galeri-video.html'i kare kare çeker, sonuna logo açılışını ekler.
// Kullanım: node satir-02/video.mjs --w 1080 --h 1920 --out satir-02/out/galeri-story.mp4 [--acilis <mp4>]
import { mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { chromium } from "../node_modules/playwright-core/index.mjs";
import { sunucu } from "./sunucu.mjs";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const W = +arg("w", 1080), H = +arg("h", 1920), FPS = +arg("fps", 30), OUT = arg("out"), ACILIS = arg("acilis");
const DIR = OUT.replace(/\.mp4$/, "-kareler");
await rm(DIR, { recursive: true, force: true }); await mkdir(DIR, { recursive: true });

const server = await sunucu();
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.goto(`${server.base}/galeri-video.html?w=${W}&h=${H}`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const broken = await page.$$eval("img", (a) => a.filter((i) => !i.naturalWidth).map((i) => i.getAttribute("src")));
if (broken.length) throw new Error("yüklenmeyen görsel: " + broken.join(", "));
const DUR = await page.evaluate(() => window.DUR), N = Math.round(DUR * FPS);
for (let n = 0; n < N; n++) {
  await page.evaluate((t) => window.frame(t), n / FPS);
  await page.screenshot({ path: join(DIR, `${String(n).padStart(4, "0")}.png`) });
}
await browser.close(); server.close();

const galeri = ACILIS ? OUT.replace(/\.mp4$/, "-galeri.mp4") : OUT;
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", join(DIR, "%04d.png"),
  "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", "-movflags", "+faststart", galeri]);
if (ACILIS) { // galeri siyaha iner, logo açılışı siyahtan başlar: düz ekleme yeterli
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", galeri, "-i", ACILIS, "-filter_complex",
    `[1]scale=${W}:${H}:force_original_aspect_ratio=decrease,pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2:black,fps=${FPS},setsar=1[b];[0][b]concat=n=2:v=1[v]`,
    "-map", "[v]", "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", "-movflags", "+faststart", OUT]);
  await rm(galeri);
}
await rm(DIR, { recursive: true });
console.log(`✓ ${OUT} (${N} kare galeri${ACILIS ? " + logo açılışı" : ""})`);
