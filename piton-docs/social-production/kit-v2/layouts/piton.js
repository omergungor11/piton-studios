// Seçilen yön (2026-12-17): A + B karma.
//   project → A Cihaz vitrini (ürün sahnede)
//   cover   → B Tam kadraj (akışta durduran tek kare)
//   points, offer, cta → vitrin sahnesi üstünde kurulan yeni şablonlar
import vitrin from "./vitrin.js";
import kadraj from "./kadraj.js";

const top = (k, right) => `
  <header class="v-top">
    <span data-role="micro" class="v-brand">${k.esc(k.brand)}</span>
    <span data-role="micro">${right}</span>
  </header>`;

const seriesRight = (k) => k.esc(k.tag);

const devices = (desk, mob) => `
  <div class="v-devices">
    <div class="v-laptop">
      <div class="v-screen"><img src="${desk}" alt=""></div>
      <div class="v-base"></div>
      ${mob ? `<div class="v-phone"><img src="${mob}" alt=""></div>` : ""}
    </div>
  </div>`;

export default {
  project: vitrin.project,
  cover: kadraj.cover,

  // Carousel iç sayfası: başlık + numaralı satırlar. Satır: { title, text }.
  points: (s, k) => `
    <div class="v-light"></div>
    <div class="v-col h-left" data-scrim="--surface-2">
      ${top(k, seriesRight(k))}
      <div class="h-head">
        ${s.eyebrow ? `<p data-role="micro" class="v-name">${k.esc(s.eyebrow)}</p>` : ""}
        <h1 data-role="title">${k.rich(s.title)}</h1>
        ${s.lead ? `<p data-role="lead" class="v-sub">${k.esc(s.lead)}</p>` : ""}
      </div>
      <ol class="h-points">
        ${(s.items || [])
          .map(
            (it, i) => `
          <li>
            <span data-role="micro" class="h-num">${String(i + 1).padStart(2, "0")}</span>
            <div>
              <p data-role="body" class="h-pt">${k.esc(it.title)}</p>
              ${it.text ? `<p data-role="card" class="h-pd">${k.esc(it.text)}</p>` : ""}
            </div>
          </li>`,
          )
          .join("")}
      </ol>
      ${s.footer ? `<p data-role="micro" class="h-foot">${k.esc(s.footer)}</p>` : ""}
    </div>`,

  // Yalnız tipografi: büyük cümle. Satırda görsel kapakların arasında ritim, carousel'de geçiş sayfası.
  statement: (s, k) => `
    <div class="v-light"></div>
    <div class="v-col h-left h-statement" data-scrim="--surface-2">
      ${top(k, seriesRight(k))}
      <div class="h-st">
        ${s.eyebrow ? `<p data-role="micro" class="v-name">${k.esc(s.eyebrow)}</p>` : ""}
        <h1 data-role="display">${k.rich(s.title)}</h1>
        <span class="h-rule"></span>
        ${s.lead ? `<p data-role="lead" class="v-sub">${k.esc(s.lead)}</p>` : ""}
      </div>
      ${s.footer ? `<p data-role="micro" class="h-foot">${k.esc(s.footer)}</p>` : ""}
    </div>`,

  // Reklam / teklif: başlık, fiyat, aksiyon düğmesi, cihaz sahnesi.
  offer: (s, k) => `
    <div class="v-light"></div>
    <div class="v-col" data-scrim="--surface-2">
      ${top(k, k.esc(k.site))}
      <div class="v-head">
        <h1 data-role="display" class="h-offer">${k.rich(s.title)}</h1>
        ${s.price ? `<p data-role="lead" class="h-price">${k.esc(s.price)}</p>` : ""}
        ${s.action ? `<p data-role="lead" class="h-action">${k.esc(s.action)}</p>` : ""}
      </div>
      ${devices(s.desktop, s.mobile)}
    </div>`,

  // Son sayfa / iletişim: mesaj + iletişim satırları. Satır: { label, value }.
  cta: (s, k) => `
    <div class="v-light"></div>
    <div class="v-col h-left" data-scrim="--surface-2">
      ${top(k, seriesRight(k))}
      <div class="h-cta">
        ${s.eyebrow ? `<p data-role="micro" class="v-name">${k.esc(s.eyebrow)}</p>` : ""}
        <h1 data-role="display">${k.rich(s.title)}</h1>
        ${s.lead ? `<p data-role="lead" class="v-sub">${k.esc(s.lead)}</p>` : ""}
        ${s.action ? `<p data-role="lead" class="h-action">${k.esc(s.action)}</p>` : ""}
      </div>
      <dl class="h-contact">
        ${(s.contact || []).map((c) => `<div><dt data-role="micro">${k.esc(c.label)}</dt><dd data-role="lead">${k.esc(c.value)}</dd></div>`).join("")}
      </dl>
    </div>`,
};
