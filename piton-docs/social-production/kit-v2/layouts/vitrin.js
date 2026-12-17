// Yön A — Cihaz vitrini: stüdyo ışığında CSS ile kurulmuş dizüstü + telefon.
// Teknik: perspektif, katmanlı gölge, ışık degradesi. Ürün ön planda, metin kısa.
// Cihazlar story'de alttaki arayüz bölgesine taşabilir; metin hep güvenli alanda kalır.
const tags = (list = [], esc) => list.map((t) => `<li data-role="micro">${esc(t)}</li>`).join("");

const devices = (desk, mob) => `
  <div class="v-devices">
    <div class="v-laptop">
      <div class="v-screen"><img src="${desk}" alt=""></div>
      <div class="v-base"></div>
      ${mob ? `<div class="v-phone"><img src="${mob}" alt=""></div>` : ""}
    </div>
  </div>`;

export default {
  project: (s, k) => `
    <div class="v-light"></div>
    <div class="v-col" data-scrim="--surface-2">
      <header class="v-top">
        <span data-role="micro" class="v-brand">${k.esc(k.brand)}</span>
        <span data-role="micro">${k.counter ? `${k.esc(k.series)} · ${k.counter}` : `${k.esc(s.sector)} · ${k.esc(s.year)}`}</span>
      </header>
      <div class="v-head">
        <p data-role="micro" class="v-name">${k.esc(s.name)}${k.counter ? ` · ${k.esc(s.sector)} · ${k.esc(s.year)}` : ""}</p>
        <h1 data-role="title">${k.rich(s.title)}</h1>
        <p data-role="lead" class="v-sub">${k.esc(s.summary)}</p>
        <ul class="v-tags">${tags(s.tags, k.esc)}</ul>
      </div>
      ${devices(s.desktop, s.mobile)}
    </div>`,

  cover: (s, k) => `
    <div class="v-light"></div>
    <div class="v-col" data-scrim="--surface-2">
      <header class="v-top">
        <span data-role="micro" class="v-brand">${k.esc(k.brand)}</span>
        <span data-role="micro">${k.esc(k.series)} ${k.counter ? `· ${k.counter}` : ""}</span>
      </header>
      <div class="v-head">
        <p data-role="micro" class="v-name">${k.esc(s.eyebrow)}</p>
        <h1 data-role="display">${k.rich(s.title)}</h1>
        <p data-role="lead" class="v-sub">${k.esc(s.lead)}</p>
        <p data-role="micro" class="v-swipe">Kaydırın →</p>
      </div>
      ${devices(s.image, s.mobile)}
    </div>`,
};
