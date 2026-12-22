// site-v2'nin WebGL sahnesini sanal saatle kare kare kaydeder (takılmasız, sabit fps).
// Kullanım: node video/kaydet.mjs --out <dir> [--w 1080 --h 1350 --dpr 2 --fps 30 --warm 4000 --dur 6 --wheel "t:delta,..."]
//   --warm: kayda başlamadan önce sahnenin ilerletileceği süre (ms, sanal)
//   --wheel: kayıt sırasında tekerlek olayları, "saniye:piksel" listesi (ör. "0.2:300,0.8:-300")
// Not: localhost:3201'de site-v2 (piton-v2/solv) dev sunucusu çalışıyor olmalı. Site koduna dokunmaz.
import { mkdir } from "node:fs/promises";
import { chromium } from "../../node_modules/playwright-core/index.mjs";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const out = arg("out"); if (!out) throw new Error("--out gerekli");
const W = +arg("w", 1080), H = +arg("h", 1350), DPR = +arg("dpr", 2), FPS = +arg("fps", 30);
const WARM = +arg("warm", 4000), DUR = +arg("dur", 6), URL = arg("url", "http://localhost:3201/");
const wheel = (arg("wheel", "") || "").split(",").filter(Boolean).map((s) => s.split(":").map(Number));
await mkdir(out, { recursive: true });

const clock = () => {
  let now = 0; const D0 = Date.now(); const q = new Map(); let id = 0;
  performance.now = () => now;
  Date.now = () => D0 + now;
  window.requestAnimationFrame = (cb) => { q.set(++id, cb); return id; };
  window.cancelAnimationFrame = (i) => q.delete(i);
  window.__step = (ms) => { now += ms; const cbs = [...q.values()]; q.clear(); for (const cb of cbs) { try { cb(now); } catch (e) { console.error(e); } } };
};

const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: DPR });
await p.addInitScript(clock);
await p.goto(URL, { waitUntil: "networkidle", timeout: 60000 });
await p.addStyleTag({ content: `body *:not(canvas){ visibility:hidden !important } canvas{ visibility:visible !important }` });
await p.mouse.move(W / 2, H / 2);
const dt = 1000 / FPS;
for (let t = 0; t < WARM; t += dt) await p.evaluate((d) => window.__step(d), dt);
const frames = Math.round(DUR * FPS);
let wi = 0;
for (let f = 0; f < frames; f++) {
  const sec = f / FPS;
  while (wi < wheel.length && wheel[wi][0] <= sec) { await p.mouse.wheel(0, wheel[wi][1]); wi++; }
  await p.evaluate((d) => window.__step(d), dt);
  await p.screenshot({ path: `${out}/f${String(f).padStart(4, "0")}.jpg`, type: "jpeg", quality: 95 });
}
await b.close();
console.log(`${frames} kare → ${out}`);
