// Üç yön × (profil satırı: 3 kapak + 3 iç şablon). İçerik: Satır 01 · Müşteri yolu.
// Her kreatif 1080×1350 kurulur; index.html ölçekler.
const IMG = "assets/img/";

const chrome = ({ n, label }) => `
  <div class="chrome">
    <div class="wordmark">piton</div>
    <div class="foot"><img src="${IMG}mark-white.svg" alt=""><span class="n">${n}</span><span>Müşteri yolu</span><span class="r">${label}</span></div>
  </div>`;

const post = (cls, inner, meta) => `<div class="post ${cls}" data-h="1350">${inner}${chrome(meta)}</div>`;

/* ─────────── A · SAHNE ─────────── */
const A = {
  sorun: post("A", `
    <img class="bg" src="${IMG}sahne-eksik.jpg" alt="">
    <div class="shade"></div>
    <div class="hero-copy">
      <p class="lbl">01 · Sorun</p>
      <h2 class="h-hero">Ziyaretçi geliyor,<br>telefon çalmıyor.</h2>
    </div>`, { n: "01 / 03", label: "Kaydırın →" }),
  yontem: post("A", `
    <img class="bg" src="${IMG}sahne-kutle.jpg" alt="">
    <div class="shade"></div>
    <div class="hero-copy">
      <p class="lbl">02 · Yöntem</p>
      <h2 class="h-hero">Önce yol,<br>sonra tasarım.</h2>
    </div>`, { n: "02 / 03", label: "Kaydırın →" }),
  kanit: post("A", `
    <img class="portrait" src="${IMG}mark_portrait.webp" alt="">
    <div class="shade"></div>
    <div class="hero-copy">
      <p class="lbl">03 · Kanıt</p>
      <h2 class="h-hero">Yol çizilince<br>site çalışır.</h2>
    </div>`, { n: "03 / 03", label: "Kaydırın →" }),
  liste: post("A", `
    <img class="bg" src="${IMG}sahne-eksik.jpg" alt="" style="object-position:50% 30%">
    <div class="shade full"></div>
    <div class="list-wrap">
      <p class="lbl dim">Dört kayıp noktası</p>
      <h2 class="h-xl" style="margin-top:18px">Ziyaretçi nerede<br>kayboluyor?</h2>
      <ol class="list">
        <li><span class="no">01</span><div><b>Dikkat</b><span class="small dim">Ne yaptığınız ilk ekranda anlaşılıyor mu?</span></div></li>
        <li><span class="no">02</span><div><b>Güven</b><span class="small dim">Gerçek işler ve iletişim görünür yerde mi?</span></div></li>
        <li><span class="no">03</span><div><b>Aksiyon</b><span class="small dim">Her sayfada tek bir net adım var mı?</span></div></li>
        <li><span class="no">04</span><div><b>Ölçüm</b><span class="small dim">Hangi kanaldan kaç talep geldiğini görüyor musunuz?</span></div></li>
      </ol>
    </div>`, { n: "01 / 03", label: "2 / 3" }),
  proje: post("A", `
    <img class="portrait" src="${IMG}mark_portrait.webp" alt="">
    <div class="shade"></div>
    <div class="hero-copy" style="right:var(--pad)">
      <p class="lbl">Projeler · Ambalaj Çini · E-ticaret</p>
      <h2 class="h-xl">Ürün bul, sepete ekle:<br>her ekranda tek adım.</h2>
    </div>`, { n: "03 / 03", label: "2 / 3" }),
  iletisim: post("A", `
    <img class="bg" src="${IMG}sahne-butun.jpg" alt="">
    <div class="shade full" style="opacity:.75"></div>
    <div class="contact">
      <p class="lbl dim">Sıra sizin sitenizde</p>
      <p class="mail">hi@pitonstudios.com</p>
      <p class="body dim" style="max-width:24ch">Adresinizi gönderin, müşteri yolunuza birlikte bakalım.</p>
    </div>`, { n: "03 / 03", label: "3 / 3" }),
};

