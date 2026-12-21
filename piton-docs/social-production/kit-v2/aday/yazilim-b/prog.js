// Program penceresi v2: aynı alan öğeleri (müşteri, telefon, ürün, tutar, teslim) ekranlar arasında yer değiştirir; hepsi t'den (sn) hesaplanır.
// window.progBuild(el), window.progFrame(t), window.progDUR
(() => {
  const T0 = 3.5, T1 = 4.1, T2 = 6.8, FS = .15, GL = .46, DL = .16, FADE0 = 10.9, END = 11.35, DUR = 11.8;
  const VAL = { name: "Selin Arslan", phone: "0533 000 00 00", prod: "Tül perde, 2 pencere", amt: "12.400 ₺", date: "14 Ocak" };
  const TYPE = { name: [.3, .9], phone: [.95, 1.4], prod: [1.45, 2.0], amt: [2.05, 2.5], date: [2.55, 2.85] };
  // [ekran 0 (teklif/onay), ekran 1 (sipariş), ekran 2 (fatura)]: x, y, yazı boyu; r = sağ kenara hizalı
  const LAY = {
    name: [{ x: 148, y: 214, s: 52 }, { x: 44, y: 404, s: 42 }, { x: 44, y: 206, s: 46 }],
    phone: [{ x: 148, y: 282, s: 30 }, { x: 44, y: 458, s: 28 }, { x: 44, y: 266, s: 28 }],
    prod: [{ x: 168, y: 386, s: 40 }, { x: 140, y: 548, s: 40 }, { x: 136, y: 428, s: 36 }],
    amt: [{ x: 44, y: 548, s: 100 }, { x: 570, y: 404, s: 42 }, { x: 756, y: 574, s: 76, r: 1 }],
    date: [{ x: 560, y: 556, s: 50 }, { x: 80, y: 206, s: 108 }, { x: 500, y: 206, s: 46 }],
  };
  const SWL = [{ x: 44, y: 376, s: 88 }, { x: 44, y: 536, s: 76 }, { x: 44, y: 414, s: 68 }];
  const ORDER = ["name", "phone", "prod", "amt", "date"];
  // geçiş sırası (başlangıç gecikmesi = sıra * DL); müşteri adı ve telefon tek blok gibi birlikte gider
  let OFF = { 1: { date: 4, amt: 0, prod: 3, name: 3.5, phone: 3.5 }, 2: { date: 0, amt: .5, prod: 1, name: 1, phone: 1 } };
  const STEPS = [["Teklif", "M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6"], ["Onay", "M5 12.5l4.5 4.5L19 7.5"], ["Sipariş", "M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"], ["Fatura", "M6 3h12v18l-3-2-3 2-3-2-3 2zM9.5 8h5M9.5 12h5"]];
  const CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const cl = (x) => Math.max(0, Math.min(1, x)), ez = (x) => { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const seg = (t, a, b) => ez((t - a) / (b - a)), lerp = (a, b, k) => a + (b - a) * k;
  const BADGE = [["Taslak", "#d6d2c7", "rgba(255,255,255,.12)"], ["Onaylandı", "#7fdcae", "rgba(52,178,123,.18)"], ["Hazırlanıyor", "#f2bd62", "rgba(240,185,90,.18)"], ["Hazır", "#2b64c9", "rgba(43,100,201,.14)"]];
  const TITLES = ["Teklif", "Teklif", "Sipariş", "Fatura"], NOS = ["No. 0142 · 8 Ocak", "No. 0142 · 8 Ocak", "No. 0142 · 8 Ocak", "No. 0142 · 8 Ocak"];
  const HINT = ["Bilgiyi bir kere yazıyorsunuz.", "Onaylanınca sipariş aynı bilgiyle açıldı.", "Bir kere yazıldı, dört ekranda da aynı."];
  let R = {}; const cv = document.createElement("canvas").getContext("2d");
  const wcache = {};
  const width = (k, s) => { const key = k; if (!wcache[key]) { cv.font = "400 100px Outfit"; wcache[key] = cv.measureText(VAL[k]).width / 100; } return wcache[key] * s; };

  window.progBuild = (el) => {
    const px = (o) => Object.entries(o).map(([k, v]) => `${k}:${v}px`).join(";");
    el.innerHTML = `
    <div class="pw-top"><i class="dot"></i><i class="dot"></i><i class="dot"></i><span class="nm">Atölye Perde</span><span class="one">Tek yerde</span></div>
    <div class="pw-steps"><div class="pw-rail"><s></s></div>${STEPS.map(([n, d], i) => `<div class="pw-st" style="left:${110 + i * 680 / 3}px"><b><svg viewBox="0 0 24 24"><path d="${d}"/></svg></b><span>${n}</span></div>`).join("")}</div>
    <div class="pw-card">
      <div class="ch t-ttl"></div><div class="ch t-no"></div><div class="ch badge"></div>
      <div class="gA">
        <div class="ch lb" style="left:44px;top:176px">Müşteri</div><div class="ch av" style="left:44px;top:208px">SA</div>
        <div class="ch hr" style="top:160px"></div><div class="ch hr" style="top:322px"></div><div class="ch hr" style="top:488px"></div>
        <div class="ch lb" style="left:44px;top:342px">Ürün</div><div class="ch" data-sub style="left:168px;top:440px;font:400 26px/1 Outfit;opacity:.55">2 adet · ölçüye göre dikim</div>
        <div class="ch lb" style="left:44px;top:508px">Tutar</div><div class="ch lb" style="left:560px;top:508px">Teslim</div>
        <div class="ch strip btn" style="left:44px;top:676px" data-s="a0">Teklifi gönder<svg viewBox="0 0 24 24" style="background:none;stroke:#17171a;width:30px;height:30px;padding:0"><path d="M4 12h15m-6-6l6 6-6 6"/></svg></div>
        <div class="ch strip ok" style="left:44px;top:676px" data-s="a1">${CHECK}Selin Arslan teklifi onayladı</div>
      </div>
      <div class="gB">
        <div class="ch tile"></div><div class="ch lb" style="left:80px;top:170px">Teslim tarihi</div>
        <div class="ch lb" style="left:44px;top:366px">Müşteri</div><div class="ch lb" style="left:570px;top:366px">Tutar</div>
        <div class="ch hr" style="top:506px"></div>
        <div class="ch" style="left:140px;top:598px;font:400 26px/1 Outfit;opacity:.55">2 adet · dikime hazırlanıyor</div>
        <div class="ch cl" style="left:44px;top:650px">${CHECK}Kumaş stoktan düşüldü</div><div class="ch cl" style="left:44px;top:700px">${CHECK}Dikim planına eklendi</div>
      </div>
      <div class="gC">
        <div class="ch lb" style="left:44px;top:172px">Fatura edilen</div><div class="ch lb" style="left:500px;top:172px">Teslim</div>
        <div class="ch thead"></div><div class="ch lb" style="left:62px;top:351px">Açıklama</div><div class="ch lb" style="right:62px;top:351px">Adet</div>
        <div class="ch" style="right:62px;top:428px;font:400 36px/1 Outfit">2</div><div class="ch hr" style="top:508px"></div>
        <div class="ch tot"></div><div class="ch lb" style="left:328px;top:544px">KDV dahil toplam</div>
        <div class="ch strip ok" style="left:44px;top:676px;background:rgba(52,178,123,.16);color:#1d7a50">${CHECK}Fatura hazır</div>
      </div>
      <div class="sw"></div>
      ${ORDER.map((k) => `<div class="f${k === "phone" ? " mut" : ""}" data-k="${k}"><span></span><u></u></div>`).join("")}
    </div>
    <div class="pw-hint">${HINT.map((h) => `<span>${h}</span>`).join("")}</div>`;
    const q = (s) => [...el.querySelectorAll(s)];
    R = { el, card: el.querySelector(".pw-card"), fill: el.querySelector(".pw-rail s"), av: el.querySelector(".av"), sub: el.querySelector("[data-sub]"), steps: el.querySelector(".pw-steps"), hintBox: el.querySelector(".pw-hint"), st: q(".pw-st"), ttl: el.querySelector(".t-ttl"), no: el.querySelector(".t-no"), badge: el.querySelector(".badge"),
      gA: el.querySelector(".gA"), gB: el.querySelector(".gB"), gC: el.querySelector(".gC"), a0: el.querySelector("[data-s=a0]"), a1: el.querySelector("[data-s=a1]"),
      sw: el.querySelector(".sw"), f: ORDER.map((k) => el.querySelector(`.f[data-k=${k}]`)), hint: q(".pw-hint span") };
  };
  window.progDUR = DUR; window.progSetOff = (o) => { OFF = o; };
  const mx = (o) => Math.max(...Object.values(o)), E = (tr) => (tr === 1 ? T1 : T2) + FS + mx(OFF[tr]) * DL + GL;
  // bir alanın (müşteri, telefon...) t anındaki konumu; transitions OFF sırasına göre
  const posOf = (k, tt) => {
    const arr = LAY[k], g = (o) => ({ x: o.r ? o.x - width(k, o.s) : o.x, y: o.y, s: o.s });
    const a = g(arr[0]), b = g(arr[1]), c = g(arr[2]);
    const q1 = seg(tt, T1 + FS + OFF[1][k] * DL, T1 + FS + OFF[1][k] * DL + GL), fd = k === "date";
    // teslim tarihi yolda başka alanların arasından geçeceği için yerinde solar, hedefinde yeniden belirir
    const p1 = fd ? (q1 < .5 ? 0 : 1) : q1, al = fd && q1 > 0 && q1 < 1 ? Math.abs(2 * q1 - 1) : 1, p2 = seg(tt, T2 + FS + OFF[2][k] * DL, T2 + FS + OFF[2][k] * DL + GL);
    const A = { x: lerp(a.x, b.x, p1), y: lerp(a.y, b.y, p1), s: lerp(a.s, b.s, p1) };
    return { al, x: lerp(A.x, c.x, p2), y: lerp(A.y, c.y, p2), s: lerp(A.s, c.s, p2), hi: Math.max(fd ? (q1 > 0 && q1 < 1 ? 1 - al : 0) : Math.sin(Math.PI * p1) * (p1 > 0 && p1 < 1 ? 1 : 0), Math.sin(Math.PI * p2) * (p2 > 0 && p2 < 1 ? 1 : 0)) };
  };
  const swOf = (tt) => { const [a, b, c] = SWL, p1 = seg(tt, T1 + FS + OFF[1].prod * DL, T1 + FS + OFF[1].prod * DL + GL), p2 = seg(tt, T2 + FS + OFF[2].prod * DL, T2 + FS + OFF[2].prod * DL + GL); const A = { x: lerp(a.x, b.x, p1), y: lerp(a.y, b.y, p1), s: lerp(a.s, b.s, p1) }; return { x: lerp(A.x, c.x, p2), y: lerp(A.y, c.y, p2), s: lerp(A.s, c.s, p2) }; };
  // denetim için: t anında görünür hareketli kutular (kart koordinatı)
  window.progBoxes = (tt) => [...ORDER.map((k) => { const p = posOf(k, tt); return { k, al: p.al, x: p.x, y: p.y, w: width(k, p.s), h: p.s * .9 }; }), (() => { const q = swOf(tt); return { k: "sw", x: q.x, y: q.y, w: q.s, h: q.s }; })()];
  window.progFrame = (t) => {
    const E1 = E(1), E2 = E(2);
    const reset = t >= END, tt = reset ? 0 : t;
    // kart tümüyle koyu zemine solar, sonra boş Teklif ekranı belirir (adım çubuğu ve ipucu kartla birlikte)
    const wipe = reset ? 0 : seg(t, FADE0, END - .05), cardOp = reset ? seg(t, END + .05, DUR) : 1, railOp = reset ? cardOp : 1 - seg(t, FADE0 + .1, END - .05);
    const cp = seg(tt, T2 + .22, T2 + .34);
    const ink = [241, 239, 233].map((v, i) => Math.round(lerp(v, [23, 23, 26][i], cp))).join(",");
    R.card.style.background = `rgb(${[31, 32, 38].map((v, i) => Math.round(lerp(v, [245, 241, 232][i], cp))).join(",")})`;
    R.card.style.color = `rgb(${ink})`;
    R.card.style.borderColor = cp > .5 ? "rgba(0,0,0,.12)" : "rgba(255,255,255,.1)";
    R.card.style.opacity = cardOp; R.steps.style.opacity = railOp; R.hintBox.style.opacity = railOp;
    // kart sonda alttan yukarı toplanır (keskin kenar, ara ton yok); sonra boş Teklif ekranı koyu zeminde belirir
    R.card.style.clipPath = wipe > 0 ? `inset(0 0 ${(wipe * 100).toFixed(2)}% 0 round 30px)` : "none";
    // adım göstergesi
    const f = seg(tt, T0 - .5, T0) + seg(tt, T1, T1 + .5) + seg(tt, T2, T2 + .5);
    R.fill.style.width = `${(f / 3) * 100}%`;
    const act = f >= 3 - .001 ? 3 : f >= 2 - .001 ? 2 : f >= 1 - .001 ? 1 : 0;
    R.st.forEach((s, i) => { s.classList.toggle("on", i === act && i < 3); s.classList.toggle("done", i < act || (i === 3 && act === 3)); });
    // başlık ve rozet: eski söner, yeni sonra gelir
    const stage = tt >= T2 + .22 ? 2 : tt >= T1 + .4 ? 1 : 0, k = stage === 0 ? (tt >= T0 ? 1 : 0) : stage + 1;
    const dip = (c, w) => Math.min(1, Math.abs(tt - c) / w);
    const tAlpha = stage === 0 ? (tt >= T0 ? dip(T0, .12) : 1) : dip(stage === 1 ? T1 + .4 : T2 + .22, .2);
    const hAlpha = Math.min(dip(T0 + .15, .2), dip(T2 + .22, .2));
    R.ttl.textContent = TITLES[k]; R.ttl.style.opacity = tAlpha; R.ttl.style.transform = `translateY(${(1 - tAlpha) * 10}px)`;
    R.no.textContent = NOS[k]; R.no.style.opacity = tAlpha * .55;
    const bd = BADGE[k]; R.badge.textContent = bd[0]; R.badge.style.color = bd[1]; R.badge.style.background = bd[2]; R.badge.style.opacity = tAlpha;
    const bs = tt >= T0 && tt < T0 + .5 ? 1 + .1 * Math.sin((tt - T0) / .5 * Math.PI) : 1; R.badge.style.transform = `scale(${bs})`; R.badge.style.transformOrigin = "right center";
    // kart içeriği (grup) görünürlüğü: alanlar yola çıkmadan önce eski etiketler söner, varınca yenileri gelir
    R.gA.style.opacity = 1 - seg(tt, T1 - .02, T1 + FS - .02);
    R.gB.style.opacity = seg(tt, E1 - .05, E1 + .25) * (1 - seg(tt, T2 - .02, T2 + FS - .02));
    R.gC.style.opacity = seg(tt, E2 - .05, E2 + .3);
    const btnIn = seg(tt, T0 - .55, T0 - .25) * (1 - seg(tt, T0 - .05, T0 + .1)), press = tt > T0 - .25 && tt < T0 ? Math.sin((tt - (T0 - .25)) / .25 * Math.PI) : 0;
    R.a0.style.opacity = btnIn; R.a0.style.transform = `translateY(${(1 - btnIn) * 14}px) scale(${1 - .06 * press})`;
    const okIn = seg(tt, T0 + .1, T0 + .45); R.a1.style.opacity = okIn; R.a1.style.transform = `translateY(${(1 - okIn) * 14}px)`;
    // alanlar: aynı öğeler, ekrandan ekrana süzülür
    ORDER.forEach((kk, i) => {
      const pos = posOf(kk, tt), hi = pos.hi, el = R.f[i], [s0, s1] = TYPE[kk], val = VAL[kk];
      const p = tt >= s1 ? 1 : cl((tt - s0) / (s1 - s0)), n = Math.round(val.length * p);
      el.children[0].textContent = val.slice(0, n);
      if (kk === "name") R.av.style.opacity = p > 0 ? 1 : 0;
      if (kk === "prod") R.sub.style.opacity = p > .5 ? .55 : 0;
      el.children[1].style.opacity = tt >= s0 && tt < s1 ? 1 : 0;
      el.style.left = `${pos.x}px`; el.style.top = `${pos.y}px`; el.style.fontSize = `${pos.s}px`;
      el.style.opacity = tt < s0 - .05 ? 0 : pos.al;
      el.style.fontWeight = kk === "amt" ? 300 : 400;
      el.style.background = `rgba(240,185,90,${(.06 * hi).toFixed(3)})`; el.style.boxShadow = `0 0 0 ${(2 * hi).toFixed(2)}px rgba(240,185,90,${(.55 * hi).toFixed(3)})`;
    });
    const sq = swOf(tt); R.sw.style.left = `${sq.x}px`; R.sw.style.top = `${sq.y}px`; R.sw.style.width = R.sw.style.height = `${sq.s}px`;
    R.sw.style.opacity = tt < TYPE.prod[0] - .05 ? 0 : 1;
    // ipucu
    const hs = stage === 2 ? 2 : tt >= T0 + .15 ? 1 : 0;
    R.hint.forEach((h, i) => { h.style.opacity = i === hs ? hAlpha : 0; h.style.transform = `translateY(${i === hs ? (1 - hAlpha) * 8 : 0}px)`; });
  };
})();
