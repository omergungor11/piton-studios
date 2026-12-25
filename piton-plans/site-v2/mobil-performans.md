# TASK-129 — Mobil performans (site-v2 motoru)

2026-12-22. Ömer'in iPhone 11'inde site yavaş, yer yer kaydırma takılıyor. TASK-104–115 eski siteyi hızlandırmıştı;
21 Aralık'ta yayına giren motor mobil için ölçülmemişti.

## Temel ölçüm

Canlı `/tr`, Lighthouse mobil × 3: skor 55 / 67 / 48, LCP 4,0 sn, TBT 1.020 / 450 / 3.350 ms, Speed Index 10–13 sn,
2,2–2,4 MB (36 görsel 1,05–1,16 MB, 19 script 619 KB, 8 font 248 KB).

Kaydırma: yerel üretim derlemesi, Chrome, 414×896 @2x, 4× CPU kısma, M5 GPU (iPhone 11 bundan yavaştır).

| Sayfa | En kötü bölüm | En uzun donma | Tam ekran çizim (ekran 1,48 MP) |
|---|---|---|---|
| Anasayfa | 29 fps, karelerin %76'sı düşük | 217 ms | kare başına 16,2 MP'ye kadar |
| Projeler | 12 fps | 1.033 ms | 4,2 MP |
| Hizmetler | 28 fps, karelerin %90'ı düşük | 317 ms | 3,5 MP |

## Nedenler

1. Telefon ayarı masaüstüyle aynı: 2x çözünürlük, antialias, yarım-float hedeflerde 4x MSAA.
2. iOS adres çubuğu açılıp kapanınca `resize` gelir; motor her seferinde WebGL tamponunu yeniden ayırır, ScrollTrigger'ı yeniler.
3. Stil yazıldıktan sonra `scrollY` / `getBoundingClientRect` / `getComputedStyle` okunur (kare başına 249 stil okumasına kadar): zorunlu layout.
4. Proje panelleri, nehir ve galeri her karede 2B tuvale gölgeli çizilir, sonra bütünüyle texture olarak yüklenir.
5. Kürenin görüntü duvarı açılışta 24 tam boy görsel indirir ve her biri inince tüm texture'ı yeniden yükler.
6. Motorlu sayfada kullanılmayan yazı tipleri (Nippo, Space Grotesk) ön yüklenir.
7. Shader ve model hazırlığı kaydırma sırasında senkron yapılır.

## Kurallar

- Masaüstü görüntüsü ve davranışı değişmez. Kısma yalnız `isLowPower` (core/frame.ts) arkasında.
- Hiçbir bölüm, animasyon ya da etkileşim kaldırılmaz; telefonda çözünürlük, örnek sayısı ve yenileme sıklığı düşebilir.
- Kare döngüsünde önce bütün okumalar, sonra yazmalar. `window.scrollY` yerine `frameScrollY()`.
- Agent yalnız kendi dosyalarına yazar; git komutu, build, sunucu, paket kurma yok.

## İş bölümü

| İş | Dosyalar | Çıktı |
|---|---|---|
| A · WebGL | `runtime/gl/*`, `core/config.ts`, `chrome/events.ts`, `visuals/persona.ts`, `chrome-text.ts`, `footer-emblem.ts` | kalite kademesi, resize koruması, okumasız kare döngüsü |
| B · Tuvaller | `project-river.tsx`, `inner/project-gallery.tsx`, `visuals/product-visuals.ts`, `visuals/product/*` | önbellekli zemin/gölge, kısılmış yenileme |
| C · Yükleme | `lib/fonts.ts`, `[locale]/layout.tsx`, `sections.tsx`, `inner/projects-page.tsx`, `scripts/`, `public/v2/images/river/orb/` | küçük küre görselleri, gereksiz ön yüklemesiz açılış |
| D · DOM kaydırma | `core/page.ts`, `core/scroll.ts`, `runtime/sections/*`, `runtime/scroll/*`, `chrome/*` (events.ts hariç) | zorunlu layout'suz scroll dinleyicileri |

## Kabul (aynı araç, aynı ayar)

- Anasayfa, projeler, hizmetler: hiçbir kaydırma bölümü 50 fps altında değil, 100 ms üstü donma yok.
- Tam ekran çizim kare başına en çok 5 MP. İlk yük 1,4 MB altında. Lighthouse medyanı 75+.
- Masaüstü ekran görüntüsü önce/sonra aynı; mobil bölümler görünür ve etkileşimli.
- typecheck, lint, content:check, build geçer. Son söz gerçek iPhone 11'de.

## Sonuç (2026-12-22)

Temel tablodaki sayılar makine yoğunken alınmıştı; yük sonradan 5 ile 40 arasında oynadı. Aşağıdakiler eski ve yeni
derlemenin **dönüşümlü** ölçümü (aynı dakikalar, 4× CPU, turların ortancası); karşılaştırma için bunlar geçerli.

