// Yapay zekâ satırı, B · Şema dilinde (Büyüme satırıyla aynı: büyük geometrik çizim, az kelime, kendi çizimimiz).
// Danışmanlık = işler matrisi (zaman alıyor × her gün tekrar ediyor; sağ üst yapay zekâya uygun),
// Programınıza yapay zekâ = programın kayıt satırlarından beslenen yapay zekâ modülü,
// Eğitim = dört basamakta işin bizden size geçişi.
window.YZ_GRAF = ({ IKK }) => {
  const HUE = "hsl(from hsl(var(--h)) h s calc(l + 18))";
  const G = (a) => `rgba(244,242,238,${a})`;
  const lbl = (t, x, y, st = "") => `<div style="position:absolute;left:${x}px;top:${y}px;font:400 28px Inter;color:${G(.55)};${st}">${t}</div>`;
  const big = (k, px, st = "") => IKK(k).replace("<img", `<img style="width:${px}px;height:${px}px;${st}"`);
  return {
    "Y-d": () => {
      const x0 = 150, y0 = 660, W = 830, H = 590, mx = x0 + W / 2, my = y0 + H / 2;
      // [ad, x 0–1 (tekrar), y 0–1 (zaman), uygun mu]
      const D = [["Sık sorulan sorular", .82, .85, 1], ["Teklif taslağı", .64, .6, 1], ["Müşteriyle pazarlık", .2, .62, 0], ["Ürün seçimi", .18, .26, 0], ["Kargo bildirimi", .76, .2, 0]];
      const P = ([, u, v]) => [x0 + u * W, y0 + H - v * H];
      return `<svg class="ln2" viewBox="0 0 1080 1350" fill="none">
          <rect x="${mx}" y="${y0}" width="${W / 2}" height="${H / 2}" rx="26" fill="hsl(var(--h) / .2)" stroke="${HUE}" stroke-opacity=".55" stroke-width="2"/>
          <path d="M${x0} ${y0} L${x0} ${y0 + H} L${x0 + W} ${y0 + H}" stroke="${G(.35)}" stroke-width="2.5"/>
          <path d="M${x0 + W - 14} ${y0 + H - 12} L${x0 + W} ${y0 + H} L${x0 + W - 14} ${y0 + H + 12}M${x0 - 12} ${y0 + 14} L${x0} ${y0} L${x0 + 12} ${y0 + 14}" stroke="${G(.35)}" stroke-width="2.5"/>
          <path d="M${mx} ${y0 + 20} L${mx} ${y0 + H}M${x0} ${my} L${x0 + W - 20} ${my}" stroke="${G(.12)}" stroke-width="2" stroke-dasharray="3 10"/>
          ${D.map((d) => { const [x, y] = P(d); return d[3] ? `<circle cx="${x}" cy="${y}" r="17" fill="${HUE}"/><circle cx="${x}" cy="${y}" r="32" stroke="${HUE}" stroke-opacity=".5" stroke-width="2"/>` : `<circle cx="${x}" cy="${y}" r="13" fill="${G(.4)}"/>`; }).join("")}
        </svg>
        <div style="position:absolute;left:${mx + 24}px;top:${y0 + 22}px;display:flex;align-items:center;gap:6px;font:400 28px Inter;color:${HUE}">${big("x-sparkle", 70, "margin:-8px -4px -8px -10px")}Yapay zekâya uygun</div>
        ${D.map((d) => { const [x, y] = P(d); return `<div style="position:absolute;left:${x}px;transform:translateX(-50%);white-space:nowrap;top:${y + 34}px;font:300 31px Outfit;letter-spacing:-.02em;color:${d[3] ? "#f4f2ee" : G(.6)}">${d[0]}</div>`; }).join("")}
        ${lbl("Zaman alıyor", x0 - 4, y0 - 52)}${lbl("Her gün tekrar ediyor", x0 + W - 300, y0 + H + 18, "width:300px;text-align:right")}`;
    },
    "Y-p": () => {
      const fx = 98, fy = 680, fw = 620, rows = [0, 1, 2, 3, 4], rh = 104, cx = 870, cy = 935;
      return `<svg class="ln2" viewBox="0 0 1080 1350" fill="none">
          ${[0, 1, 3].map((i) => `<path d="M${fx + fw - 30} ${fy + 70 + i * rh + 32} C${cx - 120} ${fy + 70 + i * rh + 32} ${cx - 160} ${cy} ${cx - 95} ${cy}" stroke="${HUE}" stroke-width="2.5" stroke-dasharray="3 11" stroke-linecap="round"/><circle cx="${fx + fw - 30}" cy="${fy + 70 + i * rh + 32}" r="7" fill="${HUE}"/>`).join("")}
          <circle cx="${cx}" cy="${cy}" r="140" fill="hsl(var(--h) / .16)" stroke="${HUE}" stroke-opacity=".5" stroke-width="2"/>
          <circle cx="${cx}" cy="${cy}" r="200" stroke="${HUE}" stroke-opacity=".18" stroke-width="2"/>
        </svg>
        <div style="position:absolute;left:${fx}px;top:${fy}px;width:${fw}px;height:${70 + rows.length * rh}px;border-radius:30px;border:1.5px solid ${G(.16)};background:${G(.03)}"></div>
        ${lbl("Programınız", fx + 30, fy + 22)}
        ${rows.map((i) => `<div style="position:absolute;left:${fx + 30}px;top:${fy + 70 + i * rh}px;width:${fw - 90}px;height:64px;display:flex;align-items:center;gap:22px;border-top:1px solid ${G(.08)};padding-top:0">
            <i style="display:block;width:34px;height:34px;border-radius:10px;background:${G(.12)}"></i>
            <div style="display:flex;flex-direction:column;gap:10px"><i style="display:block;width:${[300, 250, 330, 210, 280][i]}px;height:14px;border-radius:8px;background:${G(.16)}"></i><i style="display:block;width:${[180, 140, 200, 120, 160][i]}px;height:10px;border-radius:6px;background:${G(.08)}"></i></div></div>`).join("")}
        <div style="position:absolute;left:${cx - 75}px;top:${cy - 75}px">${big("ai-integration", 150)}</div>
        <div style="position:absolute;left:${cx - 170}px;width:340px;top:${cy + 215}px;text-align:center;font:300 34px/1.2 Outfit;letter-spacing:-.02em">Kendi kayıtlarınızdan<br><span style="color:${HUE}">cevap verir</span></div>`;
    },
    "Y-e": () => {
      const S = [["Biz gösteririz", 92], ["Birlikte yaparız", 60], ["Siz yaparsınız", 24], ["Siz yürütürsünüz", 0]], y0 = 720, step = 140, w = 884;
      return `<div style="position:absolute;left:98px;top:630px;display:flex;gap:30px;font:400 28px Inter;color:${G(.6)}">
          <span style="display:flex;align-items:center;gap:10px"><i style="width:20px;height:20px;border-radius:6px;background:${HUE}"></i>Biz</span>
          <span style="display:flex;align-items:center;gap:10px"><i style="width:20px;height:20px;border-radius:6px;background:${G(.85)}"></i>Siz</span></div>
        ${S.map(([t, b], i) => `<div style="position:absolute;left:98px;top:${y0 + i * step}px;width:${w}px">
            <div style="display:flex;justify-content:space-between;font:300 34px Outfit;letter-spacing:-.02em;margin-bottom:14px"><span>${t}</span><span style="font:400 26px Inter;color:${G(.45)}">${i + 1}. adım</span></div>
            <div style="display:flex;height:34px;border-radius:12px;overflow:hidden;gap:${b && b < 100 ? 4 : 0}px">
              ${b ? `<i style="width:${b}%;background:${HUE}"></i>` : ""}<i style="flex:1;background:${G(.85)}"></i></div></div>`).join("")}
        ${lbl("Her adımda iş biraz daha sizde", 98, y0 + 4 * step + 4)}`;
    },
  };
};
