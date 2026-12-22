// Canlı siteyi gerçek zamanlı gezip kaydeder: mockup içine oturtulacak "site gezme" videosu.
// Kareler Chrome ekran yayınından (CDP screencast) zaman damgasıyla alınır, ffmpeg sabit 30 fps mp4'e çevirir.
// Kullanım (kit-v2 içinden): node hareket/site-kayit.mjs <ad> [--mobil]
//   Senaryo: hareket/senaryo/<ad>.mjs → export const url; export default async (page, y) => { … }   (y = yardımcılar)
// Çıktı: hareket/out/kayit-<ad>[-m].mp4
import { mkdir, rm, writeFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { chromium } from "../node_modules/playwright-core/index.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ad = process.argv[2], MOBIL = process.argv.includes("--mobil");
if (!ad) { console.error("kullanım: node hareket/site-kayit.mjs <ad> [--mobil]"); process.exit(2); }
const sen = await import(`./senaryo/${ad}.mjs`);
// Masaüstü 1440×980: MacBook mockup'ının ekran kutusu 16:10'dan dik (≈1,47); 900 ile çekilince yanlardan kırpılıyor.
// Mobil 500×1081: iPhone mockup'ının ekran oranı (0,4626). Telefon öykünmesi (isMobile) açılmaz: ekran yayını o kipte
// pencereyi 500 px'in altına indiremiyor ve kareyi yanlış boyutta veriyor; dar pencere sitelerin mobil düzenini zaten açıyor.
// Senaryo `export const masaustu = [g, y]` verirse masaüstü penceresi o olur (ör. FurCRM 1100×748: yazı gönderide okunsun).
const W = MOBIL ? 500 : (sen.masaustu?.[0] ?? 1440), H = MOBIL ? 1081 : (sen.masaustu?.[1] ?? 980), DSF = MOBIL ? 2 : 1;
const TMP = join(HERE, "out", `kayit-${ad}${MOBIL ? "-m" : ""}-kare`);
await rm(TMP, { recursive: true, force: true }); await mkdir(TMP, { recursive: true });

const browser = await chromium.launch({ channel: "chrome", args: sen.gpu === false ? [] : ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] }); // senaryo `export const gpu = false` derse GPU kapalı: düz arayüzlerde GPU açıkken ekran yayını yırtık kare veriyor (FurCRM) // GPU açık: WebGL siteler yazılım çiziminde çok yavaş kalıyor
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: DSF });
await page.goto(sen.url, { waitUntil: "networkidle", timeout: 90000 });
await page.waitForTimeout(2500);

const cdp = await page.context().newCDPSession(page);
// Ekran yayını başsız pencerede en çok ~994 px yükseklik veriyor; mobil sayfa 0,9 ölçekle çizilir ki 1081 px'lik sayfa sığsın (kare 450×973).
if (MOBIL) await cdp.send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false, scale: 0.9 });
const frames = []; let yaz = Promise.resolve();
cdp.on("Page.screencastFrame", (f) => {
  const p = join(TMP, `k-${String(frames.length).padStart(5, "0")}.jpg`);
  frames.push([p, f.metadata.timestamp]);
  yaz = yaz.then(() => writeFile(p, Buffer.from(f.data, "base64")));
  cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
});
await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: W * DSF, maxHeight: H * DSF, everyNthFrame: 1 });

const bekle = (ms) => page.waitForTimeout(ms), ease = (x) => x * x * (3 - 2 * x);
let mx = W / 2, my = H / 2;
const y = {
  W, H, MOBIL, bekle,
  // fareyi yumuşakça taşır
  git: async (x, yy, ms = 700) => { const x0 = mx, y0 = my, t0 = Date.now(); for (let k = 0; k < 1;) { k = Math.min(1, (Date.now() - t0) / ms); const e = ease(k); mx = x0 + (x - x0) * e; my = y0 + (yy - y0) * e; await page.mouse.move(mx, my); await bekle(12); } },
  tikla: async () => { await page.mouse.click(mx, my); },
  // px kadar aşağı, ms sürede (duvar saatine göre; sayfa ağır olsa da süre tutar), yumuşak hızlanıp yavaşlayarak kaydırır
  kaydir: async (px, ms) => { const t0 = Date.now(); let prev = 0; for (let k = 0; k < 1;) { k = Math.min(1, (Date.now() - t0) / ms); const v = ease(k) * px; await page.mouse.wheel(0, v - prev); prev = v; await bekle(12); } },
};
await page.mouse.move(mx, my);
await sen.default(page, y);
await bekle(400);
await cdp.send("Page.stopScreencast"); await yaz; await browser.close();

// zaman damgalarından concat listesi → sabit 30 fps
const liste = frames.map(([p, t], i) => `file '${p}'\nduration ${Math.max(0.001, (frames[i + 1]?.[1] ?? t + 0.033) - t).toFixed(4)}`).join("\n") + `\nfile '${frames.at(-1)[0]}'\n`;
await writeFile(join(TMP, "liste.txt"), liste);
const out = join(HERE, "out", `kayit-${ad}${MOBIL ? "-m" : ""}.mp4`);
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", join(TMP, "liste.txt"), "-vf", (MOBIL ? "crop=450:972:0:0," : "") + "fps=30,scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-crf", "14", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out]);
await rm(TMP, { recursive: true, force: true });
console.log(`✓ ${frames.length} kare, ${(frames.at(-1)[1] - frames[0][1]).toFixed(1)} sn → ${out}`);
