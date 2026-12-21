const SOLO = document.body.classList.contains("solo");
const mark = `<img class="wordmark" src="/satir-01-v2/assets/piton-yatay-beyaz.svg" alt="piton">`;
const chk = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>`;
const stamp = `<svg class="stamp" viewBox="0 0 220 220"><defs><path id="sp" d="M110 110 m-76 0 a76 76 0 1 1 152 0 a76 76 0 1 1 -152 0"/></defs>
  <g fill="none" stroke="#3b3f8f" stroke-width="5"><circle cx="110" cy="110" r="104"/><circle cx="110" cy="110" r="52" stroke-width="3.5"/></g>
  <text font-family="Outfit" font-weight="600" font-size="26" fill="#3b3f8f" letter-spacing="2"><textPath href="#sp" startOffset="0" textLength="470" lengthAdjust="spacing">KARAÇAM HIRDAVAT · 2026 ·</textPath></text>
  <text x="110" y="124" text-anchor="middle" font-family="Outfit" font-weight="700" font-size="40" fill="#3b3f8f">KAŞE</text></svg>`;
document.querySelector(".stage").innerHTML = `<div class="bg"></div><div class="bgn"></div><div class="glowC"></div><div class="rulesC"></div><div class="scrimL"></div>
<div class="post lead t1" data-id="otomasyon-a-1">${mark}<span class="rule">Fatura</span>
  <div class="copy"><h1 class="big">Fatura girişi<br><span class="later">hâlâ elle mi?</span></h1><p>Faturayı okuyup deftere program yazabilir. Kaydırın, nasıl yazdığını görün.</p></div>
  <div class="next">Kaydırın<svg viewBox="0 0 150 24" fill="none" stroke="#f4f2ee" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h144m-9-9l9 9-9 9"/></svg></div></div>
<div class="post t2" data-id="otomasyon-a-2"><div class="vis" id="vis">
  <div class="inv" id="inv"><div class="pp">${stamp}</div>
    <div class="hole" style="top:150px"></div><div class="hole" style="top:560px"></div>
    <div class="ct">
      <div class="head"><div class="firm"><div class="logo">K</div><div><span class="nm fld" id="f-firma">Karaçam Hırdavat</span><small>Tic. Ltd. Şti.</small></div></div>
        <div class="no"><b>FATURA</b><span>No 2026/000418</span></div></div>
      <div class="meta"><div><em>Sayın</em><strong>Yeşilbahçe Pansiyon</strong></div><div class="r"><em>Tarih</em><span class="dt fld" id="f-tarih">18.12.2026</span></div></div>
      <table><tr><th>Ürün</th><th>Adet</th><th>Tutar</th></tr>
        <tr><td>Duvar boyası 15 litre</td><td>2</td><td>2.500,00</td></tr><tr><td>Zımpara seti</td><td>4</td><td>740,00</td></tr><tr><td>Fırça takımı</td><td>3</td><td>360,00</td></tr></table>
    </div>
    <div class="sum"><div class="k"><span>KDV %20</span><span>720,00</span></div><div class="g"><span>Genel toplam</span><span class="tt fld" id="f-tutar" style="color:#1c1813">4.320,00 ₺</span></div></div>
    <div class="fold"></div><div class="fold" style="top:520px;opacity:.7"></div><div class="edge"></div>
    <div class="scan" id="scan"></div>
    <div class="bk" id="bk1"><i></i><i></i><i></i><i></i><b>Firma</b></div><div class="bk" id="bk2"><i></i><i></i><i></i><i></i><b>Tarih</b></div><div class="bk" id="bk3"><i></i><i></i><i></i><i></i><b>Tutar</b></div></div>
  <div class="led" id="led"><div class="hl" id="hl"></div><div class="hl2" id="hl2"></div>
    <div class="bar"><b>Defter · Gelen faturalar</b><span>Aralık 2026</span></div>
    <div class="row h"><span>Tarih</span><span>Firma</span><span>Tutar</span><span>Durum</span></div>
    <div class="row r1"><span class="v">18.12.2026</span><span class="v">Yıldız Kırtasiye</span><span class="v">860,00 ₺</span><span class="ok">${chk}Tamam</span></div>
    <div class="row r2"><span class="v">18.12.2026</span><span class="v">Anadolu Elektrik</span><span class="v">2.150,00 ₺</span><span class="ok">${chk}Tamam</span></div>
    <div class="row r3"><span><span class="v" id="c-tarih" style="opacity:0">18.12.2026</span></span><span><span class="v" id="c-firma" style="opacity:0">Karaçam Hırdavat</span></span><span><span class="v" id="c-tutar" style="opacity:0">4.320,00 ₺</span></span><span><span class="chipk" id="chipk">Kontrol edin</span></span></div>
  </div>
  <div class="ghost" id="g1">Karaçam Hırdavat</div><div class="ghost" id="g2">18.12.2026</div><div class="ghost" id="g3">4.320,00 ₺</div>