/* ─────────── B · KART ─────────── */
const B = {
  sorun: post("B", `
    <div class="card">
      <div class="meta"><span class="lbl">01 · Sorun</span><span class="lbl">Müşteri yolu</span></div>
      <p class="bigq">Ziyaretçi<br>geliyor,<br><span style="color:var(--red)">telefon</span><br>çalmıyor.</p>
      <div class="rule"></div>
      <div class="meta"><span class="body dim" style="max-width:26ch">Eksik olan tasarım değil, gösterilen yol.</span><span class="cta">Kaydırın →</span></div>
    </div>`, { n: "01 / 03", label: "Sorun" }),
  yontem: post("B", `
    <div class="card">
      <div class="meta"><span class="lbl">02 · Yöntem</span><span class="lbl">Müşteri yolu</span></div>
      <h2 class="h-xl" style="margin-top:40px">Önce yol,<br>sonra tasarım.</h2>
      <ol class="steps">
        <li><span class="no">01</span><div><b>Keşif</b></div></li>
        <li><span class="no">02</span><div><b>Yapı</b></div></li>
        <li><span class="no">03</span><div><b>Tasarım ve geliştirme</b></div></li>
        <li><span class="no">04</span><div><b>Ölçüm</b></div></li>
      </ol>
    </div>`, { n: "02 / 03", label: "Yöntem" }),
  kanit: post("B", `
    <div class="card">
      <div class="meta"><span class="lbl">03 · Kanıt</span><span class="lbl">E-ticaret · 2026</span></div>
      <h2 class="h-xl" style="margin-top:34px">Ambalaj Çini</h2>
      <p class="body dim" style="margin-top:14px;max-width:30ch">Ürün bul, sepete ekle: her ekranda tek adım.</p>
      <div class="panel">
        <img class="desk" src="${IMG}ambalaj-cini-desktop.webp" alt="">
        <img class="phone" src="${IMG}ambalaj-cini-mobile.webp" alt="">
      </div>
    </div>`, { n: "03 / 03", label: "Kanıt" }),
  liste: post("B", `
    <div class="card">
      <div class="meta"><span class="lbl">Dört kayıp noktası</span><span class="lbl">2 / 3</span></div>
      <h2 class="h-xl" style="margin-top:36px">Ziyaretçi nerede<br>kayboluyor?</h2>
      <ol class="steps">
        <li><span class="no">01</span><div><b>Dikkat</b><span class="small dim">Ne yaptığınız ilk ekranda anlaşılıyor mu?</span></div></li>
        <li><span class="no">02</span><div><b>Güven</b><span class="small dim">Gerçek işler ve iletişim görünür mü?</span></div></li>
        <li><span class="no">03</span><div><b>Aksiyon</b><span class="small dim">Her sayfada tek bir net adım var mı?</span></div></li>
        <li><span class="no">04</span><div><b>Ölçüm</b><span class="small dim">Talepler kaynağıyla görünüyor mu?</span></div></li>
      </ol>
    </div>`, { n: "01 / 03", label: "Sorun" }),
  proje: post("B", `
    <div class="card" style="padding:0">
      <img src="${IMG}ambalaj-cini-mobile.webp" alt="" style="position:absolute;left:50%;top:70px;width:470px;transform:translateX(-50%);border-radius:44px;border:9px solid #161617;box-shadow:0 40px 90px rgba(0,0,0,.35)">
      <div style="position:absolute;left:0;right:0;bottom:0;height:330px;background:linear-gradient(to bottom,rgba(243,242,239,0),#f3f2ef 32%);padding:0 56px 50px;display:flex;flex-direction:column;justify-content:flex-end">
        <div class="meta"><span class="lbl">Mobil</span><span class="lbl">3 / 3</span></div>
        <h2 class="h-l" style="margin-top:14px">Telefonda da aynı yol.</h2>
      </div>
    </div>`, { n: "03 / 03", label: "Kanıt" }),
  iletisim: post("B", `
    <div class="card">
      <div class="meta"><span class="lbl">İletişim</span><span class="lbl">3 / 3</span></div>
      <p class="h-xl" style="margin-top:auto">Sıra sizin<br>sitenizde.</p>
      <div class="rule"></div>
      <p class="mail">hi@pitonstudios.com</p>
      <p class="body dim" style="margin-top:20px">Adresinizi gönderin, birlikte bakalım.</p>
    </div>`, { n: "03 / 03", label: "Kanıt" }),
};

