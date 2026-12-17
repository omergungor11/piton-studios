#!/usr/bin/env node
// Video render hattı: şablon HTML'ini kare kare ekran görüntüsüne çevirir, ffmpeg ile mp4 yapar.
//
//   node video/render-video.mjs video/posts/x.json [--format story|feed45]
//   node video/render-video.mjs video/posts/*.json            → gönderideki tüm formatlar
//   --limit 2 --fps 10                                        → kısa deneme (<format>-test.mp4, kontrol yok)
//   --shot 1,4.5,11                                           → yalnız bu saniyelerin kareleri: out/<id>/shot-<format>-<t>.jpg
//
// Çıktı: video/out/<id>/<format>.mp4, poster.jpg (son kare), still-N.jpg, report.json + out/manifest.js (önizleme sayfası).
// Kontroller (runtime/checks.js) şablonun seçilmiş zamanlarında koşar; hata varsa render edilmez, çıkış kodu 1.
// 30 fps, libx264 crf 18, yuv420p, +faststart. Geçici kareler iş bitince silinir.
import { createServer } from "node:http";
import { readFile, writeFile, mkdir, rm, copyFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const videoDir = path.dirname(fileURLToPath(import.meta.url));
const kitDir = path.resolve(videoDir, "..");
const publicDir = path.resolve(kitDir, "../../../public");
const outDir = path.join(videoDir, "out");
const { FORMATS } = await import(path.join(kitDir, "runtime/formats.js"));

const args = process.argv.slice(2);
const flag = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? dflt : args[i + 1];
};
const posts = args.filter((a, i) => a.endsWith(".json") && !args[i - 1]?.startsWith("--"));
if (!posts.length) {
  console.error("Kullanım: node video/render-video.mjs video/posts/x.json [--format story|feed45] [--limit sn] [--fps n]");
  process.exit(2);
}
const fps = Number(flag("fps", 30));
const limit = flag("limit") ? Number(flag("limit")) : null;
const onlyFormat = flag("format");
const shots = flag("shot") ? flag("shot").split(",").map(Number) : null;
const ffmpeg = existsSync("/opt/homebrew/bin/ffmpeg") ? "/opt/homebrew/bin/ffmpeg" : "ffmpeg";

const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg" };
function serve() {
  const server = createServer(async (req, res) => {
    const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const [root, rel] = url.startsWith("/kit/") ? [kitDir, url.slice(5)] : url.startsWith("/assets/") ? [publicDir, url.slice(1)] : [null, null];
    const file = root && path.resolve(root, rel);
    if (!file || !file.startsWith(root) || !existsSync(file)) return res.writeHead(404).end("yok");
    res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream" });
    res.end(await readFile(file));
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)));
}

async function launch() {
  const { chromium } = await import(path.join(kitDir, "node_modules/playwright-core/index.mjs"));
  try {
    return await chromium.launch({ channel: "chrome", headless: true });
  } catch {
    return await chromium.launch({ headless: true });
  }
}

async function updateManifest(entry) {
  const file = path.join(outDir, "manifest.js");
  let list = [];
  if (existsSync(file)) {
    try {
      list = JSON.parse((await readFile(file, "utf8")).replace(/^window\.VIDEOS = /, "").replace(/;\s*$/, ""));
    } catch { /* bozuksa sıfırdan */ }
  }
  list = list.filter((e) => !(e.id === entry.id && e.format === entry.format));
  list.push(entry);
  await writeFile(file, `window.VIDEOS = ${JSON.stringify(list, null, 1)};\n`);
}

