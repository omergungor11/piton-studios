// Sabah paneli: Sahne dilindeki tüm satırları ve videoları tek sayfada toplar.
// Kullanım (kit-v2 içinden): node sabah.mjs  → sabah.html (yerel; out/ klasörlerindeki PNG ve mp4'lere bağlanır)
import { readdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ROWS = [
  ["satir-07", "07 · Karar", "Üç \"hangisi?\" sorusu: altyapı, mağaza, uygulama. Her gönderide farklı karşılaştırma grafiği."],
  ["satir-06", "06 · Vaka", "Nexos Investment, Gel Gez Gör, FurCRM (kendi ürünümüz). Sorun → çözüm sistem şemaları."],
  ["satir-05", "05 · Stüdyo", "Tek ekip, altı adım, hizmet haritası. Gölge figürü ve krom işaret sitenin kendi sahnesinden."],
  ["satir-04", "04 · Arama", "SEO'dan GEO'ya: klasik arama ve yapay zekâ cevabı, alıntılanabilir sayfanın anatomisi, beş durak."],
  ["satir-03", "03 · Fiyat", "Fiyat bantları tek eksende, fiyatı belirleyen altı kalem, aylık hizmetlerin ritmi."],
  ["satir-01-v2", "01 · Müşteri yolu", "Önceki oturumdan; karşılaştırma için."],
];
const VIDEOS = {
  "kayip-noktasi": ["Dört kayıp noktası", "Satır 01 · Sorun"], "musteri-yolu": ["Dört adımda müşteri yolu", "Satır 01 · Yöntem"],
  "alti-adim": ["Altı adım", "Satır 05 · Stüdyo"], "arama": ["Cevabın kaynağı olmak", "Satır 04 · Arama"],
  "fiyat": ["Beş paket, tek eksen", "Satır 03 · Fiyat"], "vaka": ["Elle tekliften tek sisteme", "Satır 06 · Vaka"], "karar": ["Hangisi?", "Satır 07 · Karar"],
};

let grid = "", sections = "", nPng = 0, nPost = 0;
for (const [dir, title, note] of ROWS) {
  const out = join(ROOT, dir, "out");
  if (!existsSync(out)) continue;
  const files = (await readdir(out)).filter((f) => !f.startsWith("_") && /-(s[123]|story)\.png$/.test(f)).sort();
  const posts = [...new Set(files.map((f) => f.replace(/-(s[123]|story)\.png$/, "")))];
  if (!posts.length) continue;
  // Profilde soldan sağa 1-2-3 sırası
  grid += posts.map((p) => `<a href="#${dir}"><img loading="lazy" src="${dir}/out/${p}-s1.png" alt=""></a>`).join("");
  let body = "";
  for (const p of posts) {
    nPost++;
    const meta = JSON.parse(await readFile(join(ROOT, dir, "posts", p + ".json"), "utf8").catch(() => "{}"));
    const imgs = ["s1", "s2", "s3", "story"].filter((s) => files.includes(`${p}-${s}.png`));
    nPng += imgs.length;
    body += `<article><h3>${esc(p)}</h3><div class="strip">${imgs.map((s) =>
      `<a class="${s === "story" ? "st" : ""}" href="${dir}/out/${p}-${s}.png" target="_blank"><img loading="lazy" src="${dir}/out/${p}-${s}.png" alt=""></a>`).join("")}</div>
      ${meta.caption ? `<details><summary>Gönderi metni ve alt metinler</summary><p class="cap">${esc(meta.caption).replace(/\n/g, "<br>")}</p>${
        (meta.alt || []).map((a, i) => `<p class="alt"><b>${["s1", "s2", "s3", "story"][i] || i}</b> ${esc(a)}</p>`).join("")}</details>` : ""}</article>`;
  }
  sections += `<section id="${dir}"><h2>${esc(title)}</h2><p class="note">${esc(note)}</p>${body}</section>`;
}

let vids = "";
const vout = join(ROOT, "hareket", "out");
if (existsSync(vout)) {
  const mp4 = (await readdir(vout)).filter((f) => f.endsWith(".mp4")).sort();
  for (const name of [...new Set(mp4.map((f) => f.replace(/-\d+x\d+\.mp4$/, "")))]) {
    const [t, sub] = VIDEOS[name] || [name, ""];
    const fs = mp4.filter((f) => f.startsWith(name + "-"));
    vids += `<article><h3>${esc(t)} <small>${esc(sub)}</small></h3><div class="strip">${fs.map((f) =>
      `<video class="${f.includes("x1920") ? "st" : ""}" src="hareket/out/${f}" controls muted loop playsinline preload="metadata"></video>`).join("")}</div></article>`;
  }
}

// Satır 02 · Portfolyo: galeri (onaylı) + proje gönderisi yönleri (mockup bekliyor)
const g2 = join(ROOT, "satir-02", "out");
const portfoy = existsSync(join(g2, "galeri-1.png")) ? `<section id="satir-02"><h2>02 · Portfolyo</h2>
<p class="note">Galeri onaylı ve hazır: yan yana üç kare tek panorama, yalnız gerçek müşteri işleri. Proje gönderileri (B · Üçlü set, C · Yakın plan) seçildi ama cihaz mockup'ını bekliyor.</p>
<article><h3>Galeri <small>3 kare · 1080×1440 · profilde tek şerit</small></h3><a href="satir-02/out/galeri-tam.png" target="_blank"><img class="wide" loading="lazy" src="satir-02/out/galeri-onizleme.png" alt=""></a></article>
<article><h3>Kayan galeri <small>feed ve story videosu</small></h3><div class="strip"><video src="satir-02/out/galeri-feed.mp4" controls muted loop playsinline preload="metadata"></video><video class="st" src="satir-02/out/galeri-story.mp4" controls muted loop playsinline preload="metadata"></video></div></article>
${existsSync(join(g2, "proje-nexos-investment-onizleme.jpg")) ? `<article><h3>Yeni · Proje üçlüsü <small>bir satır = bir proje · solda metin, ortada mobil, sağda masaüstü · 3 deneme</small></h3>${(await readdir(g2)).filter((f) => /^proje-.*-onizleme\.jpg$/.test(f)).map((f) => `<a href="satir-02/out/${f.replace("-onizleme.jpg", "-tam.png")}" target="_blank"><img class="wide" style="margin-bottom:10px" loading="lazy" src="satir-02/out/${f}" alt=""></a>`).join("")}</article>` : ""}
${existsSync(join(g2, "uclu-onizleme-k.jpg")) ? `<article><h3>Telefonlu üçlü setler <small>bir satır = bir sektör · 6 sektör, 18 kare</small></h3><a href="satir-02/out/uclu-onizleme.jpg" target="_blank"><img class="wide" style="max-width:900px" loading="lazy" src="satir-02/out/uclu-onizleme-k.jpg" alt=""></a></article>` : ""}
${existsSync(join(g2, "yonler.png")) ? `<article><h3>Proje gönderileri <small>ilk yön denemeleri</small></h3><a href="satir-02/out/yonler.png" target="_blank"><img class="wide" style="max-width:900px" loading="lazy" src="satir-02/out/yonler.png" alt=""></a></article>` : ""}
</section>` : "";
if (portfoy) grid = grid.replace('<a href="#satir-01-v2">', [1, 2, 3].map((i) => `<a href="#satir-02"><img loading="lazy" src="satir-02/out/galeri-${i}.png" alt=""></a>`).join("") + '<a href="#satir-01-v2">');

const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Piton sosyal · gece üretimi</title>
<style>
  @font-face { font-family: Outfit; font-weight: 100 900; src: url(satir-01-v2/assets/fonts/Outfit-latin.woff2) format("woff2"); }
  @font-face { font-family: Outfit; font-weight: 100 900; src: url(satir-01-v2/assets/fonts/Outfit-latin-ext.woff2) format("woff2"); unicode-range: U+0100-02BA; }
  * { box-sizing: border-box; } html { scroll-behavior: smooth; }
  body { margin: 0; background: #0b0b0c; color: #f4f2ee; font: 16px/1.5 Inter, system-ui, sans-serif; }
  main { max-width: 1280px; margin: 0 auto; padding: 56px 28px 120px; }
  h1 { font: 300 56px/1 Outfit; letter-spacing: -.04em; margin: 0 0 12px; } h1 span { color: rgba(244,242,238,.4); }
  h2 { font: 300 40px/1.05 Outfit; letter-spacing: -.03em; margin: 0 0 6px; }
  h3 { font: 400 18px/1.2 Outfit; margin: 28px 0 12px; color: rgba(244,242,238,.68); } h3 small { color: rgba(244,242,238,.4); font-size: 14px; margin-left: 8px; }
  .lead, .note { color: rgba(244,242,238,.68); max-width: 70ch; margin: 0; }
  nav { display: flex; flex-wrap: wrap; gap: 8px; margin: 24px 0 0; }
  nav a { color: #f4f2ee; text-decoration: none; border: 1px solid rgba(244,242,238,.22); border-radius: 99px; padding: 6px 14px; font: 400 14px Outfit; }
  nav a:hover { background: #f4f2ee; color: #000; }
  section { margin-top: 88px; padding-top: 28px; border-top: 1px solid rgba(244,242,238,.14); }
  .cols { display: grid; grid-template-columns: 340px 1fr; gap: 48px; align-items: start; }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; background: #000; padding: 3px; border-radius: 6px; }
  .grid img { width: 100%; aspect-ratio: 3/4; object-fit: cover; display: block; }
  .strip { display: flex; gap: 12px; overflow-x: auto; padding-bottom: 8px; }
  .strip a, .strip video { flex: none; height: 440px; border-radius: 6px; overflow: hidden; background: #000; }
  .strip img { height: 100%; display: block; } img.wide { width: 100%; display: block; border-radius: 6px; } .strip video { aspect-ratio: 4/5; } .strip video.st { aspect-ratio: 9/16; }
  details { margin-top: 10px; color: rgba(244,242,238,.68); max-width: 80ch; } summary { cursor: pointer; font: 400 14px Outfit; }
  .cap { color: #f4f2ee; } .alt { font-size: 14px; margin: 6px 0; } .alt b { color: #c4202f; font-weight: 500; margin-right: 6px; }
  ul { color: rgba(244,242,238,.68); padding-left: 18px; } li { margin: 6px 0; } li b { color: #f4f2ee; font-weight: 500; }
  @media (max-width: 900px) { .cols { grid-template-columns: 1fr; } .strip a, .strip video { height: 340px; } }
</style></head><body><main>
<h1>Gece üretimi <span>· 18 Aralık</span></h1>
<p class="lead">Sahne dilinde ${nPost} carousel gönderisi (${nPng} kare) ve hareketli sürümler. Hepsi yerelde; hiçbir şey yayınlanmadı.</p>
<nav>${portfoy ? `<a href="#satir-02">02 · Portfolyo</a>` : ""}${ROWS.filter(([d]) => sections.includes(`id="${d}"`)).map(([d, t]) => `<a href="#${d}">${esc(t)}</a>`).join("")}${vids ? `<a href="#video">Videolar</a>` : ""}<a href="#karar">Senden beklenen</a></nav>
<section id="profil"><div class="cols"><div><h2>Profilde</h2><p class="note">Kapakların 3:4 ızgara kırpımı, en yeni satır üstte.</p><div class="grid" style="margin-top:20px">${grid}</div></div>
<div id="karar"><h2>Senden beklenen</h2><!--KARAR--></div></div></section>
${vids ? `<section id="video"><h2>Videolar</h2><p class="note">Reel/story (9:16) ve feed (4:5). Sessiz; kare kare render, sonda logo açılışı.</p>${vids}</section>` : ""}
${portfoy}
${sections}
</main></body></html>`;
const KARAR = await readFile(join(ROOT, "sabah-notlar.html"), "utf8").catch(() => "<p class='note'>Notlar henüz yazılmadı.</p>");
await writeFile(join(ROOT, "sabah.html"), html.replace("<!--KARAR-->", KARAR));
console.log(`✓ sabah.html (${nPost} gönderi, ${nPng} kare)`);
