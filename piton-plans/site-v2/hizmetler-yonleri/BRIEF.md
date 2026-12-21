# Hizmetler sayfası (/tr/hizmetler) — yön taslağı brief'i

Ömer'in isteği (2026-12-21): "Hizmetler sayfası neredeyse anasayfayla aynı. Hizmetlerin tümünü listeleyebiliriz, açık net
görünsün, stack kullanabiliriz, bir sürü tasarım öğesi olabilir. Yaratıcı ol, anasayfanın kopyalarını görmek istemiyorum,
benzer mantıkta olsun, geçişler smooth olmalı."

> "stack" iki anlama gelebilir: her hizmetin **teknoloji yığını** (veride `tools`) ve **üst üste binen kart yığını**. Her yön
> teknoloji yığınını açık göstermeli; kart yığını yalnız A yönünün tekniği.

## Şu anki sayfa neden kopya
`src/components/home-v2/inner/services-page.tsx`: uzun küre kapağı (`Opening`, Ömer "yorucu" buluyor) → anasayfanın hizmetler
bölümünün aynısı (`home-services`, `services__digits` sahne sayacı + satır listesi) → bütçe cetveli → `Steps` → `Closing`.
Canlı: http://localhost:3000/tr/hizmetler (dev server açık; başlatma/durdurma). Anasayfa: http://localhost:3000/tr

## Ne üreteceksin
Kendi yönün için **tek dosyalık statik HTML prototip**: `piton-plans/site-v2/hizmetler-yonleri/<yön>/index.html`
(CSS + vanilla JS içinde; harici CDN yok). Tüm sayfa: açılış (kısa, kapaksız) → 18 hizmetin tamamı → sayfaya özgü en az
2 ek tasarım öğesi → kapanış (Birlikte çalışalım + cam buton). Gerçek kod değil; Ömer seçince ana oturum motora taşıyacak.

Ayrıca aynı klasöre:
- `ilk-ekran.jpeg` (1440×900), `orta.jpeg` (1440, hizmet listesinin ortası), `mobil.jpeg` (390×844 ilk ekran),
  mümkünse `gecis.mp4` (5–8 sn, kaydırma/geçiş hareketi; chrome-devtools screencast).
- `NOTLAR.md`: yönün fikri 3 cümle, kullanılan tasarım öğeleri listesi, motora taşırken neler gerekir (hangi motor parçası
  kullanılır: `data-reveal` değerleri `fade|row|text|mask|image|group|triangles`, Lenis, cam buton `.btn-glass`),
  riskler (performans, mobil, erişilebilirlik).

## Görsel dil (anasayfa ile aynı aile, kopyası değil)
- Font: Outfit (`@font-face` ile `../../../../src/components/home-v2/fonts/Outfit-latin.woff2` ve `-latin-ext`).
- Renk: açık zemin `#fafafa`/`#f6f4f0`, koyu `#121212`, vurgu yalnız `#B71727` (az). Koyu ve açık bölümler dönüşümlü olabilir.
- Tipografi ölçüleri anasayfadan: display `clamp(2rem,4.5vw,4.5rem)`, display-lg `clamp(2.75rem,6.4vw,7.5rem)`,
  body `clamp(1rem,1.35vw,1.125rem)`, label 0.75rem büyük harf + geniş aralık. Kenar boşluğu 40px (mobil 20px).
- Butonlar sıvı cam (yarı saydam, bulanık arka plan, ince açık kenar). Üçgen yalnız geçişlerde.
- Hareket: easing `cubic-bezier(0.22,1,0.36,1)`, girişler opacity + 18px, 0,8 sn, 0,06 aralık. Smooth olmalı:
  transform/opacity dışında özellik canlandırma, layout zıplatma. `prefers-reduced-motion`'da hareket kapanır, içerik tam görünür.
- **Yasak**: anasayfanın hizmetler bölümünü (solda sayaç/sahne, sağda satır listesi) tekrar etmek; küre kapak; uydurma
  rakam, müşteri, yorum; görünür metinde kod ifadesi (dosya yolu, fonksiyon adı); hizmet `stats` alanındaki rakamlar
  (gerçek olup olmadıkları belirsiz, kullanma).

## Veri (yalnız gerçek veri)
- Hizmet sırası ve slug: `src/lib/data.ts` → `SERVICES` (18). Her birinde `cat` (AI, Build, Growth, Data, Infra, Ops, Teach…),
  `items`, `tools` (teknoloji yığını), `relatedServices`, `process`.
- Türkçe metin: `src/messages/tr.json` → `servicesList.<slug>` (`title`, `desc`, `longDesc`, `items`, `features`, `process`).
  data.ts'teki İngilizce metni gösterme, Türkçesini kullan.
- Fiyat: yalnız şu eşleme var: web-design→`pricingPage.packages.corporate.price`, ecommerce→`packages.ecommerce`,
  web-app→`packages.webapp`, mobile-app→`packages.mobile`, automation ve ai-integration→`pricingPage.ai.price` (tr.json).
  Diğer hizmetlere fiyat yazma.
- Sahne görselleri: her hizmetin SVG sahnesi canlı detay sayfasında render ediliyor (`/tr/hizmetler/<tr-slug>`, tr slug'lar
  `src/lib/slugs.ts`). chrome-devtools ile sahnenin `<svg>` outerHTML'ini alıp prototipe göm (18'inin hepsi ya da kullandıkların).
  Sahnelerde kelime/rakam yok; sen de ekleme.
- Projeler: hizmetle ilgili proje adları gerekiyorsa `servicesList.<slug>.longDesc`/`features` içinde geçenleri kullan.

## Kurallar
- Yalnız kendi klasörüne yaz: `piton-plans/site-v2/hizmetler-yonleri/<yön>/`. `src/` altında hiçbir dosyayı değiştirme.
- git çalıştırma, paket kurma, `pnpm build` yok, `.next` silme, süreç öldürme, arkada döngü bırakma.
- chrome-devtools'ta kendi `isolatedContext` adını kullan (yön harfi), iş bitince sayfanı kapat. Ekran görüntülerini repo
  içine kaydet (scratchpad'e kaydetme reddediliyor). Prototipi `file://` ile aç.
- 1440 ve 390'da yatay taşma olmamalı (`document.documentElement.scrollWidth`). Klavyeyle gezilebilir, odak görünür.
- Bitince kısa rapor: ne yaptın, ekran görüntülerine kendin baktın mı, neyi doğrulayamadın.
