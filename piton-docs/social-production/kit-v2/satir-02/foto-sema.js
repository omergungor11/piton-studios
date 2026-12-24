// Fotoğraflı konu satırlarının 2. ve 3. gönderisi: A · Şema (Ömer seçti, 2026-12-21; karşılaştırma aday/foto-ic/karsilastir.html).
// Hizmet satırlarının şema dili: çizgi + seramik karo ikon, az kelime, kendi çizimimiz. Renk yok (fotoğraf zemin); vurgu beyaz, gerisi soluk.
// Kare koordinatı 1080×1440 (proje-uclu.html tuvali). proje-uclu.html, P girdisinin slug'ı burada varsa alt yazı yerine bunu çizer.
window.FOTO_SEMA = (() => {
  const G = (a) => `rgba(244,242,238,${a})`;
  const IK = (k, px, st = "") => `<img src="/aday/hizmet-c/ik3/ik3-karo-${k}.png" style="display:block;width:${px}px;height:${px}px;${st}" alt="">`;
  const at = (x, y, html, st = "") => `<div style="position:absolute;left:${x}px;top:${y}px;${st}">${html}</div>`;
  const H = (t) => `<div style="position:absolute;left:98px;right:98px;top:190px;font:300 88px/1.02 Outfit;letter-spacing:-.04em">${t}</div>`;
  const lbl = (t, st = "") => `<div style="font:400 30px/1.3 Inter;color:${G(.55)};${st}">${t}</div>`;
  const ttl = (t, on = 1, st = "") => `<div style="font:300 52px/1.1 Outfit;letter-spacing:-.03em;color:${on ? "#f4f2ee" : G(.55)};${st}">${t}</div>`;
  const svg = (d) => `<svg style="position:absolute;inset:0" width="1080" height="1440" fill="none">${d}</svg>`;
  const dash = (d, a = .3) => `<path d="${d}" stroke="${G(a)}" stroke-width="2.5" stroke-dasharray="3 11" stroke-linecap="round"/>`;
  const line = (d, a = .35) => `<path d="${d}" stroke="${G(a)}" stroke-width="2.5" stroke-linecap="round"/>`;
  // Dikey adım listesi: [ikon, başlık, açıklama, vurgu]
  const adim = (S, y0 = 560, st = 250) => svg(dash(`M178 ${y0 + 100} L178 ${y0 + 60 + st * (S.length - 1)}`)) +
    S.map(([k, t, d, on], i) => at(98, y0 + i * st, `<div style="display:flex;align-items:center;gap:34px">${IK(k, 160, "margin:-10px")}<div>${ttl(t, on ?? 1)}${lbl(d, "margin-top:10px")}</div></div>`)).join("");
  // İki şerit karşılaştırma: [etiket, [[ikon, metin, açık mı]...]]
  const serit = (L, y0 = 560, gap = 380) => L.map(([e, N], i) => {
    const y = y0 + i * gap, xs = [98, 418, 738];
    return lbl(e, `position:absolute;left:98px;top:${y}px`) +
      svg(N.slice(1).map((_, j) => (N[j + 1][2] ? line : dash)(`M${xs[j] + 175} ${y + 140} L${xs[j + 1] + 70} ${y + 140}`, N[j + 1][2] ? .4 : .25)).join("")) +
      N.map(([k, t, on], j) => at(xs[j], y + 60, `${IK(k, 160, `margin:0 0 6px -10px;${on ? "" : "opacity:.55"}`)}<div style="font:300 36px/1.15 Outfit;letter-spacing:-.02em;width:250px;color:${on ? "#f4f2ee" : G(.55)}">${t}</div>`)).join("");
  }).join("");

  // İki kolon karşılaştırma: [[ikon, başlık, [maddeler], vurgu], ...]
  const kolon = (K, y0 = 560) => svg(line(`M540 ${y0 + 20} L540 ${y0 + 640}`, .18)) + K.map(([k, t, L, on], i) => at(98 + i * 482, y0,
    `${IK(k, 160, `margin:0 0 10px -10px;${on ? "" : "opacity:.6"}`)}${ttl(t, on, "font-size:46px")}<div style="margin-top:26px;border-top:1px solid ${G(.2)}">${L.map((m) => `<div style="padding:20px 0;border-bottom:1px solid ${G(.2)};font:400 30px/1.25 Inter;color:${on ? G(.85) : G(.6)}">${m}</div>`).join("")}</div>`, "width:400px")).join("");
  // 2×2 düğüm: [ikon, ad, alt satır]
  const dortlu = (D, y0 = 560) => D.map(([k, t, d], i) => at(98 + (i % 2) * 482, y0 + Math.floor(i / 2) * 330,
    `${IK(k, 160, "margin:0 0 6px -10px")}${ttl(t, 1, "font-size:46px")}${lbl(d, "margin-top:10px")}<div style="margin-top:22px;width:330px;border-bottom:2px dashed ${G(.3)};height:2px"></div>`, "width:400px")).join("");

  return {
    // Sahiplik (2026-12-21): Piton'un teslim politikasına dayanmaz, müşterinin kendi kontrol listesi.
    sahip: [
      () => H(`Dört şey<br><span style="color:${G(.45)}">sizin adınıza olmalı.</span>`) + dortlu([
        ["web-design", "Alan adı", "Yenileme kimin hesabında"],
        ["cloud-ecosystem", "Sunucu hesabı", "Site nerede duruyor"],
        ["custom-software", "Kod", "Bir kopyası sizde mi"],
        ["x-paper-plane-tilt", "E-posta", "info@ adresiniz kimde"]]) +
        lbl("Her birinin yanına bir ad yazın.", "position:absolute;left:98px;top:1250px"),
      () => H(`Yapan kaybolursa<br><span style="color:${G(.45)}">ne olur?</span>`) + serit([
        ["Hesaplar onun adına", [["web-design", "Alan adı onun hesabında", 1], ["x-clock", "Yenileme günü geçer", 0], ["x-x-circle", "Site kapanır", 0]]],
        ["Hesaplar sizin adınıza", [["web-design", "Alan adı sizin hesabınızda", 1], ["x-users-three", "Başka biri devralır", 1], ["x-check-circle", "Site açık kalır", 1]]]])],
    // Yapay zekâ ve site (2026-12-21): başka markanın adı/arayüzü yok.
    yzsite: [
      () => H(`Neyi hızlandırır,<br><span style="color:${G(.45)}">neyi bilemez?</span>`) + kolon([
        ["x-sparkle", "Hızlandırır", ["İlk taslak", "Metin önerisi", "Tekrar eden kod"], 1],
        ["x-users-three", "Bilemez", ["Müşterinizin ne aradığı", "Yasal metinleriniz", "Site açıldıktan sonrası"], 0]]),
      () => H(`İkisi birlikte<br><span style="color:${G(.45)}">daha hızlı.</span>`) + adim([
        ["x-sparkle", "Yapay zekâ taslağı çıkarır", "Hızlı, ilk hâli"],
        ["x-users-three", "İşinize göre düzeltiriz", "Müşterinin yolu, dil, yasal metin"],
        ["x-check-circle", "Siz bakar, onaylarsınız", "Yayına sizin onayınızla çıkar"]])],
    danisma: [
      () => H(`Önce işinizi<br><span style="color:${G(.45)}">dinleriz.</span>`) + adim([
        ["x-users-three", "Dinleriz", "Gün nasıl geçiyor, iş nerede tıkanıyor"],
        ["x-chart-bar", "Hesaplarız", "Kazandıracağı zaman, tutacağı para"],
        ["x-file-plus", "Yazarız", "Adım adım yol haritası"]]),
      () => {
        const cx = 540, t = 560;
        return H(`Gerekmiyorsa<br><span style="color:${G(.45)}">gerekmiyor deriz.</span>`) +
          at(cx - 260, t, `${ttl("Bir iş, bir soru:")}${lbl("zaman kazandırır mı?", "margin-top:8px")}`, "width:520px;text-align:center") +
          svg(line(`M${cx} ${t + 140} L${cx} ${t + 210} M${cx} ${t + 210} C${cx} ${t + 270} 300 ${t + 260} 300 ${t + 340} M${cx} ${t + 210} C${cx} ${t + 270} 780 ${t + 260} 780 ${t + 340}`)) +
          at(120, t + 360, `${IK("x-check-circle", 160, "margin:0 auto")}${ttl("Evet", 1, "margin-top:4px")}${lbl("Sık sorulan sorular,<br>teklif taslağı", "margin-top:14px")}`, "width:360px;text-align:center") +
          at(600, t + 360, `${IK("x-x-circle", 160, "margin:0 auto;opacity:.6")}${ttl("Hayır", 0, "margin-top:4px")}${lbl("Müşteriyle pazarlık,<br>ürün seçimi", "margin-top:14px")}`, "width:360px;text-align:center") +
          lbl("Hayır çıkarsa söyleriz, kurmayız.", "position:absolute;left:98px;right:98px;top:1250px;text-align:center");
      }],
    bulut: [
      () => H(`Bilgisayar bozulunca<br><span style="color:${G(.45)}">ne olur?</span>`) + serit([
        ["Kayıtlar tek bilgisayarda", [["x-desktop", "Bilgisayar bozuldu", 1], ["x-x-circle", "Kayıtlar onunla gitti", 0]]],
        ["Kayıtlar merkezde", [["x-desktop", "Bilgisayar bozuldu", 1], ["x-cloud-arrow-up", "Kayıtlar merkezde duruyor", 1], ["x-check-circle", "Yeni bilgisayardan açılır", 1]]]]),
      () => H(`Dükkân kapansa da<br><span style="color:${G(.45)}">kayıtlar açık.</span>`) + adim([
        ["x-storefront", "Dükkânda", "Gün içinde satış, sipariş, fatura"],
        ["x-desktop", "Evde", "Akşam aynı kayıtlar, aynı hâliyle"],
        ["x-device-mobile", "Yolda", "Telefondan bakılır"]]) +
        lbl("Üç yerde de aynı kayıt", "position:absolute;left:98px;top:1300px")],
    rag: [
      () => {
        const D = [["x-receipt", "Fiyat listesi"], ["x-file-plus", "Sözleşmeler"], ["x-package", "Ürün kataloğu"]], y0 = 560, st = 220, cx = 800, cy = y0 + st + 80;
        return H(`Belgeler<br><span style="color:${G(.45)}">sizin sisteminizde.</span>`) +
          svg(D.map((_, i) => line(`M420 ${y0 + i * st + 80} C${cx - 160} ${y0 + i * st + 80} ${cx - 200} ${cy} ${cx - 110} ${cy}`, .3)).join("") +
            `<circle cx="${cx}" cy="${cy}" r="175" stroke="${G(.18)}" stroke-width="2"/>`) +
          D.map(([k, t], i) => at(98, y0 + i * st, `<div style="display:flex;align-items:center;gap:26px">${IK(k, 160, "margin:-10px")}${ttl(t, 1, "font-size:44px")}</div>`)).join("") +
          at(cx - 90, cy - 90, IK("ai-integration", 180)) +
          at(cx - 170, cy + 200, `${ttl("Firmanızın<br>yapay zekâsı", 1, "font-size:40px")}`, "width:340px;text-align:center") +
          lbl("Yalnız sizin belgelerinizle çalışır", "position:absolute;left:98px;top:1300px");
      },
      () => H(`Sorarsınız,<br><span style="color:${G(.45)}">kaynağıyla cevaplar.</span>`) + adim([
        ["x-magnifying-glass", "Çalışanınız sorar", "Örnek: “Bu üründe iade var mı?”"],
        ["ai-integration", "Belgelerden cevap gelir", "Sizin yazdığınız kurala göre"],
        ["x-file-plus", "Kaynağı yanında", "Örnek: “Satış sözleşmesi, iade maddesi”"]])],
    model: [
      () => {
        const x = 98, y = 560, w = 884, h = 640;
        return H(`Sunucu<br><span style="color:${G(.45)}">sizin ofisinizde.</span>`) +
          svg(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="34" stroke="${G(.35)}" stroke-width="2.5" stroke-dasharray="10 12"/>` +
            line(`M${x + 290} ${y + 300} L${x + 590} ${y + 300}`, .4) + dash(`M${x + w + 2} ${y + 300} L${x + w + 80} ${y + 300}`, .2)) +
          lbl("Ofisiniz", `position:absolute;left:${x + 40}px;top:${y + 34}px`) +
          at(x + 80, y + 150, `${IK("x-users-three", 200, "margin:0 auto")}${ttl("Ekibiniz", 1, "font-size:44px;margin-top:6px")}`, "width:240px;text-align:center") +
          at(x + 560, y + 150, `${IK("ai-integration", 200, "margin:0 auto")}${ttl("Sunucudaki model", 1, "font-size:44px;margin-top:6px")}`, "width:280px;text-align:center") +
          lbl("Soru da cevap da bu çizginin içinde", `position:absolute;left:${x}px;top:${y + h + 40}px`);
      },
      () => H(`Veri<br><span style="color:${G(.45)}">içeride kalır.</span>`) + serit([
        ["Genel yapay zekâ servisi", [["x-users-three", "Soru sorulur", 1], ["x-paper-plane-tilt", "Firma dışındaki sunucuya gider", 0]]],
        ["Size özel model", [["x-users-three", "Soru sorulur", 1], ["x-shield-check", "Ofisteki sunucu cevaplar", 1], ["x-check-circle", "Bilgi dışarı çıkmaz", 1]]]])],
  };
})();
