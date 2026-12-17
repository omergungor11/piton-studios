// Yön B — Tam kadraj: ekran görüntüsü fotoğraf gibi kullanılır; büyütülür, döndürülür,
// kenara taşar ve alttan zemine erir. Metin görselin altında kendi satırında, afiş düzeninde.
const head = (left, right = "") => `
  <header class="k-top" data-over-media data-scrim="#666666">
    <span data-role="micro">${left}</span><span data-role="micro">${right}</span>
  </header>`;

export default {
  project: (s, k) => `
    <div class="k-wrap">
      <div class="k-media">
        <figure class="k-shot"><img src="${s.desktop}" alt=""></figure>
        ${s.mobile ? `<figure class="k-inset"><img src="${s.mobile}" alt=""></figure>` : ""}
      </div>
      <div class="k-text">
        <p data-role="micro" class="k-meta"><span>${k.esc(s.name)}</span><span>${k.esc(s.sector)} · ${k.esc(s.year)}</span></p>
        <h1 data-role="display">${k.rich(s.title)}</h1>
        <p data-role="lead" class="k-sub">${k.esc(s.summary)}</p>
      </div>
    </div>
    ${head(`${k.esc(k.brand)} / ${k.esc(k.series)}`)}`,

  cover: (s, k) => `
    <div class="k-wrap">
      <div class="k-media"><figure class="k-shot k-shot--cover"><img src="${s.image}" alt=""></figure></div>
      <div class="k-text">
        <p data-role="micro" class="k-meta"><span>${k.esc(s.eyebrow)}</span></p>
        <h1 data-role="display">${k.rich(s.title)}</h1>
        <p data-role="lead" class="k-sub">${k.esc(s.lead)}</p>
      </div>
    </div>
    ${head(`${k.esc(k.brand)} / ${k.esc(k.series)}`, k.counter)}`,
};