async function renderFormat(browser, base, postFile, post, formatKey) {
  const format = FORMATS[formatKey];
  const dir = path.join(outDir, post.id);
  const tmp = path.join(dir, `.frames-${formatKey}`);
  await mkdir(dir, { recursive: true });
  const page = await browser.newPage({ viewport: { width: format.width, height: format.height } });
  try {
    await page.goto(`${base}/kit/video/frame.html?post=${encodeURIComponent(postFile)}&format=${formatKey}`);
    await page.waitForFunction(() => window.READY || window.FATAL, null, { timeout: 30000 });
    const fatal = await page.evaluate(() => window.FATAL);
    if (fatal) throw new Error(`${post.id} [${formatKey}]: ${fatal}`);
    const { duration, tpl } = await page.evaluate(() => ({ duration: window.DURATION, tpl: window.TEMPLATE }));
    const seconds = limit ? Math.min(limit, duration) : duration;
    const total = Math.round(seconds * fps);

    if (shots) {
      for (const t of shots) {
        await page.evaluate((x) => window.renderAt(x), t);
        await page.screenshot({ path: path.join(dir, `shot-${formatKey}-${t}.jpg`), type: "jpeg", quality: 90 });
      }
      return { ok: true };
    }

    // 1) Okunabilirlik kontrolü
    const checks = [];
    if (!limit) {
      for (const t of tpl.checkTimes) {
        const issues = await page.evaluate((x) => window.checkAt(x), t);
        checks.push({ t, issues });
      }
    }
    const errors = checks.flatMap((c) => c.issues).filter((i) => i.level === "error");
    const warns = checks.flatMap((c) => c.issues).filter((i) => i.level === "warn");
    await writeFile(path.join(dir, `report-${formatKey}.json`), JSON.stringify({ format: formatKey, checks }, null, 2));
    console.log(`${errors.length ? "✗" : "✓"} ${post.id} [${formatKey}] kontrol: ${errors.length} hata, ${warns.length} uyarı`);
    for (const c of checks) for (const i of c.issues) console.log(`    t=${c.t}s ${i.level} ${i.rule}: ${i.detail} "${i.text}"`);
    if (errors.length) return { ok: false };

    // 2) Kareler
    await rm(tmp, { recursive: true, force: true });
    await mkdir(tmp, { recursive: true });
    const stillIdx = new Map((tpl.stills || []).map((t, n) => [Math.min(total - 1, Math.round(t * fps)), n + 1]));
    for (let f = 0; f < total; f += 1) {
      await page.evaluate((t) => window.renderAt(t), f / fps);
      const file = path.join(tmp, `f-${String(f).padStart(5, "0")}.jpg`);
      await page.screenshot({ path: file, type: "jpeg", quality: 95 });
      if (!limit && stillIdx.has(f)) await copyFile(file, path.join(dir, `${formatKey}-still-${stillIdx.get(f)}.jpg`));
      if (f % (fps * 3) === 0) console.log(`  ${formatKey}: ${(f / fps).toFixed(0)}s / ${seconds}s`);
    }
    // Poster/kapak: son kare (şablonlar son karede başlık + marka içerir). Reel kapağı güvenli alanı story ile aynı.
    if (!limit) {
      await page.evaluate((t) => window.renderAt(t), duration);
      await page.screenshot({ path: path.join(dir, `${formatKey}-poster.jpg`), type: "jpeg", quality: 92 });
    }

    // 3) mp4
    const name = limit ? `${formatKey}-test.mp4` : `${formatKey}.mp4`;
    const video = path.join(dir, name);
    execFileSync(ffmpeg, [
      "-y", "-loglevel", "error", "-framerate", String(fps), "-i", path.join(tmp, "f-%05d.jpg"),
      "-vf", "scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p",
      "-c:v", "libx264", "-preset", "slow", "-crf", "18",
      "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
      "-movflags", "+faststart", video,
    ]);
    console.log(`  → ${path.relative(process.cwd(), video)} (${seconds} sn, ${fps} fps)`);
    if (!limit) {
      await updateManifest({
        id: post.id, template: post.template, format: formatKey, width: format.width, height: format.height, duration,
        mp4: `out/${post.id}/${name}`, poster: `out/${post.id}/${formatKey}-poster.jpg`,
        stills: (tpl.stills || []).map((_, n) => `out/${post.id}/${formatKey}-still-${n + 1}.jpg`),
        errors: errors.length, warns: warns.length, caption: post.caption || "",
      });
    }
    return { ok: true };
  } finally {
    await rm(tmp, { recursive: true, force: true });
    await page.close();
  }
}

const server = await serve();
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await launch();
let failed = false;
try {
  for (const file of posts) {
    const abs = path.resolve(file);
    const post = JSON.parse(await readFile(abs, "utf8"));
    const rel = path.relative(kitDir, abs);
    const formats = onlyFormat ? [onlyFormat] : post.formats || ["story"];
    for (const formatKey of formats) {
      if (!FORMATS[formatKey]) throw new Error(`Bilinmeyen format: ${formatKey}`);
      const r = await renderFormat(browser, base, rel, post, formatKey);
      if (!r.ok) failed = true;
    }
  }
} catch (err) {
  console.error(err.message);
  failed = true;
} finally {
  await browser.close();
  server.close();
}
process.exit(failed ? 1 : 0);
