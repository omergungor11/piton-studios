// Satır 02 üçlü setler: uclu.html'deki her .post karesini 1080×1440 PNG olarak çeker.
// Kullanım: node satir-02/uclu-render.mjs → satir-02/out/uclu-<sektör>-{1,2,3}.png + uclu-onizleme.jpg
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
await page.goto(`${server.base}/uclu.html`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const broken = await page.$$eval("img", (a) => a.filter((i) => !i.naturalWidth).map((i) => i.getAttribute("src")));
if (broken.length) { console.error("yüklenmeyen görsel:", broken); process.exitCode = 1; }
const ids = [];
for (const el of await page.$$(".post")) {
  const id = await el.getAttribute("data-id");
  await el.screenshot({ path: join(OUT, id + ".png") });
  ids.push(id);
}
await (await page.$("#sets")).screenshot({ path: join(OUT, "uclu-onizleme.jpg"), quality: 82, scale: "css" });
await browser.close(); server.close();
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", join(OUT, "uclu-onizleme.jpg"), "-vf", "scale=1620:-1", join(OUT, "uclu-onizleme-k.jpg")]);
console.log(`✓ ${ids.length} kare`);
