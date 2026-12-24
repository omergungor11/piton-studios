// Gerçek sonuçlar: kendi sitelerimizde 2026-12-23. Puanlar Lighthouse 12 (telefon), kendi bilgisayarımızda.
const V={
 "monkeys": {
  "url": "https://3monkeysbozuyuk.vercel.app/",
  "https": true,
  "baslik": "3 Monkey Burger House | Bozüyük",
  "aciklama": "Bozüyük’te burgerin en iştahlı hali. 3 Monkey Burger House lezzetlerini keşfet, hikâyemize ortak ol, bize uğra.",
  "og": false,
  "ogUrl": "",
  "viewport": true,
  "h1": 1,
  "wa": false,
  "tel": true,
  "dil": "tr",
  "sitemap": false,
  "ms": 313,
  "kb": 57,
  "kare": [
   1400,
   2800,
   4200,
   5600,
   7000,
   8400,
   9800,
   11200
  ],
  "puan": {
   "performance": 81,
   "accessibility": 100,
   "best-practices": 100,
   "seo": 100
  },
  "lcp": 3.0,
  "ad": "3monkeysbozuyuk.vercel.app"
 },
 "piton": {
  "url": "https://www.pitonstudios.com/tr",
  "https": true,
  "baslik": "Piton — Dijital Stüdyo",
  "aciklama": "Tasarım, kod & AI — tek çatı altında. Markanızı tasarlar, ürününüzü geliştirir, büyümenizi hızlandırırız.",
  "og": true,
  "ogUrl": "https://www.pitonstudios.com/tr/opengraph-image",
  "viewport": true,
  "h1": 1,
  "wa": true,
  "tel": true,
  "dil": "tr",
  "sitemap": true,
  "ms": 794,
  "kb": 173,
  "kare": [
   729,
   1457,
   2186,
   2914,
   3643,
   4371,
   5100,
   5828
  ],
  "puan": {
   "performance": 71,
   "accessibility": 100,
   "best-practices": 100,
   "seo": 100
  },
  "lcp": 3.3,
  "ad": "pitonstudios.com"
 }
};
const $=s=>document.querySelector(s),bekle=ms=>new Promise(r=>setTimeout(r,ms)),sn=n=>String(n).replace('.',',');
const AZ=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Kontroller: ad, geçti mi, kısa sonuç, ne yapılmalı.
const kontrol=v=>[
 {k:'https',ok:v.https,ad:'Güvenli bağlantı',s:v.https?'Site güvenli açılıyor':'Site güvenli açılmıyor',c:'Güvenlik sertifikası kurulur, eski adres yenisine yönlenir.'},
 {k:'baslik',ok:v.baslik.length>9&&v.baslik.length<61,ad:'Arama başlığı',s:`Başlık ${v.baslik.length} karakter, aramada tam görünür`,c:'İşinizi ve şehrinizi söyleyen, 60 karakteri geçmeyen bir başlık yazılır.'},
 {k:'aciklama',ok:v.aciklama.length>49&&v.aciklama.length<161,ad:'Arama açıklaması',s:v.aciklama?`Açıklama ${v.aciklama.length} karakter, yerinde`:'Açıklama yazılmamış',c:'Ne sunduğunuzu anlatan bir iki cümle eklenir.'},
 {k:'og',ok:v.og,ad:'Paylaşım görseli',s:v.og?'Paylaşınca görsel çıkıyor':'Paylaşınca görsel çıkmıyor',c:'Link paylaşıldığında çıkacak bir kapak görseli eklenir.'},
 {k:'wa',ok:v.wa,ad:'WhatsApp linki',s:v.wa?'WhatsApp linki var':'WhatsApp linki yok',c:'Her sayfada görünen, hazır mesajla açılan bir WhatsApp düğmesi eklenir.'},
 {k:'tel',ok:v.tel,ad:'Telefon linki',s:v.tel?'Numaraya dokununca arıyor':'Numara dokununca aramıyor',c:'Numara, dokununca arayan bir linke çevrilir.'},
 {k:'harita',ok:v.sitemap,ad:'Site haritası',s:v.sitemap?'Site haritası var':'Site haritası yok',c:'Arama motorlarına bütün sayfaları bildiren harita dosyası eklenir.'},
 {k:'hiz',ok:v.lcp<=2.5,ad:'Açılış süresi',s:`Telefonda ${sn(v.lcp)} saniyede açılıyor`,c:'Görseller küçültülür, ilk ekranda gerekmeyen kod sonraya bırakılır. Hedef 2,5 saniye.'}];
const PUAN=[['performance','Hız'],['accessibility','Erişilebilirlik'],['best-practices','Teknik kalite'],['seo','Arama uyumu']];
function form(calistir){const f=$('form'),i=f.querySelector('input'),u=$('#uyari');f.onsubmit=e=>{e.preventDefault();const t=i.value.trim().replace(/^https?:\/\//,'').replace(/^www\./,'').split('/')[0],k=Object.keys(V).find(k=>V[k].ad==t);u.textContent=k?'':'Bu taslakta yalnız alttaki iki örnek adres çalışır.';if(k)calistir(V[k],k)};
 $('#ornek').innerHTML=Object.values(V).map(v=>`<button type="button">${v.ad}</button>`).join('');$('#ornek').onclick=e=>{const b=e.target.closest('button');if(b){i.value=b.textContent;f.requestSubmit()}};i.value=V.monkeys.ad}