</div><div class="copy"><h2 class="t-h1" style="font-size:64px">Fatura gelir, <span class="later">defter kendi dolar.</span></h2></div></div>
<div class="post t3" data-id="otomasyon-a-3"><div class="vis">
  <div class="rep"><div class="tp"><b>Gün sonu özeti</b><span>18 Aralık 2026</span></div>
    <div class="big">7.330,00<i>₺</i></div><div class="cap">Bugün gelen 3 faturanın toplamı</div>
    <div class="seg"><i style="flex:860;background:#4fae86"></i><i style="flex:2150;background:#4fae86"></i><i style="flex:4320;background:#f0b84c"></i></div>
    <div class="rows">
      <div class="rw"><span class="ic">${chk}</span><span>Yıldız Kırtasiye</span><u>860,00 ₺</u></div>
      <div class="rw"><span class="ic">${chk}</span><span>Anadolu Elektrik</span><u>2.150,00 ₺</u></div>
      <div class="rw w"><span class="ic">!</span><span>Karaçam Hırdavat</span><u>4.320,00 ₺</u><small>Kontrol edin: tutar diğerlerinden yüksek, bir göz atın.</small></div>
    </div>
    <div class="ft"><span class="btn">${chk}Onayla</span><span class="tx"><b>Son söz sizde.</b> Siz bakıp onaylayınca kayıt kesinleşir.</span></div>
    <svg class="cur" viewBox="0 0 24 24"><path d="M5 2.5l13 9.2-5.6 1 3.3 6.6-2.8 1.4-3.3-6.6L5 18.2z" fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>
  </div>