| Ölçüm | Önce | Sonra | Hedef |
|---|---|---|---|
| Lighthouse mobil (yerel, `/tr`) | 44 / 47 / 46 | 82 / 80 / 79 | 75+ ✓ |
| TBT | 990–1.500 ms | 170–230 ms | — |
| İlk yük | 2.399 KB | 1.284 KB | 1,4 MB ✓ |
| Anasayfa, en zayıf bölüm | 30 fps, en uzun 100 ms | 53 fps, en uzun 33 ms | 50 fps ✓ (sınırda) |
| Projeler, ilk kaydırma | 40 fps, en uzun 134 ms | 59 fps, en uzun 33 ms | ✓ |
| Hizmetler, ilk kaydırma | 53 fps, en uzun 50 ms | 54 fps, en uzun 50 ms | ✓, kazanç küçük |
| Tam ekran çizim, en yüksek | 16,2 MP/kare | 8,2 MP/kare | 5 MP ✗ |

- Hizmetler → proje panelleri geçişi (anasayfa 4. bölüm) hâlâ en ağır yer: turlar arasında 43–57 fps.
- Çizim hedefi kürenin dağıldığı ve panellerin açıldığı iki bölümde tutmadı. Cihaz yetişemezse çözünürlük kendiliğinden düşer (`watchBudget`).

### Agent işinden sonra eklenenler

- `sections/services.ts`: `--pos` bütün listeye değil yalnız rakamlara, `--open` yerine kalıtılmayan `--fold-open`.
  Sayaç telefonda gizliyken her karede ~145 öğenin stilini yeniden hesaplatıyordu.
- `visuals/product/showcase.ts`: telefonda görseller `createImageBitmap` ile çözülür (`decode()` sonrası bile tuvale çizim yeniden çözüyordu).
- `visuals/product-visuals.ts`: kart görselleri (~450 KB) telefonda ilk kaydırmaya kadar inmez.
- `inner/services-schema.tsx`: dikey şemada karede bir sahne eklenir (~1.300 SVG parçası birden geliyordu).
- `gl/scene.ts`: ekrana çizimde antialias her cihazda açık (amblem tırtıklı kalıyordu); ara hedeflerin MSAA'sı telefonda kapalı.

### Telefonda bilinçli görüntü farkları

Çözünürlük 2x → 1,5x; kürenin tel kafesi biraz daha seyrek; kapak yazısı kayarken bulanıklaşmaz, yalnız söner; cam
düğmelerde bulanıklık 10 → 5 px, hizmet satırı ve süzgeç düğmelerinde blur yok; boştayken 30 fps.

### Ölçerken

- Tek tur yanıltır: aynı derleme bir dakika arayla 20,9 ve 32,9 ms verdi. Eski/yeni dönüşümlü koş, ortancaya bak.
- Yeni proje görseli eklenince `python3 scripts/make-orb-tiles.py` çalıştır.
- Gerçek iPhone'da sayısal ölçüm yok; son sürümü Ömer iPhone 11'de denedi ve onayladı (2026-12-23).
- Çözüldü (TASK-152, `projeler-puani.md`): ara sıra React hydration uyarısı #418; eski derlemede 24 yüklemede 6, yenide 2.

## Native kaydırma (2026-12-22, iPhone 11 testinden sonra)

iOS'ta kaydırma ayrı iş parçacığında akar; JS'in her karede düzelttiği konum bir kare geç kalır ve titrer. Kodla `lenis.scrollTo` çağıran
Chrome testi bunu göstermez. Ölçüm: `scrollTo` sonrası rect'i hemen ve iki kare sonra oku, fark telefonda görülecek zıplamadır.

Telefonda (`isTouchLayout`) kural: kaydırmaya karşı transform yazılmaz, kaydırırken satır boyu değişmez, sayfayla giden şey sabit canvas'ta çizilmez.

| Yer | Önce | Sonra |
|---|---|---|
| Beyaz bölümün açılması | 60 px, her adımda | sticky, 0 |
| Hizmet satırları | 77-83 px | satırlar hep açık |
| Kapak yazısı | 30 px | parallax yok |
| Studio yazısının sabitlenmesi | 60 px | sticky, 0 |
| Bölüm başları, proje görselleri | 20-25 px | yok |

Kaydırma mesafeleri `steadyHeight()` (100svh) ile hesaplanır: adres çubuğu kapanınca bölümler yer değiştirmesin.
Hâlâ sabit canvas'ta çizilenler: şapkalı figür ve footer amblemi.

Telefonda yükseklik `dvh` ile verilmez: kapak `100dvh` iken adres çubuğu her açılıp kapandığında bütün sayfa 80 px oynuyordu, `100svh` oldu.
Telefonda hızla bükülme (`data-bend`) kapalı: yazı canvas'ta çizilip DOM zemininin altında kalıyordu.

Yayından önce koşulacak iki test daha:

- **Durmadan kaydırma:** her karede 6-50 px kaydırıp yazının görünürlüğünü (`opacity`, `filter`, `clip-path`) aynı karede oku. Durup çekilen ekran görüntüsü, yalnız hareket ederken olan hatayı göstermez.
- **Adres çubuğu:** Chrome CDP'de `Emulation.setSmallViewportHeightDifferenceOverride` (80) ile görünümü 720'den 800'e büyüt, bölümlerin belgedeki yerini karşılaştır. CSS'teki `vh` değerleri 800'e sabitlenmeli, yoksa Chrome iOS'ta olmayan bir kayma gösterir.
