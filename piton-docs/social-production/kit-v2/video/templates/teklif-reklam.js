// Teklif reklamı (~12 sn): başlık, fiyat hapı, "WhatsApp'tan yazın" düğmesi ve cihaz sahnesi.
// story (1080x1920) ve feed45 (1080x1350). Düğme girdikten sonra sakin bir nabız atar.
import { devices, devicesInit, devicesAt, fx, words, wordsFx, prog, E } from "../scene.js";

export default {
  duration: 12,
  formats: ["story", "feed45"],
  checkTimes: [1.3, 5.5, 11.9],
  stills: [1.3, 3.5, 6.5, 10.5],

  build: (s, k) => `
    <div class="v-light"></div>
    <div class="s-col" data-scrim="--surface-2">
      <header class="v-top" data-a="top">
        <span data-role="micro" class="v-brand">${k.esc(k.brand)}</span>
        <span data-role="micro">${k.esc(k.site)}</span>
      </header>
      <div class="s-head">
        <h1 data-role="display" class="s-title" data-a="title">${words(s.title, k)}</h1>
        <p data-role="lead" class="s-pill" data-a="price">${k.esc(s.price)}</p>
        <p data-role="lead" class="s-btn" data-a="btn">${k.esc(s.action)}</p>
      </div>
    </div>
    ${devices(s)}`,

  init: (root) => ({
    top: root.querySelector("[data-a=top]"),
    title: root.querySelector("[data-a=title]"),
    price: root.querySelector("[data-a=price]"),
    btn: root.querySelector("[data-a=btn]"),
    dev: devicesInit(root),
  }),

  at(t, st, total) {
    fx(st.top, t, { i: [0, 0.4], dy: 0 });
    wordsFx(st.title, t, { i: [0.1, 0.09, 0.55] });
    fx(st.price, t, { i: [0.9, 0.6], dy: 30 });
    devicesAt(t, st.dev, { start: 1.2, total });
    fx(st.btn, t, { i: [4.2, 0.7], dy: 60, s: 0.92 });
    // Nabız: yumuşak halka, düğmenin ölçeği çok az değişir.
    const wave = Math.max(0, Math.sin(((t - 5.2) / 1.8) * Math.PI * 2)) * prog(t, 5.2, 0.4);
    if (t > 4.9) {
      st.btn.style.transform = `scale(${1 + 0.025 * wave})`;
      st.btn.style.boxShadow = `0 0 0 ${wave * 16}px color-mix(in srgb, var(--ink) ${Math.round((1 - wave) * 22)}%, transparent)`;
    }
  },
};
