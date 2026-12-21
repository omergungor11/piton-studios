// Büyüme satırı (Google reklamları · Sosyal medya reklamı · Aramada görünmek) için üç anlatım yönü.
// satir.html?by=A|B|C → yalnız Büyüme satırını bu yönle çizer (data-id hizmet-buyume-<yön>).
// Kural: başka markanın arayüzü/logosu çizilmez (Google, Instagram ekranı yok); kutular, karo ikonlar, kendi şemamız.
// A · Akış: Otomasyon / Size özel program karelerinin kutu dili (bir şey olur → ne olur).
// B · Şema: büyük geometrik çizim (harita halkaları, hedef halkaları, sıralama merdiveni), az kelime.
// C · Zaman: saat ve gün üzerinden anlatım (ne zaman arar, ne zaman görür).
window.BY_GRAF = ({ IKK, CIZ }) => {
  const HUE = "hsl(from hsl(var(--h)) h s calc(l + 18))";
  const big = (k, px = 150, m = "-20px 0 -10px") => IKK(k).replace("<img", `<img style="width:${px}px;height:${px}px;margin:${m}"`);
  const lbl = (t, x, y, st = "") => `<div style="position:absolute;left:${x}px;top:${y}px;font:400 28px Inter;color:rgba(244,242,238,.55);${st}">${t}</div>`;
  const chip = (k, t) => `<div style="flex:1;display:flex;align-items:center;gap:8px;height:104px;border-radius:24px;border:1.5px solid rgba(244,242,238,.14);background:rgba(244,242,238,.04);font:300 32px Outfit;letter-spacing:-.02em;padding-right:14px">${IKK(k).replace("<img", '<img style="width:92px;height:92px;margin:-6px -8px -6px -4px"')}${t}</div>`;
  // yalancı rastgele (her render aynı)
  const rnd = (i) => { const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); };

  return {
    // ───────── A · Akış ─────────
    "A-g": () => CIZ('<path d="M540 770 L540 860"/><circle cx="540" cy="860" r="8" fill="#f4f2ee" stroke="none"/>')
      + `<div class="bx" style="left:98px;top:640px;width:884px;height:130px">${IKK("x-magnifying-glass")}<span style="flex:1;font-size:40px">Lefkoşa'da çiçekçi</span><span class="k hue" style="margin:0">Biri arıyor</span></div>`
      + `<div class="bx col" style="left:98px;top:860px;width:884px;height:420px;align-items:stretch;text-align:left;justify-content:flex-start;padding:28px 34px 34px">
          <div style="display:flex;align-items:center;gap:14px">${IKK("x-storefront")}<span style="font-size:46px;flex:1">Sizin dükkânınız</span><span style="font:500 24px Inter;color:${HUE};border:1.5px solid currentColor;border-radius:99px;padding:8px 16px">İlk sırada</span></div>
          <div class="k" style="margin:18px 0 0 4px">Tam aradığı anda, üç yoldan size ulaşır</div>
          <div style="display:flex;gap:16px;margin-top:34px">${chip("x-phone", "Ara")}${chip("x-map-pin", "Yol tarifi")}${chip("x-browsers", "Site")}</div></div>`,
    "A-s": () => CIZ([640, 790, 940].map((y) => `<path d="M498 ${y + 60} C560 ${y + 60} 550 870 610 870"/><circle cx="498" cy="${y + 60}" r="7" fill="rgba(244,242,238,.5)" stroke="none"/>`).join("") + '<circle cx="610" cy="870" r="8" fill="#f4f2ee" stroke="none"/>')
      + [["x-map-pin", "Girne", 640], ["x-users-three", "25–45 yaş", 790], ["x-sparkle", "Kahve seven", 940]].map(([k, t, y]) => `<div class="bx" style="left:98px;top:${y}px;width:400px;height:120px">${IKK(k)}${t}</div>`).join("")
      + `<div class="bx col" style="left:610px;top:660px;width:372px;height:420px">${big("x-target", 170)}<div style="font-size:46px">Kampanyanız</div><div class="k">Yalnız onlara</div></div>`
      + `<div class="bx" style="left:98px;top:1150px;width:884px;height:130px">${IKK("x-clock")}<span style="flex:1;font-size:36px">Akşam, telefona en çok bakılan saatte</span></div>`,
    "A-a": () => CIZ('<path d="M540 770 C540 820 308 810 308 860"/><path d="M540 770 C540 820 772 810 772 860"/><path d="M308 980 C308 1030 540 1020 540 1070"/><path d="M772 980 C772 1030 540 1020 540 1070"/><circle cx="540" cy="770" r="7" fill="rgba(244,242,238,.5)" stroke="none"/><circle cx="540" cy="1070" r="8" fill="#f4f2ee" stroke="none"/>')
      + `<div class="bx" style="left:98px;top:640px;width:884px;height:130px">${IKK("x-magnifying-glass")}<span style="flex:1;font-size:37px">Bilecik'te kasko nereden yapılır?</span></div>`
      + [["x-browsers", "Arama sonuçları", 98], ["x-sparkle", "Yapay zekâ cevabı", 562]].map(([k, t, x]) => `<div class="bx" style="left:${x}px;top:860px;width:420px;height:120px;font-size:33px">${IKK(k)}${t}</div>`).join("")
      + `<div class="bx" style="left:98px;top:1070px;width:884px;height:200px;gap:20px;border-color:${HUE}">${big("x-crown", 150, "0 -6px 0 0")}<div><div style="font-size:56px">Sizin adınız</div><div class="k" style="margin-top:10px">İkisinde de öne çıkar</div></div></div>`,

    // ───────── B · Şema ─────────
    "B-g": () => {
      const cx = 540, cy = 980, dots = [], hot = [3, 11, 19];
      for (let i = 0; i < 34; i++) { const a = rnd(i) * Math.PI * 2, r = 130 + rnd(i + 99) * 230; dots.push([cx + Math.cos(a) * r * 1.25, cy + Math.sin(a) * r * .82, hot.includes(i)]); }
      return `<svg class="ln2" viewBox="0 0 1080 1350" fill="none">
          <defs><radialGradient id="bg-g"><stop offset="0" stop-color="hsl(var(--h))" stop-opacity=".35"/><stop offset="1" stop-color="hsl(var(--h))" stop-opacity="0"/></radialGradient></defs>
          <ellipse cx="${cx}" cy="${cy}" rx="470" ry="310" fill="url(#bg-g)"/>
          ${[[150, .55], [300, .32], [450, .18]].map(([r, o]) => `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * .66}" stroke="${HUE}" stroke-opacity="${o}" stroke-width="2.5"/>`).join("")}
          ${dots.filter((d) => d[2]).map(([x, y]) => `<path d="M${x} ${y} L${cx} ${cy}" stroke="${HUE}" stroke-width="2.5" stroke-dasharray="2 10" stroke-linecap="round"/>`).join("")}
          ${dots.map(([x, y, h]) => h ? `<circle cx="${x}" cy="${y}" r="16" fill="${HUE}"/><circle cx="${x}" cy="${y}" r="30" stroke="${HUE}" stroke-opacity=".5" stroke-width="2"/>` : `<circle cx="${x}" cy="${y}" r="9" fill="rgba(244,242,238,.28)"/>`).join("")}
        </svg>
        <div style="position:absolute;left:${cx - 85}px;top:${cy - 95}px">${big("x-map-pin", 170, "0")}</div>
        <div style="position:absolute;left:${cx - 120}px;width:240px;top:${cy + 92}px;text-align:center;font:300 38px Outfit;letter-spacing:-.02em;background:#0b0a0b;border-radius:99px;padding:6px 0">Dükkânınız</div>
        ${lbl("Yakınınızda arayanlar", 98, 640)}${lbl("● size ulaşır", 98, 684, `color:${HUE}`)}`;
    },
    "B-s": () => {
      const cx = 380, cy = 990, RS = [[320, "Herkes", .05], [240, "Girne", .1], [160, "25–45 yaş", .18], [80, "Kahve seven", .34]];
      return `<svg class="ln2" viewBox="0 0 1080 1350" fill="none">
          ${RS.map(([r, , o]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="hsl(var(--h) / ${o})" stroke="${HUE}" stroke-opacity=".45" stroke-width="2"/>`).join("")}
          ${RS.map(([r]) => `<path d="M${cx} ${cy - r} L760 ${cy - r}" stroke="rgba(244,242,238,.3)" stroke-width="2"/><circle cx="${cx}" cy="${cy - r}" r="6" fill="#f4f2ee"/>`).join("")}
          <path d="M${cx + 40} ${cy} L760 ${cy}" stroke="${HUE}" stroke-width="2.5"/>
        </svg>
        <div style="position:absolute;left:${cx - 62}px;top:${cy - 62}px">${big("x-target", 124, "0")}</div>
        ${RS.map(([r, t], i) => `<div style="position:absolute;left:778px;top:${cy - r - 24}px;font:300 ${i === 3 ? 38 : 34}px Outfit;letter-spacing:-.02em;color:rgba(244,242,238,${.45 + i * .17})">${t}</div>`).join("")}
        <div style="position:absolute;left:778px;top:${cy - 26}px;font:400 40px Outfit;letter-spacing:-.02em;color:${HUE}">Kampanyanız</div>
        ${lbl("Halka daraldıkça reklam isabetli olur", 98, 620)}`;
    },
    "B-a": () => {
      const y0 = 670, step = 128, w = [0, 620, 520, 580, 450];
      return CIZ(`<path d="M960 ${y0 + 3 * step + 52} C1030 ${y0 + 3 * step + 52} 1030 ${y0 + 52} 960 ${y0 + 52}" stroke="${HUE}" stroke-opacity=".9" stroke-dasharray="3 12"/><path d="M976 ${y0 + 38} L960 ${y0 + 52} L976 ${y0 + 66}" stroke="${HUE}"/>`)
        + `<div class="bx" style="left:98px;top:${y0}px;width:850px;height:108px;gap:12px;border-color:${HUE};background:hsl(var(--h) / .16)"><span style="width:64px;text-align:center;font:300 44px Outfit;color:${HUE}">1</span>${IKK("x-crown")}<span style="flex:1;font-size:44px">Sizin adınız</span></div>`
        + [1, 2, 3, 4].map((i) => `<div style="position:absolute;left:98px;top:${y0 + i * step}px;width:850px;height:108px;display:flex;align-items:center;gap:30px;border-radius:30px;border:1.5px solid rgba(244,242,238,.08)">
            <span style="width:64px;margin-left:10px;text-align:center;font:300 40px Outfit;color:rgba(244,242,238,.35)">${i + 1}</span>
            <div style="display:flex;flex-direction:column;gap:14px"><i style="display:block;width:${w[i]}px;height:16px;border-radius:9px;background:rgba(244,242,238,.16)"></i><i style="display:block;width:${w[i] * .6}px;height:12px;border-radius:7px;background:rgba(244,242,238,.08)"></i></div></div>`).join("")
        + lbl("Aramada da, yapay zekâ cevabında da", 98, 614);
    },

    // ───────── C · Zaman ─────────
    "C-g": () => CIZ('<path d="M170 690 L170 1200"/>' + [690, 945, 1200].map((y, i) => `<circle cx="170" cy="${y}" r="${i === 1 ? 14 : 9}" fill="${i === 1 ? HUE : "#f4f2ee"}" stroke="none"/>`).join(""))
      + [["09:12", "Lefkoşa'da çiçekçi arar", "x-magnifying-glass", 640], ["09:12", "İlk sırada sizi görür", "x-storefront", 895], ["09:14", "Telefonunuz çalar", "x-phone", 1150]].map(([t, s, k, y], i) => `
        <div style="position:absolute;left:220px;top:${y}px;width:762px;display:flex;align-items:center;gap:20px">
          <div style="flex:1"><div style="font:300 60px/1 Outfit;letter-spacing:-.03em;color:${i === 1 ? HUE : "#f4f2ee"}">${t}</div><div style="font:300 36px Outfit;letter-spacing:-.02em;margin-top:12px;color:rgba(244,242,238,.8)">${s}</div></div>${IKK(k).replace("<img", '<img style="width:120px;height:120px"')}</div>`).join(""),
    "C-s": () => {
      // telefon kullanımı (örnek eğri, rakamsız): akşam yükselir; reklam 19–22 arası
      const H = [14, 8, 5, 4, 4, 6, 14, 30, 42, 46, 48, 52, 58, 52, 48, 50, 54, 60, 70, 86, 96, 92, 70, 36];
      return `<div style="position:absolute;left:98px;top:640px;display:flex;gap:14px">${["Girne", "25–45 yaş", "Kahve seven"].map((t) => `<span style="font:300 34px Outfit;letter-spacing:-.02em;padding:14px 26px;border-radius:99px;border:1.5px solid rgba(244,242,238,.2)">${t}</span>`).join("")}</div>
        <div style="position:absolute;left:98px;top:810px;width:884px;height:330px;display:flex;align-items:flex-end;gap:8px;border-bottom:1.5px solid rgba(244,242,238,.25)">
          ${H.map((h, i) => `<i style="flex:1;height:${h}%;border-radius:8px 8px 0 0;background:${i >= 19 && i <= 21 ? HUE : "rgba(244,242,238,.14)"}"></i>`).join("")}</div>
        <div style="position:absolute;left:${98 + 19 * 37}px;top:760px;display:flex;align-items:center;gap:8px;font:400 28px Inter;color:${HUE}"><svg viewBox="0 0 256 256" width="30" height="30" style="fill:currentColor">${window.PH["x-clock"].fill}</svg>Reklamınız</div>
        ${[["Gece", 0], ["Sabah", 6], ["Öğle", 12], ["Akşam", 18]].map(([t, h]) => `<div style="position:absolute;left:${98 + h * 37}px;top:1158px;font:400 26px Inter;color:rgba(244,242,238,.45)">${t}</div>`).join("")}
        ${lbl("Telefona en çok bakılan saatte görünür", 98, 1220, "color:rgba(244,242,238,.7)")}`;
    },
    "C-a": () => `<div style="position:absolute;left:98px;top:600px;font:300 150px/1 Outfit;color:${HUE};opacity:.8">“</div>
      <div style="position:absolute;left:98px;top:700px;width:884px;font:300 62px/1.12 Outfit;letter-spacing:-.03em">Bilecik'te kasko nereden yapılır?</div>
      ${CIZ('<path d="M120 900 L120 1010"/><path d="M106 996 L120 1012 L134 996"/>')}
      <div style="position:absolute;left:98px;top:1040px;font:300 120px/1 Outfit;letter-spacing:-.05em;color:${HUE}">Sizin adınız.</div>
      ${lbl("Aramada da, yapay zekâ cevabında da", 98, 1190)}`,
  };
};
