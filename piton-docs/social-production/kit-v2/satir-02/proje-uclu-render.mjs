// Satır 02 üçlü setler: proje-uclu.html'deki her .post karesini 1080×1440 PNG olarak çeker.
// Kullanım: node satir-02/proje-uclu-render.mjs → satir-02/out/proje-<slug>-{1,2,3}.png + proje-<slug>-tam.jpg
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
await page.goto(`${server.base}/proje-uclu.html`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const broken = await page.$$eval("img", (a) => a.filter((i) => !i.naturalWidth).map((i) => i.getAttribute("src")));
if (broken.length) { console.error("yüklenmeyen görsel:", broken); process.exitCode = 1; }
const ids = [];
for (const el of await page.$$(".stage")) {
  const id = await el.getAttribute("data-id");
  const full = join(OUT, id + "-tam.png");
  await el.screenshot({ path: full });
  for (let i = 0; i < 3; i++)
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", full, "-vf", `crop=1080:1440:${i * 1080}:0`, join(OUT, `${id}-${i + 1}.png`)]);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", join(OUT, `${id}-1.png`), "-i", join(OUT, `${id}-2.png`), "-i", join(OUT, `${id}-3.png`),
    "-filter_complex", "[0]pad=1086:1440:0:0:white[a];[1]pad=1086:1440:0:0:white[b];[a][b][2]hstack=3,scale=1620:-1", join(OUT, `${id}-onizleme.jpg`)]);
  ids.push(id);
}
await browser.close(); server.close();
console.log(`✓ ${ids.length} proje`);
