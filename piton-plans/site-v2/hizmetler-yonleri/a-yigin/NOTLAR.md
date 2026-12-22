# Yön A · Yığın — notlar

## Fikir
18 hizmet, kaydırdıkça üst üste binen tam genişlik "yaprak"lar olarak gelir. Her yeni yaprak öncekinin üstüne kayar, alttaki
hafifçe küçülüp kararır (deste hissi). Açılışta 18 hizmetin tamamı tek bakışta kompakt bir dizin olarak görünür, tıklayınca ilgili
yaprağa yumuşak kayar. Kapanıştan önce tüm hizmetlerin araçlarını tek zeminde toplayan "ortak yığın" gelir.

## Tasarım öğeleri
- Açılış dizini: 3 sütun, 18 satır, hover'da alttan dolan koyu zemin; kapaksız, kısa.
- Yapışkan yapraklar (`position: sticky`), açık/koyu dönüşümlü, yuvarlak üst köşe, yukarı gölge; önceki yaprak `scale(1 → .945)` + kararma.
- Yaprak içi: dış çizgili büyük numara, kategori, başlık, açıklama, `items` etiketleri, varsa fiyat bandı, cam buton, SVG sahnenin büyük hali.
- Teknoloji yığını şeridi: her araç, altında iki ince "plaka" olan katmanlı çip; girişte yukarıdan sırayla oturur, hover'da plakalar açılır.
- Kategori ayraç yaprakları (11 adet): büyük kategori adı, hizmet sayısı, kırmızı çizgi soldan çizilir.
- Sağ kenar ilerleme rayı: 18 çentik, aktif olan uzar, hover'da numara; tıklanabilir ve klavyeyle gezilir.
- Ortak yığın: {74 araç, 7 katman} plaka plaka (kaydırınca alttan yukarı oturur); birden çok hizmette geçen araç daha parlak ve sayılı; 01–18 seçicisiyle bir hizmetin araçları yığında kırmızı yanar.
- Kapanış: "Birlikte çalışalım" cam butonu.
- Sahnelerin animasyonu yalnız görünür yaprakta çalışır (IntersectionObserver).

## Veri
Başlık/açıklama/items `tr.json → servicesList`, tools `data.ts → SERVICES`, fiyat yalnız brief'teki 6 hizmet (`pricingPage`).
Araç → katman eşlemesi prototipte elle (7 katman); motora taşırken `src/lib/` içine küçük bir harita olarak girer.
Sayı (74, araç başına sayaç) veriden hesaplanır, uydurma değildir. Metinde "stats" ya da müşteri/rakam yok.

## Motora taşırken
- Yapraklar: `position: sticky` + tek rAF dinleyici ile `--p` değişkeni (scale + overlay opaklığı). Lenis varsa Lenis'in `scroll` olayına bağlanır; `scrollTo` yerine `useLenis()?.scrollTo`.
- Dizin ve ray tıklaması: sticky öğenin doğal konumu hesaplanır (önceki yaprakların `offsetHeight` toplamı, -30px örtüşme); `scrollIntoView` sticky'de yanlış konum verir.
- Girişler: `data-reveal` değerleri `fade` / `rise` (+ `--i`) ile karşılanır; başlıklar `SplitWords` olabilir. Cam buton `.btn-glass`. Üçgen geçiş kullanılmadı (yaprak örtüşmesi geçiş işini görüyor).
- SVG sahneler `SERVICE_ART` ile, ayraç/yaprak kabuğu yeni bir bileşen (`services-stack.tsx`); metinler `messages/v2/inner/*.json` altına (ayraç etiketleri, "Ortak yığın" başlık/açıklaması 3 dilde).
- Telefonda (≤860px) sticky/scale kapanır, yaprak dikey akışa döner, ray gizlenir.

## Riskler
- Performans: 18 SVG sahne (her biri ~12 KB) + 18 sticky katman. `will-change: transform` kullanılmadı (headless'ta raster bozulması yaptı); gerçek cihazda ölçülmeli. SVG'ler `next/dynamic` ile ayrı chunk'a bölünmeli.
- Yaprak içeriği 100svh'den uzunsa (kısa laptop, 700px altı) alt kısım sticky'de kesilebilir; prototip `max-height:760px` için sıkılaştırılmış ama tam test edilmedi. Ortak yığın yaprağı bilerek son ve 100svh'den uzun.
- Erişilebilirlik: tüm kontroller gerçek `a`/`button`, odak halkası kırmızı; ray `aria-current`; sahne `aria-hidden`; `prefers-reduced-motion`'da scale/kararma, reveal ve animasyon kapanır, içerik tam görünür.
- Dizin metinleri `tr.json`'daki mevcut hâlidir; birkaç açıklama İngilizce kelime içeriyor ("Full-stack", "generative engine"), içerik düzeltmesi ayrı iş.
- Rotalar prototipte `/tr/hizmetler/<slug>` göreli; `file://` ile açılınca tıklanınca çalışmaz (beklenen).