</div><div class="copy"><h2 class="t-h1" style="font-size:64px">Gün sonu özeti hazır, <span class="later">onay sizde.</span></h2></div></div>`;

const $ = (i) => document.getElementById(i);
const P = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const eo = (x) => 1 - Math.pow(1 - x, 3), eio = (x) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const INV_REST = "rotate(-1.6deg)";
let G = null;
function geo() {
  const inv = $("inv"), vis = $("vis"); inv.style.transform = "none";
  const ir = inv.getBoundingClientRect(), vr = vis.getBoundingClientRect();
  const ctr = (el) => { const r = el.getBoundingClientRect(); return { x: r.left - vr.left + r.width / 2, y: r.top - vr.top + r.height / 2, fs: parseFloat(getComputedStyle(el).fontSize) }; };
  const box = (el) => { const r = el.getBoundingClientRect(); return { x: r.left - ir.left, y: r.top - ir.top, w: r.width, h: r.height }; };
  const ids = ["f-firma", "f-tarih", "f-tutar"], cs = ["c-firma", "c-tarih", "c-tutar"];
  G = { src: ids.map((i) => ctr($(i))), dst: cs.map((i) => ctr($(i))), b: ids.map((i) => box($(i))), H: ir.height, ix: ir.left - vr.left + ir.width / 2, iy: ir.top - vr.top + ir.height / 2 };
  [["bk1", 0, 14, 8], ["bk2", 1, 14, 8], ["bk3", 2, 16, 10]].forEach(([id, k, px, py]) => { const b = G.b[k], e = $(id); e.style.left = b.x - px + "px"; e.style.top = b.y - py + "px"; e.style.width = b.w + 2 * px + "px"; e.style.height = b.h + 2 * py + "px"; });
}
const T = { fly: [4.0, 3.3, 4.7], FD: 0.85, chip: 5.9 };
window.DUR = 9.6;
window.STATIC = 6.6;
window.frame = async (t) => {
  if (!G) { await document.fonts.ready; geo(); }
  const inn = eo(P(t, 0, .85)), out = P(t, 8.8, 9.6), al = inn * (1 - out);
  $("vis").style.opacity = al;
  $("inv").style.transform = `translateY(${(1 - inn) * -90}px) ${INV_REST}`;
  $("led").style.transform = `translateY(${(1 - inn) * 80}px)`;
  const sp = eio(P(t, .95, 3.05)), sy = sp * (G.H + 60), sc = $("scan");
  sc.style.opacity = sp > 0 && sp < 1 ? 1 : 0; sc.style.top = sy + "px";
  $("hl").style.opacity = eo(P(t, 3.05, 3.45)) * (1 - P(t, 5.4, 5.7));
  const dim = eo(P(t, 3.1, 3.4)) * (1 - eo(P(t, 5.4, 5.8)));
  document.querySelectorAll(".led .bar, .led .row.h, .led .r1, .led .r2").forEach((e) => (e.style.opacity = 1 - .93 * dim));
  [0, 1, 2].forEach((k) => {
    const b = G.b[k], cy = b.y + b.h / 2, a = eo(Math.min(1, Math.max(0, (sy - cy) / 70))) , bk = $("bk" + (k + 1));
    const fl = P(t, T.fly[k], T.fly[k] + T.FD);
    bk.style.opacity = a * (1 - P(t, T.fly[k] - .1, T.fly[k] + .35)); bk.style.transform = `scale(${1.05 - .05 * a})`;
    const g = $("g" + (k + 1)), q = eio(fl), s = G.src[k], d = G.dst[k], s0 = s.fs / 30;
    const land = P(fl, .86, 1), lift = Math.sin(Math.PI * Math.min(1, fl * 1.15));
    g.style.opacity = fl > 0 && fl < 1 ? 1 - land : 0;
    const sc2 = s0 + (1 - s0) * eio(P(fl, 0, .8)), rot = -1.6 * (1 - q);
    g.style.transform = `translate(${s.x + (d.x - s.x) * q - (k === 0 ? 40 : 0) * Math.sin(Math.PI * q)}px, ${s.y + (d.y - s.y) * q - Math.sin(Math.PI * q) * 28}px) translate(-50%,-50%) rotate(${rot}deg) scale(${sc2})`;
    const bgm = fl > 0 ? 1 : 0, tc = mix([28, 24, 19], [236, 234, 228], P(q, .55, .85)), bgc = mix([249, 245, 234], [27, 29, 30], P(q, .55, .85));
    g.style.background = `rgba(${bgc.join(",")},${bgm * .985})`; g.style.color = `rgb(${tc.join(",")})`; g.style.fontWeight = 600 - 200 * q;
    g.style.boxShadow = `0 ${20 * lift}px ${40 * lift}px rgba(0,0,0,${.45 * lift})`;
    $(["c-firma", "c-tarih", "c-tutar"][k]).style.opacity = fl >= 1 ? 1 : 0;
  });
  document.querySelectorAll(".inv table, .inv .meta > div:first-child, .inv .sum .k, .inv .sum .g > span:first-child").forEach((e) => (e.style.opacity = 1 - .72 * dim));
  const h2 = eo(P(t, 5.4, 5.9)); $("hl2").style.opacity = h2;
  const c = eo(P(t, T.chip, T.chip + .45)), ck = $("chipk"); ck.style.opacity = c; ck.style.transform = `scale(${.7 + .3 * c})`;
  const ph = ((t - 6.2) % 1.5 + 1.5) % 1.5 / 1.5; ck.style.setProperty("--ring", t > 6.2 ? (1 - ph) * .9 : 0); ck.style.setProperty("--rs", 1 + ph * .3);
};
if (!SOLO) window.frame(window.STATIC).then(() => (document.body.dataset.ready = "1"));
else window.frame(0).then(() => (document.body.dataset.ready = "1"));
