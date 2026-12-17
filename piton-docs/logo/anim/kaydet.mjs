// Logo açılışını kare kare kaydedip MP4 yapar.
// node anim/kaydet.mjs --mode 2d --w 1080 --h 1350 --lockup 1 --fps 60 --out anim/cikti/acilis-2d-feed.mp4
// (logo/ sunucusu 127.0.0.1:4519'da açık olmalı)
import { chromium } from "../../social-production/kit-v2/node_modules/playwright-core/index.mjs";
import { mkdirSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";
const a = Object.fromEntries(process.argv.slice(2).reduce((r, v, i, arr) => (v.startsWith("--") && r.push([v.slice(2), arr[i + 1]]), r), []));
const mode = a.mode || "2d", w = +(a.w || 1080), h = +(a.h || 1350), fps = +(a.fps || 60), lockup = a.lockup ?? "1";
const out = resolve(a.out || `anim/cikti/acilis-${mode}-${w}x${h}.mp4`), tmp = out.replace(/\.mp4$/, "-kareler");
rmSync(tmp, { recursive: true, force: true }); mkdirSync(tmp, { recursive: true }); mkdirSync(dirname(out), { recursive: true });
const b = await chromium.launch({ channel: "chrome", args: ["--use-angle=metal"] });
const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
const errs = []; p.on("pageerror", (e) => errs.push(e.message));
await p.goto(`http://127.0.0.1:4519/anim/anim.html?mode=${mode}&w=${w}&h=${h}&lockup=${lockup}`);
await p.waitForFunction(() => window.__ready, null, { timeout: 60000 });
const dur = await p.evaluate(() => window.DURATION), n = Math.round(dur * fps);
for (let i = 0; i <= n; i++) {
  await p.evaluate((t) => window.frame(t), i / fps);
  await p.screenshot({ path: `${tmp}/f${String(i).padStart(4, "0")}.png`, clip: { x: 0, y: 0, width: w, height: h } });
}
await b.close();
if (errs.length) console.log("hatalar", errs);
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", `${tmp}/f%04d.png`, "-c:v", "libx264", "-preset", "slow", "-crf", "14", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out]);
rmSync(tmp, { recursive: true, force: true });
console.log(out, n + 1, "kare");