/* ─────────── C · OKUMA ─────────── */
const bars = (on) => `<div class="bars">${[1, 2, 3].map((i) => `<i class="${i === on ? "on" : ""}"></i>`).join("")}</div>`;
const C = {
  sorun: post("C", `
    <div class="counter"><div class="big">01<span class="of">/03</span></div>${bars(1)}</div>
    <p class="read">Ziyaretçi geliyor, <span class="rest">ama telefon çalmıyor.</span></p>`, { n: "01 / 03", label: "Sorun" }),
  yontem: post("C", `
    <div class="counter"><div class="big">02<span class="of">/03</span></div>${bars(2)}</div>
    <p class="read">Önce yol, <span class="rest">sonra tasarım.</span></p>`, { n: "02 / 03", label: "Yöntem" }),
  kanit: post("C", `
    <div class="counter"><div class="big">03<span class="of">/03</span></div>${bars(3)}</div>
    <p class="read">Yol çizilince <span class="rest">site çalışır.</span></p>`, { n: "03 / 03", label: "Kanıt" }),
  liste: post("C", `
    <div class="svc">
      <p class="lbl dim">Dört kayıp noktası</p>
      <div class="row-i"><p class="lbl">01</p><p class="t">Dikkat</p></div>
      <div class="row-i on"><p class="lbl">02</p><p class="t">Güven</p>
        <div class="d"><p class="body dim">Gerçek işler, adres ve iletişim görünür yerde değilse ziyaretçi aramaz.</p><p class="tags">Projeler<br>Adres<br>WhatsApp</p></div></div>
      <div class="row-i"><p class="lbl">03</p><p class="t">Aksiyon</p></div>
      <div class="row-i"><p class="lbl">04</p><p class="t">Ölçüm</p></div>
    </div>`, { n: "01 / 03", label: "2 / 3" }),
  proje: post("C", `
    <div class="proof-img" style="width:400px;top:170px"><img src="${IMG}ambalaj-cini-mobile.webp" alt="" style="border-radius:40px"></div>
    <p class="lbl dim" style="position:absolute;left:var(--pad);top:200px">Ambalaj Çini<br>E-ticaret · 2026</p>
    <p class="read" style="bottom:140px">Ürün bul, sepete ekle: <span class="rest">her ekranda tek adım.</span></p>`, { n: "03 / 03", label: "2 / 3" }),
  iletisim: post("C", `
    <div class="counter" style="top:200px"><div class="big" style="font-size:300px">→</div></div>
    <div style="position:absolute;left:var(--pad);right:var(--pad);bottom:140px">
      <p class="read" style="position:static">Sıra <span class="rest">sizin sitenizde.</span></p>
      <p class="mail" style="margin-top:40px">hi@pitonstudios.com</p>
    </div>`, { n: "03 / 03", label: "3 / 3" }),
};

const DIRS = [
  { id: "a", key: "A · Sahne", title: "Sitenin 3B sahnesi kapakta.", set: A,
    meta: [["Ne", "Kapak görseli sitenin kendi WebGL küresi: eksik parça (sorun), şekillenen kütle (yöntem), tamamlanmış hâl (iletişim)."],
           ["Güçlü", "Siteyle birebir aynı dünya; ilk bakışta tanınır. Video/reel'e en kolay geçen yön."],
           ["Zayıf", "Üç kapak birbirine benziyor; satırı metin taşıyor."]] },
  { id: "b", key: "B · Kart", title: "Projeler bölümündeki açık kart.", set: B,
    meta: [["Ne", "Siyah zeminde açık renk kart: sitenin proje kartlarının dili. Cihaz görüntüleri kartın içinde temiz durur."],
           ["Güçlü", "Feed'de en okunur ve en ‘ürün’ duran yön; kırmızı vurgu tek kelimede."],
           ["Zayıf", "Siyahlığı azalıyor; sitenin sinematik havası daha az."]] },
  { id: "c", key: "C · Okuma", title: "Dev rakam ve griden beyaza metin.", set: C,
    meta: [["Ne", "Sitenin sayaçları (‘05 /05’) ve kaydırınca beyazlaşan cümleleri. Satır 01-02-03 sayacıyla kendini anlatır."],
           ["Güçlü", "Profilde en düzenli satır; görselsiz de üretilebilir, en hızlı çoğalan yön."],
           ["Zayıf", "Görsel azlığı; proje kanıtı için iç sayfa gerekir."]] },
];

document.getElementById("dirs").innerHTML = DIRS.map((d) => `
  <section class="dir" id="${d.id}">
    <div class="dir-head">
      <div><p class="k">${d.key}</p><h2>${d.title}</h2></div>
      <dl>${d.meta.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
    </div>
    <h3 class="row-t">Profil satırı · 3:4 kırpımla, sağdan sola yüklenir</h3>
    <div class="row">${["sorun", "yontem", "kanit"].map((k) => `<div class="cell"><div class="slot">${d.set[k]}</div></div>`).join("")}</div>
    <h3 class="row-t">İç şablonlar · 4:5</h3>
    <div class="tpl">
      <figure><div class="slot">${d.set.liste}</div><figcaption><b>Liste</b> · Sorun gönderisi, 2. sayfa</figcaption></figure>
      <figure><div class="slot">${d.set.proje}</div><figcaption><b>Proje</b> · Kanıt gönderisi, 2. sayfa</figcaption></figure>
      <figure><div class="slot">${d.set.iletisim}</div><figcaption><b>İletişim</b> · Kanıt gönderisi, son sayfa</figcaption></figure>
    </div>
  </section>`).join("");
