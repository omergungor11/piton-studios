#!/usr/bin/env node
// Tek render hattı: eski 11 ayrı render-*.cjs script'inin yerine.
//
//   node render.mjs posts/ornek-proje.json                 → gönderinin formatları × layout
//   node render.mjs posts/x.json --layout kadraj --format story
//   node render.mjs posts/*.json --all-layouts             → yön karşılaştırması
//   node render.mjs rows/satir-01.json                     → satırın 3 gönderisi + satır önizlemesi
//   node render.mjs --serve                                → tarayıcıda canlı önizleme
//
// Çıktı: out/<id>/<layout>/<format>/NN.png + NN.jpg, report.json, out/<id>/index.html (temas sayfası).
// Kontrol hatası (font küçük, kontrast, güvenli alan, taşma, görsel yok) varsa çıkış kodu 1.
import { createServer } from "node:http";
import { readFile, mkdir, writeFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { FORMATS } from "./runtime/formats.js";

const kitDir = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(kitDir, "../../../public");
const outDir = path.join(kitDir, "out");

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? undefined : args[i + 1];
};
const has = (name) => args.includes(`--${name}`);
const postFiles = args.filter((a, i) => a.endsWith(".json") && !args[i - 1]?.startsWith("--"));

// ---- statik sunucu: /kit/* → kit dizini, /assets/* → sitenin public/assets'i (salt okunur)
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".ttf": "font/ttf" };
function serve(port = 0) {
  const server = createServer(async (req, res) => {
    const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const [root, rel] = url.startsWith("/kit/") ? [kitDir, url.slice(5)] : url.startsWith("/assets/") ? [publicDir, url.slice(1)] : [null, null];
    const file = root && path.resolve(root, rel);
    if (!file || !file.startsWith(root) || !existsSync(file)) {
      res.writeHead(404).end("yok");
      return;
    }
    res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream" });
    res.end(await readFile(file));
  });
  return new Promise((resolve) => server.listen(port, "127.0.0.1", () => resolve(server)));
}

async function launch() {
  const { chromium } = await import("playwright-core");
  // Sistem Chrome'u: ayrı tarayıcı indirmeye gerek yok.
  try {
    return await chromium.launch({ channel: "chrome", headless: true });
  } catch {
    return await chromium.launch({ headless: true });
  }
}

async function renderOne(browser, base, postFile, layout, formatKey) {
  const format = FORMATS[formatKey];
  const page = await browser.newPage({ viewport: { width: format.width + 80, height: format.height + 80 } });
  const url = `${base}/kit/runtime/kit.html?post=${encodeURIComponent(postFile)}&layout=${layout}&format=${formatKey}`;
  await page.goto(url);
  await page.waitForFunction(() => window.__KIT__, null, { timeout: 30000 });
  const kit = await page.evaluate(() => window.__KIT__);
  if (kit.fatal) throw new Error(`${postFile} [${layout}/${formatKey}]: ${kit.fatal}`);

  const dir = path.join(outDir, kit.post.id, layout, formatKey);
  await mkdir(dir, { recursive: true });
  const frames = page.locator(".frame");
  const files = [];
  for (let i = 0; i < (await frames.count()); i += 1) {
    const name = String(i + 1).padStart(2, "0");
    const png = await frames.nth(i).screenshot({ type: "png", animations: "disabled" });
    await writeFile(path.join(dir, `${name}.png`), png);
    await frames.nth(i).screenshot({ path: path.join(dir, `${name}.jpg`), type: "jpeg", quality: 92, animations: "disabled" });
    files.push(`${layout}/${formatKey}/${name}.jpg`);
  }
  await page.close();
  return { post: kit.post, layout, format: formatKey, files, issues: kit.issues };
}

