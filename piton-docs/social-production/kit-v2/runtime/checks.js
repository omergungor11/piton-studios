// Render öncesi otomatik kalite kontrolleri. Her slayt için sorun listesi döner.
// error = yayına çıkmaz (render.mjs çıkış kodu 1), warn = bak ama engel değil.
import { MIN_FONT, MIN_CONTRAST } from "./formats.js";

const parse = (c) => {
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = "1"] = m[1].split(/[ ,/]+/).filter(Boolean);
  return { r: +r, g: +g, b: +b, a: +a };
};
const lum = ({ r, g, b }) => {
  const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const over = (top, under) => ({
  r: top.r * top.a + under.r * (1 - top.a),
  g: top.g * top.a + under.g * (1 - top.a),
  b: top.b * top.a + under.b * (1 - top.a),
  a: 1,
});

// Metnin arkasındaki rengi bulur. Fotoğraf/degrade üstündeki metin ölçülemez:
// tasarım o kapsayıcıya data-scrim="#rrggbb" ya da token adı (data-scrim="--surface-2")
// yazarak metnin arkasındaki EN AÇIK tonu bildirir.
function backgroundOf(el) {
  const layers = [];
  for (let node = el; node && node.nodeType === 1; node = node.parentElement) {
    if (node.dataset.scrim) {
      const raw = node.dataset.scrim.startsWith("--") ? getComputedStyle(node).getPropertyValue(node.dataset.scrim) : node.dataset.scrim;
      const hex = raw.trim().replace("#", "");
      layers.push({ r: parseInt(hex.slice(0, 2), 16), g: parseInt(hex.slice(2, 4), 16), b: parseInt(hex.slice(4, 6), 16), a: 1 });
      break;
    }
    const cs = getComputedStyle(node);
    if (cs.backgroundImage !== "none") return null;
    const bg = parse(cs.backgroundColor);
    if (bg && bg.a > 0) {
      layers.push(bg);
      if (bg.a >= 1) break;
    }
  }
  if (!layers.length) return null;
  let color = layers.pop();
  if (color.a < 1) color = over(color, { r: 0, g: 0, b: 0, a: 1 });
  while (layers.length) color = over(layers.pop(), color);
  return color;
}

const hasOwnText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());

export function checkFrame(frame, format) {
  const issues = [];
  const box = frame.getBoundingClientRect();
  const scale = box.width / format.width;
  const safe = { ...format.safe };
  const add = (level, rule, el, detail) =>
    issues.push({ level, rule, text: (el?.textContent || "").trim().slice(0, 48), detail });

  for (const el of frame.querySelectorAll("*")) {
    if (!hasOwnText(el)) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") continue;
    const roleEl = el.closest("[data-role]");
    const role = roleEl?.dataset.role;
    const size = parseFloat(cs.fontSize) / scale;

    if (!role) add("warn", "rol-yok", el, "Metin öğesinde data-role yok; boyut standardı uygulanamadı.");
    else if (MIN_FONT[role] && size < MIN_FONT[role] - 0.5)
      add("error", "font-küçük", el, `${role}: ${size.toFixed(0)} px < ${MIN_FONT[role]} px`);

    const fg = parse(cs.color);
    const bg = backgroundOf(el);
    if (fg && bg) {
      const ink = fg.a < 1 ? over(fg, bg) : fg;
      const [hi, lo] = [lum(ink), lum(bg)].sort((a, b) => b - a);
      const ratio = (hi + 0.05) / (lo + 0.05);
      const large = size >= 36 || (size >= 28 && +cs.fontWeight >= 600);
      const need = large ? MIN_CONTRAST.large : MIN_CONTRAST.normal;
      if (ratio < need) add("error", "kontrast", el, `${ratio.toFixed(2)} < ${need}`);
    } else if (!bg) {
      add("warn", "kontrast-ölçülemedi", el, "Görsel üstünde metin: kapsayıcıya data-scrim ekleyin.");
    }

    const r = el.getBoundingClientRect();
    const rel = {
      top: (r.top - box.top) / scale,
      left: (r.left - box.left) / scale,
      right: (box.right - r.right) / scale,
      bottom: (box.bottom - r.bottom) / scale,
    };
    const out = Object.entries(safe).filter(([side, inset]) => rel[side] < inset - 1);
    if (out.length && !el.closest("[data-safe='ignore']"))
      add("error", "güvenli-alan", el, `Taşan kenar: ${out.map(([s]) => s).join(", ")}`);

    if (el.scrollWidth > el.clientWidth + 2 && cs.overflow !== "visible")
      add("error", "taşma", el, "Metin kutusuna sığmıyor.");

    // Örtüşme: metnin üstüne başka öğe biniyor mu, altında görsel var mı?
    // Görsel üstünde durması kasıtlı olan metin kapsayıcısı data-over-media taşır.
    const points = [0.1, 0.5, 0.9].flatMap((fx) => [0.2, 0.5, 0.8].map((fy) => [r.left + r.width * fx, r.top + r.height * fy]));
    let covered = false;
    let onMedia = false;
    for (const [x, y] of points) {
      const stack = document.elementsFromPoint(x, y);
      const top = stack[0];
      if (top && top !== el && !el.contains(top) && !top.contains(el)) covered = true;
      const below = stack.slice(stack.indexOf(el) + 1);
      if (below.some((n) => n.tagName === "IMG" || n.tagName === "VIDEO")) onMedia = true;
    }
    if (covered) add("error", "örtüşme", el, "Metnin üstüne başka bir öğe biniyor.");
    if (onMedia && !el.closest("[data-over-media]"))
      add("error", "görsel-üstünde-metin", el, "Metin görselin üstünde; kasıtlıysa kapsayıcıya data-over-media + data-scrim ekleyin.");
  }

  for (const img of frame.querySelectorAll("img")) {
    if (!img.complete || !img.naturalWidth) issues.push({ level: "error", rule: "görsel-yok", text: img.getAttribute("src"), detail: "Görsel yüklenmedi." });
  }
  return issues;
}
