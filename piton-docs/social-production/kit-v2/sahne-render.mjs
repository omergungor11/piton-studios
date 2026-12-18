// Sahne dili ortak render + denetim (satir-01-v2/render.mjs ile aynı denetimler; kit-v2 kökünden servis eder).
// Kullanım (kit-v2 içinden): node sahne-render.mjs satir-03/posts/1-x.html [aynı satırdan başka dosyalar]
// Her .post[data-id] → <satır>/out/<data-id>.png (1080 genişlik). Denetimler:
//   font ≥ 20 px, metin güvenli alanda, metinler çakışmıyor, görseller yüklü,
//   ve metnin ALTINDAKİ gerçek piksellere karşı kontrast (metin gizlenip çekilen kareden ölçülür).
// Hata varsa çıkış kodu 1.
import { createServer } from "node:http";
import { readFile, readdir, mkdir, writeFile } from "node:fs/promises";
import { extname, join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "./node_modules/playwright-core/index.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url)); // kit-v2 kökü
if (!process.argv[2]) { console.error("kullanım: node sahne-render.mjs <satır>/posts/<ad>.html ..."); process.exit(2); }
const OUT = join(ROOT, process.argv[2].split("/posts/")[0], "out"); // çıktı: <satır>/out
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".woff2": "font/woff2",
  ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml" };

const server = createServer(async (req, res) => {
  try {
    const p = resolve(ROOT, "." + decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (!p.startsWith(ROOT)) throw 0;
    const body = await readFile(p);
    res.writeHead(200, { "content-type": TYPES[extname(p)] || "application/octet-stream" }); res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

let files = process.argv.slice(2);
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 2000 }, deviceScaleFactor: 1 });
const jsErrors = []; page.on("pageerror", (e) => jsErrors.push(e.message));
let errorCount = 0;
const report = JSON.parse(await readFile(join(OUT, "report.json"), "utf8").catch(() => "{}")); // diğer gönderilerin sonuçları korunur

for (const file of files) {
  jsErrors.length = 0;
  await page.goto(`${base}/${file}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  const ids = await page.$$eval(".post", (els) => els.map((e) => e.dataset.id));
  for (const id of ids) {
    const sel = `.post[data-id="${id}"]`;
    const el = await page.$(sel);
    await el.screenshot({ path: join(OUT, `${id}.png`) });

    // Geometri denetimleri
    const geo = await page.$eval(sel, (post) => {
      const issues = [];
      const story = post.classList.contains("story");
      const W = post.offsetWidth, H = post.offsetHeight;
      const safe = story ? { l: 72, r: W - 72, t: 270, b: H - 672 } : { l: 98, r: W - 98, t: 64, b: H - 64 };
      const P = post.getBoundingClientRect();
      if (W !== 1080 || H !== (story ? 1920 : 1350)) issues.push(`boyut ${W}×${H}`);
      for (const img of post.querySelectorAll("img")) if (!img.complete || !img.naturalWidth) issues.push(`görsel yüklenmedi: ${img.getAttribute("src")}`);
      const leaves = [...post.querySelectorAll("*")].filter((e) =>
        [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && getComputedStyle(e).visibility !== "hidden" && e.getClientRects().length);
      const boxes = [];
      for (const e of leaves) {
        const cs = getComputedStyle(e);
        const fs = parseFloat(cs.fontSize);
        const label = (e.textContent.trim().slice(0, 28) || e.tagName);
        if (fs < 20) issues.push(`küçük font ${fs}px: "${label}"`);
        const range = document.createRange(); range.selectNodeContents(e);
        for (const r of range.getClientRects()) {
          if (r.width < 1 || r.height < 1) continue;
          const b = { l: r.left - P.left, r: r.right - P.left, t: r.top - P.top, b: r.bottom - P.top };
          // satır kutusunun yazı gövdesi (line-height boşluğu hariç) güvenli alanda olmalı
          const pad = Math.max(0, (b.b - b.t - fs) / 2);
          if (b.l < safe.l - 1 || b.r > safe.r + 1 || b.t + pad < safe.t - 1 || b.b - pad > safe.b + 1)
            { issues.push(`güvenli alan dışı: "${label}" (${Math.round(b.l)},${Math.round(b.t)})`); break; }
          boxes.push({ e, ...b, label });
        }
      }
      for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i], c = boxes[j];
        if (a.e === c.e || a.e.contains(c.e) || c.e.contains(a.e)) continue;
        const ox = Math.min(a.r, c.r) - Math.max(a.l, c.l), oy = Math.min(a.b, c.b) - Math.max(a.t, c.t);
        if (ox > 4 && oy > 4) issues.push(`çakışma: "${a.label}" × "${c.label}"`);
      }
      return [...new Set(issues)];
    });

    // Kontrast: metni gizle, altındaki gerçek pikselleri çek, her metin kutusunda ölç
    await page.$eval(sel, (post) => {
      post.querySelectorAll("*").forEach((e) => {
        if ([...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) { e.dataset.kHide = e.style.color; e.style.color = "transparent"; }
      });
    });
    const bg = (await el.screenshot()).toString("base64");
    const contrast = await page.$eval(sel, async (post, bg) => {
      const img = new Image(); img.src = "data:image/png;base64," + bg; await img.decode();
      const cv = document.createElement("canvas"); cv.width = img.width; cv.height = img.height;
      const cx = cv.getContext("2d"); cx.drawImage(img, 0, 0);
      const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
      const L = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
      const P = post.getBoundingClientRect(); const out = [];
      post.querySelectorAll("[data-k-hide]").forEach((e) => { e.style.color = e.dataset.kHide; delete e.dataset.kHide; });
      for (const e of post.querySelectorAll("*")) {
        if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
        const cs = getComputedStyle(e); const fs = parseFloat(cs.fontSize); const fw = parseInt(cs.fontWeight);
        const m = cs.color.match(/[\d.]+/g).map(Number); const [tr, tg, tb] = m; const ta = m[3] ?? 1;
        const range = document.createRange(); range.selectNodeContents(e);
        let worst = 99;
        for (const r of range.getClientRects()) {
          const x = Math.max(0, Math.round(r.left - P.left)), y = Math.max(0, Math.round(r.top - P.top));
          const w = Math.min(cv.width - x, Math.round(r.width)), h = Math.min(cv.height - y, Math.round(r.height));
          if (w < 2 || h < 2) continue;
          const d = cx.getImageData(x, y, w, h).data; const lums = [];
          for (let i = 0; i < d.length; i += 16) lums.push([L(d[i], d[i + 1], d[i + 2]), d[i], d[i + 1], d[i + 2]]);
          lums.sort((a, b) => a[0] - b[0]);
          const p = lums[Math.floor(lums.length * 0.9)]; // arka planın parlak ucu
          const cr = tr * ta + p[1] * (1 - ta), cg = tg * ta + p[2] * (1 - ta), cb = tb * ta + p[3] * (1 - ta);
          const l1 = L(cr, cg, cb), l2 = p[0];
          worst = Math.min(worst, (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05));
        }
        const large = fs >= 44 || (fs >= 32 && fw >= 600);
        const need = large ? 3 : 4.5;
        if (worst < need) out.push(`kontrast ${worst.toFixed(2)} < ${need}: "${e.textContent.trim().slice(0, 28)}"`);
      }
      return out;
    }, bg);

    const issues = [...geo, ...contrast];
    report[id] = issues; errorCount += issues.length;
    console.log(`${issues.length ? "✗" : "✓"} ${id}${issues.length ? "\n   " + issues.join("\n   ") : ""}`);
  }
  if (jsErrors.length) { console.log(`✗ ${file} JS hatası: ${jsErrors.join("; ")}`); errorCount++; }
}
await writeFile(join(OUT, "report.json"), JSON.stringify(report, null, 2));
await browser.close(); server.close();
console.log(errorCount ? `\n${errorCount} sorun` : "\nTemiz.");
process.exit(errorCount ? 1 : 0);