// Temas sayfası: gönderi × yerleşim × format; feed için 3:4 ızgara kırpması simülasyonu.
function contactSheet(post, results) {
  const blocks = results
    .map((r) => {
      const fmt = FORMATS[r.format];
      const errs = r.issues.flat().filter((x) => x.level === "error").length;
      const warns = r.issues.flat().filter((x) => x.level === "warn").length;
      const imgs = r.files
        .map((f, i) => {
          const list = r.issues[i].map((x) => `<li class="${x.level}">${x.rule}: ${x.detail} <i>${x.text}</i></li>`).join("");
          return `<figure><img src="${f}" style="aspect-ratio:${fmt.width}/${fmt.height}"><figcaption>${String(i + 1).padStart(2, "0")}</figcaption>${list ? `<ul>${list}</ul>` : ""}</figure>`;
        })
        .join("");
      const grid = r.format.startsWith("feed") || r.format === "square" || r.format === "reel"
        ? `<div class="grid">${r.files.slice(0, 1).map((f) => `<div class="cell"><img src="${f}"></div>`).join("")}<p>Profil ızgarası (3:4 kırpma)</p></div>`
        : "";
      return `<section><h2>${r.layout} · ${fmt.label} <span class="${errs ? "bad" : "ok"}">${errs} hata · ${warns} uyarı</span></h2><div class="row">${imgs}${grid}</div></section>`;
    })
    .join("");
  return `<!doctype html><html lang="tr"><meta charset="utf-8"><title>${post.id}</title>
<style>body{background:#151515;color:#eee;font:15px/1.4 -apple-system,sans-serif;margin:32px}h1{font-size:22px}h2{font-size:16px;margin:28px 0 10px}
.row{display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start}figure{width:280px}figure img{width:100%;display:block;border-radius:4px}
figcaption{opacity:.6;margin-top:4px}ul{margin:6px 0 0 16px;font-size:12px}li.error{color:#ff7a70}li.warn{color:#e8c15a}i{opacity:.6}
.ok{color:#5ad68a;font-weight:400}.bad{color:#ff7a70;font-weight:400}.grid{width:200px}.cell{aspect-ratio:3/4;overflow:hidden;border-radius:2px}
.cell img{width:100%;height:100%;object-fit:cover}.grid p{opacity:.6;font-size:12px;margin-top:4px}pre{white-space:pre-wrap;opacity:.8}</style>
<h1>${post.id}</h1>${post.caption ? `<pre>${post.caption}</pre>` : ""}${blocks}</html>`;
}

