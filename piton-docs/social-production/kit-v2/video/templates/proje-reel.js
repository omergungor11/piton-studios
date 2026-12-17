// Proje reeli (~12 sn): cihaz vitrini. Dizüstü + telefon içinde site kayar; başlık, ad, etiketler sırayla girer;
// sonda marka + site. Son kare aynı zamanda reel kapağıdır (başlık + cihazlar + marka).
import { devices, devicesInit, devicesAt, fx, words, wordsFx } from "../scene.js";

export default {
  duration: 12,
  formats: ["story", "feed45"],
  checkTimes: [1.2, 4, 11.9],
  stills: [1.2, 3.5, 7, 10.5],

  build: (s, k) => `
    <div class="v-light"></div>
    <div class="s-col" data-scrim="--surface-2">
      <header class="v-top" data-a="top">
        <span data-role="micro" class="v-brand">${k.esc(k.brand)}</span>
        <span data-role="micro">${k.esc(s.sector)} · ${k.esc(s.year)}</span>
      </header>
      <div class="s-head">
        <p data-role="micro" class="v-name" data-a="name">${k.esc(s.name)}</p>
        <h1 data-role="display" class="s-title" data-a="title">${words(s.title, k)}</h1>
        <div class="s-swap">
          <div class="s-info" data-a="info">
            <p data-role="lead" class="v-sub" data-a="sum">${k.esc(s.summary)}</p>
            <ul class="v-tags">${(s.tags || []).map((t) => `<li data-role="micro" data-a="tag">${k.esc(t)}</li>`).join("")}</ul>
          </div>
          <div class="s-end" data-a="end">
            <p data-role="title" class="s-brand">${k.esc(k.brand)}</p>
            <p data-role="lead" class="s-pill">${k.esc(k.site)}</p>
          </div>
        </div>
      </div>
    </div>
    ${devices(s)}`,

  init: (root) => ({
    top: root.querySelector("[data-a=top]"),
    name: root.querySelector("[data-a=name]"),
    title: root.querySelector("[data-a=title]"),
    sum: root.querySelector("[data-a=sum]"),
    tags: [...root.querySelectorAll("[data-a=tag]")],
    info: root.querySelector("[data-a=info]"),
    end: root.querySelector("[data-a=end]"),
    dev: devicesInit(root),
  }),

  at(t, st, total) {
    fx(st.top, t, { i: [0, 0.4], dy: 0 });
    fx(st.name, t, { i: [0.05, 0.5], dy: 24 });
    wordsFx(st.title, t, { i: [0.1, 0.07, 0.5] });
    devicesAt(t, st.dev, { start: 0.5, total });
    // Bilgi grubu: özet + etiketler girer, 9 sn'de çıkar; yerine marka + site gelir.
    st.info.style.opacity = 1;
    fx(st.sum, t, { i: [1.4, 0.6], o: [9, 0.5], dy: 30 });
    st.tags.forEach((el, n) => fx(el, t, { i: [2 + n * 0.15, 0.5], o: [9, 0.5], dy: 30 }));
    fx(st.end, t, { i: [9.4, 0.7], dy: 36 });
  },
};
