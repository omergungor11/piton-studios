// Yön C — Arayüz parçaları: tek ekran görüntüsü kartlara bölünür (farklı kırpma noktaları),
// metin ve veri kartlarıyla bento ızgarasına dizilir. Bilgi yoğun, modüler.
// p-extra yalnız story'de görünür: alt arayüz bölgesini metinsiz görsel karoyla doldurur.
const crop = (src, pos, cls = "") => `<figure class="p-tile p-crop ${cls}"><img src="${src}" alt="" style="object-position:${pos}"></figure>`;

export default {
  project: (s, k) => `
    <div class="safe p-grid p-grid--project">
      <div class="p-tile p-title">
        <p data-role="micro" class="p-eyebrow">${k.esc(k.series)} · ${k.esc(s.sector)}</p>
        <h1 data-role="title">${k.rich(s.title)}</h1>
      </div>
      ${crop(s.desktop, "0% 0%", "p-hero")}
      ${s.mobile ? crop(s.mobile, "50% 0%", "p-phone") : ""}
      <div class="p-tile p-info">
        <p data-role="micro" class="p-eyebrow">${k.esc(s.name)} · ${k.esc(s.year)}</p>
        <p data-role="body">${k.esc(s.summary)}</p>
      </div>
      ${crop(s.desktop, "85% 70%", "p-detail")}
      <ul class="p-tile p-tags">${(s.tags || []).map((t) => `<li data-role="card">${k.esc(t)}</li>`).join("")}</ul>
      <div class="p-tile p-brand"><span data-role="micro">${k.esc(k.brand)}</span><span data-role="micro">${k.esc(k.site)}</span></div>
      ${crop(s.desktop, "50% 100%", "p-extra")}
    </div>`,

  cover: (s, k) => `
    <div class="safe p-grid p-grid--cover">
      <div class="p-tile p-title">
        <p data-role="micro" class="p-eyebrow">${k.esc(k.series)} · ${k.counter}</p>
        <h1 data-role="display">${k.rich(s.title)}</h1>
      </div>
      ${crop(s.image, "0% 0%", "p-hero")}
      <ol class="p-tile p-steps">${(s.points || []).map((t, i) => `<li data-role="card"><b data-role="micro">0${i + 1}</b>${k.esc(t)}</li>`).join("")}</ol>
      <div class="p-tile p-info"><p data-role="body">${k.esc(s.lead)}</p></div>
      <div class="p-tile p-brand"><span data-role="micro">${k.esc(k.brand)}</span><span data-role="micro">Kaydırın →</span></div>
      ${crop(s.mobile || s.image, "50% 30%", "p-extra")}
    </div>`,
};