// Satır sayfası: profil ızgarası (3:4 kırpma), her gönderinin sayfaları, yükleme sırası, metinler.
function rowSheet(row, rendered) {
  const esc = (t = "") => String(t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  const cover = ({ post, results }) => `../${post.id}/${results.find((r) => r.format === "feed45")?.files[0] ?? results[0].files[0]}`;
  const grid = rendered.map((r) => `<div class="cell"><img src="${cover(r)}"></div>`).join("");
  const upload = [...rendered].reverse().map(({ post }, i) => `<li><b>${i + 1}.</b> ${esc(post.row?.label || post.id)} <span>(${post.slides.length} sayfa)</span></li>`).join("");
  const posts = rendered
    .map(({ post, results }) => {
      const strips = results
        .map((r) => `<div class="strip ${r.format === "feed45" ? "" : "tall"}"><h4>${FORMATS[r.format].label}</h4><div>${r.files.map((f) => `<img src="../${post.id}/${f}">`).join("")}</div></div>`)
        .join("");
      const alts = (post.alt || []).map((a, i) => `<li>${i + 1}. ${esc(a)}</li>`).join("");
      return `<section><h2>${post.row ? `${post.row.index}/${post.row.of} · ${esc(post.row.label)}` : ""} <small>${esc(post.id)}</small></h2>${strips}
        <div class="meta"><div><h4>Gönderi metni</h4><pre>${esc(post.caption)}</pre></div><div><h4>Alt metin</h4><ol>${alts}</ol></div></div></section>`;
    })
    .join("");
  return `<!doctype html><html lang="tr"><meta charset="utf-8"><title>${esc(row.name)}</title>
<style>body{background:#121212;color:#eee;font:15px/1.45 -apple-system,sans-serif;margin:32px auto;max-width:1300px;padding:0 24px}
h1{font-size:26px}h2{font-size:18px;margin:40px 0 12px}h2 small{opacity:.5;font-weight:400}h4{font-size:12px;opacity:.6;text-transform:uppercase;letter-spacing:.06em;margin:12px 0 6px}
.top{display:grid;grid-template-columns:420px 1fr;gap:32px;align-items:start;margin-top:16px}
.phone{background:#000;border-radius:28px;padding:18px 0;border:1px solid #333}.phone p{padding:0 14px 10px;opacity:.7;font-size:13px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2px}.cell{aspect-ratio:3/4;overflow:hidden}.cell img{width:100%;height:100%;object-fit:cover;display:block}
ol,ul{padding-left:18px}li span{opacity:.6}.strip>div{display:flex;gap:10px;overflow-x:auto}.strip img{height:360px;border-radius:6px}.strip.tall img{height:420px}
.meta{display:grid;grid-template-columns:1fr 1fr;gap:24px}pre{white-space:pre-wrap;font:inherit;background:#1b1b1d;padding:12px;border-radius:8px}</style>
<h1>${esc(row.name)}</h1><p style="opacity:.7">${esc(row.story || "")}</p>
<div class="top"><div class="phone"><p>Profilde (en yeni solda)</p><div class="grid">${grid}</div></div>
<div><h4>Yükleme sırası (sağdan sola, 5 dk arayla)</h4><ol>${upload}</ol><p style="opacity:.7">Carousel sayfaları kendi içinde 01'den sona sırayla yüklenir. Satır tamamlanmadan başka gönderi paylaşılmaz.</p></div></div>
${posts}</html>`;
}

async function main() {
  const server = await serve(has("serve") ? Number(flag("port") || 4317) : 0);
  const base = `http://127.0.0.1:${server.address().port}`;
  if (has("serve")) {
    const first = postFiles[0] || "posts/ornek-proje.json";
    console.log(`Önizleme: ${base}/kit/runtime/kit.html?post=${first}&layout=piton&format=feed45&guides=1`);
    return;
  }
  const files = postFiles.length ? postFiles : (await readdir(path.join(kitDir, "posts"))).filter((f) => f.endsWith(".json")).map((f) => `posts/${f}`);
  const allLayouts = (await readdir(path.join(kitDir, "layouts"))).filter((f) => f.endsWith(".js")).map((f) => f.replace(/\.js$/, ""));

  const browser = await launch();
  let errors = 0;
  try {
    const renderPost = async (file) => {
      const post = JSON.parse(await readFile(path.join(kitDir, file), "utf8"));
      const layouts = has("all-layouts") ? allLayouts : [flag("layout") || post.layout || "piton"];
      const formats = flag("format") ? [flag("format")] : post.formats || ["feed45"];
      const results = [];
      for (const layout of layouts) for (const fmt of formats) results.push(await renderOne(browser, base, file, layout, fmt));
      await writeFile(path.join(outDir, post.id, "report.json"), JSON.stringify(results.map(({ post: _p, ...r }) => r), null, 2));
      await writeFile(path.join(outDir, post.id, "index.html"), contactSheet(post, results));
      for (const r of results) {
        const errs = r.issues.flat().filter((x) => x.level === "error");
        errors += errs.length;
        console.log(`${errs.length ? "✗" : "✓"} ${post.id} ${r.layout}/${r.format} — ${r.files.length} slayt${errs.length ? `, ${errs.length} hata` : ""}`);
        for (const e of errs) console.log(`    ${e.rule}: ${e.detail} «${e.text}»`);
      }
      return { post, results };
    };

    for (const file of files) {
      const json = JSON.parse(await readFile(path.join(kitDir, file), "utf8"));
      if (Array.isArray(json.posts)) {
        // Satır dosyası: gönderiler profil sırasıyla (soldan sağa) listelenir.
        const rendered = [];
        for (const f of json.posts) rendered.push(await renderPost(f));
        await mkdir(path.join(outDir, json.id), { recursive: true });
        await writeFile(path.join(outDir, json.id, "index.html"), rowSheet(json, rendered));
        console.log(`  → out/${json.id}/index.html (satır)`);
      } else {
        const { post } = await renderPost(file);
        console.log(`  → out/${post.id}/index.html`);
      }
    }
  } finally {
    await browser.close();
    server.close();
  }
  process.exitCode = errors ? 1 : 0;
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
