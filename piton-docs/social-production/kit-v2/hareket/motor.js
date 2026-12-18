// Sahne hareket dili: belirlenimli zaman çizelgesi yardımcıları. Gerçek saat YOK; her şey frame(t) içinden hesaplanır.
// Hareket kuralları: giriş easeOut (hızlı gelir, yumuşak oturur), 0,5–0,9 sn; aynı anda en fazla iki şey hareket eder;
// metin maskeyle alttan gelir; çizgi çizilir (dashoffset); nokta hafif taşarak belirir; sahne sürekli çok yavaş yaklaşır.
export const clamp = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const p = (t, start, dur) => clamp((t - start) / dur);            // 0..1 ilerleme
export const out = (x) => 1 - Math.pow(1 - clamp(x), 4);                  // easeOutQuart
export const inOut = (x) => { x = clamp(x); return x < 0.5 ? 8 * x ** 4 : 1 - Math.pow(-2 * x + 2, 4) / 2; };
export const back = (x) => { x = clamp(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }; // hafif taşma
export const lerp = (a, b, x) => a + (b - a) * x;

// Metni satır maskeleriyle böler: her satır kendi overflow:hidden kutusunda alttan gelir. Çağrı: const L = lines(el); sonra reveal(L, t, start).
export function lines(el) {
  const words = el.innerHTML.split(/(<br\s*\/?>|\s+)/).filter((w) => w && !/^\s+$/.test(w));
  el.innerHTML = words.map((w) => (/^<br/.test(w) ? w : `<span class="w" style="display:inline-block">${w}</span>`)).join(" ");
  const rows = new Map();
  for (const w of el.querySelectorAll(".w")) { const y = Math.round(w.offsetTop); (rows.get(y) || rows.set(y, []).get(y)).push(w); }
  const res = [];
  for (const ws of rows.values()) {
    const m = document.createElement("span"); m.style.cssText = "display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.14em;margin-bottom:-.14em";
    const inner = document.createElement("span"); inner.style.cssText = "display:inline-block;white-space:pre;will-change:transform";
    ws[0].before(m); m.append(inner); ws.forEach((w, i) => { if (i) inner.append(" "); inner.append(w); });
    res.push(inner);
  }
  return res;
}
export function reveal(L, t, start, { stagger = 0.09, dur = 0.8 } = {}) {
  L.forEach((el, i) => { const x = out(p(t, start + i * stagger, dur)); el.style.transform = `translateY(${(1 - x) * 110}%)`; });
}
// Sitenin imzası: cümle griden beyaza kelime kelime dolar. els: .w span'leri.
export function fill(els, t, start, { step = 0.11, dur = 0.5, from = 0.4 } = {}) {
  els.forEach((el, i) => { el.style.opacity = lerp(from, 1, out(p(t, start + i * step, dur))); });
}
// SVG çizgi çizimi. Önce prep(path) bir kez çağrılır.
export function prep(path) { const n = path.getTotalLength(); path.style.strokeDasharray = n; path.dataset.len = n; return path; }
export function draw(path, x) { path.style.strokeDashoffset = (1 - clamp(x)) * +path.dataset.len; path.style.opacity = x > 0 ? 1 : 0; }
// Belirme: opaklık + küçük kayma.
export function rise(el, x, d = 24) { x = out(x); el.style.opacity = x; el.style.transform = `translateY(${(1 - x) * d}px)`; }
export function pop(el, x) { el.style.opacity = clamp(x * 3); el.style.transform = `scale(${back(x)})`; el.style.transformBox = "fill-box"; el.style.transformOrigin = "center"; }

// Sitenin sayfa geçişi: ekran üçgenlerle açılır/kapanır. cv: tam ekran canvas. x: 0 = tamamen siyah, 1 = tamamen açık.
// origin: dalganın başladığı nokta (0..1). Üçgenler belirlenimli sırayla (uzaklık + sabit gürültü) kaybolur.
export function triangles(cv, x, { size = 90, ox = 0.5, oy = 0.5, color = "#000" } = {}) {
  const c = cv.getContext("2d"), W = cv.width, H = cv.height; c.clearRect(0, 0, W, H);
  if (x >= 1) return; c.fillStyle = color; if (x <= 0) { c.fillRect(0, 0, W, H); return; }
  const h = size * Math.sqrt(3) / 2, maxD = Math.hypot(Math.max(ox, 1 - ox) * W, Math.max(oy, 1 - oy) * H);
  for (let r = -1; r * h < H + h; r++) for (let k = -2; k * (size / 2) < W + size; k++) {
    const up = (r + k) % 2 === 0, x0 = k * size / 2, y0 = r * h;
    const cx = x0 + size / 2, cy = y0 + h / 2;
    const n = Math.abs(Math.sin(r * 127.1 + k * 311.7) * 43758.5453) % 1;       // sabit gürültü
    const d = Math.hypot(cx - ox * W, cy - oy * H) / maxD;
    const local = clamp((x * 1.7 - d * 0.75 - n * 0.35) / 0.35);                  // bu üçgenin açılma ilerlemesi
    if (local >= 1) continue;
    const s = 1 - out(local), a = up ? [[x0, y0 + h], [x0 + size / 2, y0], [x0 + size, y0 + h]] : [[x0, y0], [x0 + size, y0], [x0 + size / 2, y0 + h]];
    c.beginPath(); a.forEach(([px, py], i) => { const qx = cx + (px - cx) * (s * 1.02), qy = cy + (py - cy) * (s * 1.02); i ? c.lineTo(qx, qy) : c.moveTo(qx, qy); }); c.closePath(); c.fill();
  }
}
