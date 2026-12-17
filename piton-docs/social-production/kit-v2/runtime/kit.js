// Tarayıcı runtime'ı: gönderi JSON'unu okur, seçilen yerleşim paketiyle slaytları kurar.
// URL: kit.html?post=<posts/x.json>&layout=<ad>&format=<feed45|...>&theme=<tokens dosyası>&guides=1
import { FORMATS } from "./formats.js";
import { checkFrame } from "./checks.js";

const q = new URLSearchParams(location.search);
const postPath = q.get("post") || "posts/ornek-proje.json";
const formatKey = q.get("format") || "feed45";
const theme = q.get("theme") || "neutral";
const format = FORMATS[formatKey];
if (!format) throw new Error(`Bilinmeyen format: ${formatKey}`);

const css = (href) =>
  new Promise((resolve, reject) => {
    const link = Object.assign(document.createElement("link"), { rel: "stylesheet", href });
    link.onload = resolve;
    link.onerror = () => reject(new Error(`CSS yüklenemedi: ${href}`));
    document.head.append(link);
  });

// Metin içinde *vurgu* → <em>. Başka biçimlendirme yok; HTML kaçırılır.
const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const rich = (s = "") => esc(s).replace(/\*([^*]+)\*/g, "<em>$1</em>");
const pad = (n) => String(n).padStart(2, "0");

async function main() {
  const post = await (await fetch(`../${postPath}`)).json();
  const layoutKey = q.get("layout") || post.layout || "piton";
  await Promise.all([css(`../tokens/${theme}.css`), css(`../layouts/${layoutKey}.css`)]);
  const layout = (await import(`../layouts/${layoutKey}.js`)).default;

  const stage = document.getElementById("stage");
  const total = post.total || post.slides.length;
  post.slides.forEach((slide, i) => {
    const render = layout[slide.template];
    if (!render) throw new Error(`"${layoutKey}" yerleşiminde "${slide.template}" şablonu yok.`);
    const frame = document.createElement("section");
    frame.className = `frame t-${slide.template}`;
    frame.dataset.format = formatKey;
    frame.dataset.ratio = format.width / format.height > 0.7 ? "wide" : "tall";
    for (const [side, v] of Object.entries(format.safe)) frame.style.setProperty(`--safe-${side}`, `${v}px`);
    frame.style.width = `${format.width}px`;
    frame.style.height = `${format.height}px`;
    frame.innerHTML = render(slide, {
      esc,
      rich,
      index: i + 1,
      total,
      counter: total > 1 ? `${pad(i + 1)} / ${pad(total)}` : "",
      series: post.series || post.row?.name || "",
      // Üst şeridin sağı: satırdaki gönderinin kapağında bölüm etiketi (profilde satırı birbirine bağlar),
      // iç sayfalarda sayfa sayacı, tek gönderide seri adı.
      tag:
        i === 0 && post.row
          ? `${post.row.label} · ${post.row.index}/${post.row.of}`
          : total > 1
            ? `${post.series || post.row?.name || ""} · ${pad(i + 1)} / ${pad(total)}`
            : post.series || "",
      format: formatKey,
      brand: post.brand || "Piton",
      site: post.site || "pitonstudios.com",
    });
    stage.append(frame);
  });

  if (q.get("guides")) document.body.classList.add("guides");
  await document.fonts.ready;
  await Promise.all(
    [...document.images].map((img) =>
      img.complete
        ? null
        : new Promise((r) => {
            img.addEventListener("load", r, { once: true });
            img.addEventListener("error", r, { once: true });
          }),
    ),
  );
  window.__KIT__ = {
    post,
    layout: layoutKey,
    format: formatKey,
    issues: [...document.querySelectorAll(".frame")].map((f) => {
      // elementsFromPoint yalnız görünür alanda çalışır: her slaytı ölçmeden önce ekrana getir.
      f.scrollIntoView({ block: "start", inline: "start" });
      return checkFrame(f, format);
    }),
  };
}

main().catch((err) => {
  window.__KIT__ = { fatal: String(err.message || err) };
  document.body.insertAdjacentHTML("afterbegin", `<pre class="fatal">${esc(err.message)}</pre>`);
});
