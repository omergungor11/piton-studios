// Satır 02 galeri: galeri.html'deki 3240×1440 tuvali çeker, üç 1080×1440 kareye keser.
// Kullanım: node satir-02/render.mjs   → satir-02/out/galeri-{1,2,3}.png + galeri-onizleme.png
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { chromium } from "../node_modules/playwright-core/index.mjs";
import { ROOT, sunucu } from "./sunucu.mjs";

const OUT = join(ROOT, "out");
const server = await sunucu();
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 3300, height: 1500 } });
await page.goto(`${server.base}/galeri.html`, { waitUntil: "networkidle" });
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
