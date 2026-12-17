// Video şablonlarının ortak parçaları: zaman yardımcıları, kelime kelime giriş, cihaz sahnesi.
// Her şablon zamanın saf bir fonksiyonudur: at(t) aynı t için hep aynı kareyi kurar (kare kare render).
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, p) => a + (b - a) * p;
export const E = {
  out: (x) => 1 - (1 - x) ** 3,
  out5: (x) => 1 - (1 - x) ** 5,
  io: (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2),
  lin: (x) => x,
};
// [başlangıç, süre] aralığında 0→1, easing'li.
export const prog = (t, start, dur, ease = E.out) => ease(clamp((t - start) / dur));

const hide = (el, op) => {
  el.style.opacity = op;
  el.style.visibility = op < 0.003 ? "hidden" : "visible";
};

// Tek öğe: giriş i=[başlangıç,süre], çıkış o=[başlangıç,süre]; kayma dy/dx (px), oy = çıkışta kayma.
export function fx(el, t, { i = [0, 0.5], o = null, dy = 40, dx = 0, oy = -30, s = 1 } = {}) {
  const pi = prog(t, i[0], i[1]);
  const po = o ? prog(t, o[0], o[1], E.io) : 0;
  hide(el, pi * (1 - po));
  el.style.transform = `translate(${dx * (1 - pi)}px, ${dy * (1 - pi) + oy * po}px) scale(${lerp(s, 1, pi)})`;
}

// "Web siteniz *iş getiriyor* mu?" → kelime başına <span class="w">; *vurgu* kelimeleri <em> içinde.
export function words(raw, k) {
  const out = [];
  for (const part of String(raw).split(/(\*[^*]+\*)/).filter(Boolean)) {
    const em = /^\*.*\*$/.test(part);
    for (const w of (em ? part.slice(1, -1) : part).split(/\s+/).filter(Boolean)) {
      const e = k.esc(w);
      out.push(`<span class="w">${em ? `<em>${e}</em>` : e}</span>`);
    }
  }
  return out.join(" ");
}

// Kelime kelime giriş/çıkış: i=[başlangıç, kelimeler arası gecikme, süre], o aynı biçimde.
export function wordsFx(el, t, { i, o = null, dy = 56, oy = -44 }) {
  el.querySelectorAll(".w").forEach((w, n) => {
    const pi = prog(t, i[0] + n * i[1], i[2], E.out5);
    const po = o ? prog(t, o[0] + n * o[1], o[2], E.io) : 0;
    hide(w, pi * (1 - po));
    w.style.transform = `translateY(${dy * (1 - pi) + oy * po}px)`;
  });
}

// Zaman çizelgesi: keys [{t, ...değerler}] arasında easing'li geçiş.
export function track(t, keys, ease = E.io) {
  if (t <= keys[0].t) return { ...keys[0] };
  for (let n = 1; n < keys.length; n += 1) {
    if (t <= keys[n].t) {
      const a = keys[n - 1];
      const b = keys[n];
      const p = ease(clamp((t - a.t) / (b.t - a.t)));
      const out = {};
      for (const key of Object.keys(b)) out[key] = key === "t" ? t : lerp(a[key], b[key], p);
      return out;
    }
  }
  return { ...keys[keys.length - 1] };
}

// ---- Cihaz sahnesi: CSS ile çizilmiş dizüstü + telefon. Ekran görüntüsü içinde yavaş zoom/kaydırma.
export const devices = (s) => `
  <div class="d-stage">
    <div class="d-rig">
      <div class="d-laptop">
        <div class="d-lid"><div class="d-view"><img class="d-img" src="${s.desktop}" alt=""></div></div>
        <div class="d-base"></div>
      </div>
      ${s.mobile ? `<div class="d-phone"><div class="d-view d-view--m"><img class="d-img" src="${s.mobile}" alt=""></div></div>` : ""}
    </div>
  </div>`;

export function devicesInit(root) {
  const view = (el) => {
    if (!el) return null;
    const img = el.querySelector("img");
    const vw = el.offsetWidth;
    return { img, vw, vh: el.offsetHeight, iw: vw, ih: (vw * img.naturalHeight) / img.naturalWidth };
  };
  return {
    rig: root.querySelector(".d-rig"),
    phone: root.querySelector(".d-phone"),
    desk: view(root.querySelector(".d-laptop .d-view")),
    mob: view(root.querySelector(".d-phone .d-view")),
  };
}

// Görüntüyü s kat büyütüp (fx, fy ∈ 0..1) konumuna yerleştirir; kenarlarda boşluk kalmaz.
function pan(v, s, fx, fy) {
  const sw = s * v.iw;
  const sh = Math.max(s * v.ih, v.vh);
  const tx = -fx * (sw - v.vw);
  const ty = -fy * (sh - v.vh);
  v.img.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;
}

// total: videonun süresi; start: cihazların girişi.
export function devicesAt(t, st, { start = 0.6, total = 12 } = {}) {
  const d = clamp(t / total);
  const pr = prog(t, start, 1.2, E.out5);
  hide(st.rig, pr);
  st.rig.style.transform = `translateY(${(1 - pr) * 240}px) rotateX(${lerp(16, 6, pr)}deg) rotateY(${lerp(-5, 3, E.io(d))}deg) scale(${1 + 0.03 * d})`;
  if (st.phone) {
    const pp = prog(t, start + 0.7, 1.1, E.out5);
    hide(st.phone, pp);
    st.phone.style.transform = `translate(${(1 - pp) * 140}px, ${(1 - pp) * 180}px) rotate(${lerp(7, 3, pp)}deg)`;
  }
  const slow = E.io(d);
  pan(st.desk, lerp(1.2, 1.45, slow), lerp(0.05, 0.75, slow), lerp(0, 0.85, slow));
  if (st.mob) pan(st.mob, lerp(1.35, 1.5, slow), lerp(0, 0.3, slow), E.io(clamp(d * 1.1)) * 0.95);
}
