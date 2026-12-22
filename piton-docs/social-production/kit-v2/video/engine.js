// Video motoru: gönderi JSON'unu + şablonu kurar, zamanı dışarıdan (render hattı) sürülür.
// URL: frame.html?post=video/posts/x.json&format=story|feed45
// window.DURATION, window.renderAt(t), window.checkAt(t) → sorun listesi, window.READY
import { FORMATS } from "../runtime/formats.js";
import { checkFrame } from "../runtime/checks.js";

const q = new URLSearchParams(location.search);
const formatKey = q.get("format") || "story";
const format = FORMATS[formatKey];
if (!format) throw new Error(`Bilinmeyen format: ${formatKey}`);

const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

async function main() {
  const post = await (await fetch(`../${q.get("post")}`)).json();
  const tpl = (await import(`./templates/${post.template}.js`)).default;
  if (!tpl.formats.includes(formatKey)) throw new Error(`"${post.template}" şablonu ${formatKey} biçimini desteklemiyor.`);

  const frame = document.getElementById("frame");
  frame.className = "frame";
  frame.dataset.format = formatKey;
  frame.dataset.ratio = format.width / format.height > 0.7 ? "wide" : "tall";
  for (const [side, v] of Object.entries(format.safe)) frame.style.setProperty(`--safe-${side}`, `${v}px`);
  frame.style.width = `${format.width}px`;
  frame.style.height = `${format.height}px`;
  frame.innerHTML = tpl.build(post, { esc, brand: post.brand || "Piton", site: post.site || "pitonstudios.com" });

  await document.fonts.ready;
  await Promise.all([...document.images].map((img) => (img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; }))));

  const total = post.duration || tpl.duration;
  const st = tpl.init(frame);
  window.DURATION = total;
  window.TEMPLATE = { checkTimes: tpl.checkTimes, stills: tpl.stills };
  window.renderAt = (t) => tpl.at(t, st, total);
  window.checkAt = (t) => {
    tpl.at(t, st, total);
    return checkFrame(frame, format);
  };
  tpl.at(0, st, total);
  window.READY = true;
}

main().catch((err) => {
  window.FATAL = String(err.message || err);
  document.body.insertAdjacentHTML("afterbegin", `<pre class="fatal">${esc(err.message)}</pre>`);
});
