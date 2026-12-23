# Changelog

## 2026-12-23 — Ücretsiz site kontrolü (TASK-139)

- `/tr/site-kontrolu` (en, ru): ziyaretçi adresini yazar. Kendi sunucumuz güvenli bağlantı, başlık, açıklama, paylaşım görseli, WhatsApp, telefon linki ve site haritasına bakar; Google PageSpeed puanları, telefonda açılış süresini ve ekran görüntüsünü verir. Görüntü beklenirken bir kalem site planı çizer (`blueprint.ts`, üç düzen sırayla); görüntü gelince plan donar, üçgenler onu gerçek siteye çevirir.
- Kod: `src/lib/site-check/` (güvenli bağlantı `fetch-public.ts`, ayrıştırma `analyze.ts`, Google `google.ts`), `/api/site-check` ve `/api/site-check/google`, sayfa `home-v2/inner/site-check*.tsx` + `scan-canvas.tsx`. Test: `pnpm test:site-check`.
- Google sade siteyi 6–9 sn'de, animasyonlu siteyi 1 dakikanın üstünde ölçüyor: sınır 170 sn, her sonuç geldiği anda gösterilir, masaüstü görüntüsü gelmezse telefon ölçümünün görüntüsü kullanılır.
- Bilinen sınır: pitonstudios.com'un kendisi 170 sn'de de ölçülemiyor (canlıda denendi); sayfa yalnız kendi kontrolümüzün sonuçlarını gösterir.
- `PAGESPEED_API_KEY` yoksa ya da kota doluysa sayfa kendi kontrolümüzle çalışmaya devam eder.
- Menüye ve footer'a eklendi (telefon menüsü 9 satır). Gizlilik metni güncellendi (3 dil).

## 2026-12-23 — Konseptler sayfası (TASK-138)

- `/tr/konseptler` (en, ru): 19 konsept, koyu zeminde. 16'sı sayfanın içindeki pencerede canlı çalışır, yalnız düğmeye basınca yüklenir. Horizonte (açılışı 30 sn'yi geçiyor), Coffi (videoları dış sunucuda) ve Blue (pencerede açılmayı engelliyor) yeni sekmede açılır. Telefonda hepsi yeni sekmede.
- İkinci bölüm tekniklerin bir işletmeye ne kazandırdığını anlatır. Projeler dizininden ve footer'dan link verildi.
- Gizlilik ve çerez metinleri güncellendi (3 dil).
- Menüde Projeler'in alt öğesi oldu (masaüstünde altında, telefonda aynı satırın sağında). Katlanmış menüde "Menü"ye basınca Projeler'e gitme hatası düzeldi.

## 2026-12-23 — Üst katman linkleri örtüyordu (TASK-140)

- Dikey menünün görünmez katmanı ekranın üst 278 pikselini kaplıyordu: Sektörler'de "Sektör sayfası" linki, dar ekranda Projeler'deki bazı kareler fareyle tıklanamıyordu. Artık yalnız logo, menü linkleri ve menü düğmesi tıklama alır.

## 2026-12-23 — Sektörler sayfası (TASK-140, commit'lerde TASK-137)

- Liste yerine koyu zeminde bağlantı şeması: solda 19 sektör, sağda hizmetler; seçilen sektörün çizgileri yanar, sağ üstte sorun cümlesi ve proje ekranı değişir. Telefonda açılır liste. Yönler: `piton-plans/site-v2/sektorler-yonleri/` (B1 seçildi).
- 6 yeni sektör, 3 dilde: Sigorta, Lojistik ve Filo, Hizmet Firmaları, Medya ve Eğlence, Araç Kiralama, Hukuk Büroları. İşi olmayan ikisinde (Araç Kiralama, Hukuk) bu açıkça yazılır.
- Hukuk sayfası TBB Reklam Yasağı Yönetmeliği'nin güncel metnine göre yazıldı (mevzuat.gov.tr, md. 7/d ve 7/e): bu sektörde reklam ve arama sıralaması hizmeti önerilmez.
- Portfolyoya Marisland ve Tradeium eklendi; Tradeium Finans'ta, Marisland Medya ve Eğlence'de.
- Sektörler menüye (Hizmetler ile Fiyatlar arası) ve footer'a eklendi; telefon menüsü 8 satır.

## 2026-12-23 — Telefonda kaydırma (TASK-129)

- Titreme ve kayma giderildi: bölümler telefonda `position: sticky` ile sabitlenir, kart zeminleri ve proje görselleri sayfayla birlikte kayar. Beş hizmet satırı telefonda hep açık.
- Adres çubuğu açılıp kapanınca hero ve sayfa 80 px oynamıyor (`100dvh` yerine `100svh`).
- Proje kartının açıklaması kaydırırken kaybolmuyor (hızla bükülme telefonda kapalı).
- iOS hareket sensörü izni istenmiyor; uzun bölüm geçişleri kısaldı.

## 2026-12-23 — SSS menüde (TASK-136)

- SSS linki üst menüye (Blog ile İletişim arası) ve footer'a eklendi, 3 dil.
- Telefon menüsü 7 satır oldu: satırlar kısa ekranda küçülür, alttaki e-posta ve sosyal linklere binmez. Listenin yuvarlak köşesi son satırı kesiyordu, düzeldi.

## 2026-12-22 — Fiyatlar sayfası (TASK-133)

- Sayfa yeniden kuruldu: kapsam seçici ("İşiniz ne tutar?"), beş paketlik karşılaştırma tablosu, açılır kapsam listeleri, bütçe seçici, aylık hizmetler ve otomasyon. Fiyat bantları değişmedi. Yönler: `piton-plans/site-v2/fiyatlar-yonleri/`.
- Bütçe seçicide top çizgiden 48 piksele kadar kayıyordu, düzeldi. Yalnız bütçenin aralığına düştüğü işler yanar.
- Fiyatlar menüye ve footer'a, "Fiyatınızı hesaplayın" dört hizmet sayfasına eklendi. Commit'lerde numara TASK-131 geçer.

## 2026-12-22 — Footer iletişim butonları (TASK-130)

- Footer'da e-postanın altına WhatsApp ve telefon butonları; alt çerçevedeki WhatsApp düğmesi ve logo büyütüldü.

## 2026-12-15 — Üç yeni konsept proje (TASK-127)

- WORKS başına eklendi: Grail (#01, grail-app.com hareket çalışması; kurgusal Offpath uygulaması, marka ve içerik özgün), Apekon (#02, apekon.com), Futurist (#03, Futurist-IQ). Diğer projeler 04–68 olarak yeniden numaralandı.
- Konseptlerde `client: "Piton"`, metin referansı açıkça anar. Canlı Vercel linkleri, tr/en/ru `works` çevirileri.
- Önizlemeler canlı sitelerden: desktop 1440x810, mobil 860x1856 (webp).
- SSS portföy sayısı 65 → 68 (3 dil).
- Doğrulama: content:check 660/0, typecheck, build.

## 2026-11-21 — Sekiz yeni konsept proje (TASK-126)

- WORKS başına eklendi: Daily Food (#01, Dairy Food Bulgaria referansı), Maurice (#02, Maurice Moynihan), Cinetic (#03, Cinetic Creatives), Blue (#04, Blue Square X), Jefferson (#05, jjettas.com), Favori (#06, TIGRIS / Loro Labs), 31 for 31 (#07, 31-for-31.com), Horizonte (#08, Horizonte Village). Diğer projeler 09–65 olarak yeniden numaralandı.
- Naiben deseniyle: `client: "Piton"`, rol Front-end Development; metinler referans tasarımı açıkça anar, rakamlar proje README'lerinden alındı. tr/en/ru `works` çevirileri, canlı Vercel linkleri.
- Altı proje bu oturumda Vercel'e deploy edildi (jefferson, cinetic-konsept, favori-konsept, daily-food-konsept, blue-konsept, maurice-konsept); 31 ve Horizonte zaten yayındaydı. `jefferson.vercel.app` başkasına ait olduğu için adres `jefferson-sooty-psi.vercel.app`.
- Canlı sitelerden önizlemeler: desktop 1440x810, mobil 860x1856 (webp). Horizonte masaüstü karesi açılıştaki villa seçiminden sonraki hero'dur.
- 3B proje bulutu seçkisine dokunulmadı (ilk 15 eski hâliyle).
- SSS portföy sayısı 57 → 65 (3 dil).
- Doğrulama: content:check 651/0, typecheck, lint, build.

## 2026-10-21 — Hikâyeler temizlendi, proje gezintisi düzeltildi (TASK-125)

- STORIES'ten silindi: Salih Defterali, Cyprokey, Gabfest 2025, Orchid Tent ve WORKS'te zaten olan mükerrer Aydın Transfer (3 dil çevirileriyle). Sayfaları artık 404, sitemap'te yok. Kalan tek hikâye: Bozüyük Dolmuşçular Derneği (`/projeler/dolmus`).
- Detay sayfasındaki önceki/sonraki artık yalnızca projeler tablosundaki projeler arasında döner (`getAdjacentProjects` → `project-list.ts`). Tablodan gizli projelerin ve hikâyenin detay sayfasında gezinti gösterilmez.

## 2026-10-21 — Dört yeni konsept proje (TASK-124)

- WORKS başına eklendi: Evolve (#01, WeEvolveIT referansı), Coffi (#02, Delta Cafés), Karga (#03, Louver), Neuneu (#04, Neutomni). Diğer projeler 05–57 olarak yeniden numaralandı.
- Naiben deseniyle: `client: "Piton"`, rol Front-end Development; metinler referans tasarımı açıkça anar, referans markası müşteri olarak yazılmaz. tr/en/ru `works` çevirileri, canlı Vercel linkleri.
- Canlı sitelerden önizlemeler: desktop 1440x810, mobil 860x1856 (webp).
- 3B proje bulutu: dört proje başa alındı; Mindloop, Dental Health, Securify, Araç Takip buluttan çıktı (seçki 15'te kaldı).
- SSS portföy sayısı 50 → 57 (3 dil).
- Doğrulama: content:check 642/0, typecheck, build; production sunucusunda 4 detay sayfası (tr/en/ru) ve projeler şeridi kontrol edildi.

## 2026-10-10 — Görsel yükleme hızı: proje bulutu ve cache (TASK-123)

- Anasayfa 3B proje bulutu 15 ham ekran görüntüsünü (1440px, ~1.250 KB) texture olarak indiriyordu. Texture'lar artık Next image optimizer'dan geliyor (`texture` alanı, `getImageProps`; yatay w=1080, dikey w=640): ~530 KB. Fallback kartları `image` (ham yol) ile next/image kullanmaya devam eder.
- Her kart ayrı `Suspense`: kartlar dokusu geldikçe belirir, 15'inin tamamı beklenmez.
- Sahne etkinleştirme ~2 ekran önceden (`rootMargin` 400px → 1600px); three.js paketi sayfa boştayken önceden indirilir (hareket azaltma / veri tasarrufunda indirilmez).
- Cache: `/assets/*` için `max-age=86400, stale-while-revalidate=2592000` (önceden `max-age=0`, her ziyarette her görsel yeniden soruluyordu); `images.minimumCacheTTL` 31 gün (optimize URL'ler deploy başına ayrı).
- Doğrulama: production build'de gerçek Chrome'da canvas çiziliyor, 15 doku optimize adresten. Not: headless Chrome'un yazılımsal WebGL'i bu sahnede güvenilir değil (canlıda da canvas açmıyor), ölçüm gerçek Chrome ile yapıldı.

## 2026-10-10 — Hizmetler menüsü sırası (TASK-122)

- Hizmet sırası: AI Entegrasyonu, ERP & CRM, Özel Yazılım, ardından Web Tasarım ve diğerleri eski göreli sırasıyla. `SERVICES` (`data.ts`) yeniden sıralandı ve `n` 01–18 yeniden numaralandı (içerik birebir aynı); menü listesi `SERVICE_SLUGS` aynı sıraya alındı.
- Etkisi: masaüstü/mobil menü, `/hizmetler` kartları ve kategori filtre sırası (AI ilk), hizmet detay numaraları, anasayfa 6 hizmet kartı (AI Entegrasyonu başa geçti), llms.txt. Footer hizmetleri listelemediği için değişmedi.
- Production build'de TR/EN menü (masaüstü + mobil), hizmetler sayfası, anasayfa ve detay sayfası doğrulandı.

## 2026-10-10 — Anasayfa öne çıkan projeler güncellendi (TASK-121)

- 3B proje bulutu (`PROJECT_CLOUD_SELECTION`) projeler sayfası ekran görüntüsü şeridinin ilk 15'iyle eşlendi: Naiben, Kabizzu, FurCRM, BT Elevator, Gel Gez Gör, Nexos, Alp Sigorta, Ambalaj Cini, Velair, Velis, 3 Monkeys, Mindloop, Dental Health, Securify, Araç Takip. Pinnacle, Sammy's Hotel, Beton Store, Virginia, Lithos ve Vanguard bulutan çıktı. 3. ve 5. kart (FurCRM, Gel Gez Gör) dikey kalır; Araç Takip'in mobil önizlemesi olmadığı için yatay.
- Production build'de TR/EN 1280 ve 390 px: 15 texture yüklendi, hata yok.
- Ayrı bulgu: EN anasayfada alt sahne göstergesi "06 · Projeler" (Türkçe) gösteriyor; incelenmeli.

## 2026-10-10 — Proje tablosundan 6 proje kaldırıldı (TASK-120)

- Projeler sayfası "Seçilmiş Projeler" tablosundan Özge Özler, RNV Trading, Homes in Mediterranean, Aydın Transfer, All Pro Cyprus ve Pampas Investment çıkarıldı (`HIDDEN_PROJECT_SLUGS`); tablo 31 → 25. Sayfanın JSON-LD listesi aynı kaynaktan gelir. Detay sayfaları açık kalır (200).

## 2026-10-10 — Nippo: proje adları ve kırmızı başlık vurguları (TASK-119)

- Projeler sayfasında ekran görüntüsü şeridindeki proje adları (500) ve tablo başlıkları (700) Nippo'ya geçti.
- Kırmızı başlık vurguları (`.em`) iç sayfalarda da anasayfa/fiyatlar ile aynı stile alındı: Nippo 700, italik değil. Kapsam: sayfa hero başlıkları (`sp-hero-title`), CTA başlıkları, teslim akışı ("çalışan sisteme"), proje detay özeti, etki paneli, Hakkında rakam/zaman çizelgesi/yetkinlik başlıkları ve referanslar. Kullanılmayan eski slider/stories stilleri değişmedi.
- Production build'de 14 rota × 390/1280 px: başlık içindeki tüm kırmızı vurgular Nippo 700 normal, taşma yok. Not: dev server (Turbopack) `globals.css` değişikliğini yeniden başlatmaya rağmen eski hâliyle sundu; doğrulama production build ile yapıldı.
- Ayrı bulgu: canlıda ve yerelde rastgele bir sayfada aralıklı React #418 (hydration metin uyuşmazlığı) görülüyor; bu değişiklikten önce de var, ayrıca incelenmeli.

## 2026-10-10 — Proje sırası: Mindloop grubu öne alındı (TASK-118)

- WORKS sırasında Mindloop, Dental Health, Securify, Araç Takip, Füze Güdüm, Lithos, Vanguard, Jack Portfolio ve Veldara 3 Monkeys'in arkasına taşındı; `n` 01–53 yeniden numaralandı (Mindloop 34 → 13). Her yerde gizli diğer projeler sonda kaldı. İçerik değişmedi (blok bazında birebir doğrulandı); ilk 6 proje aynı.
- Arslan Coin Center ve Aydın Transfer de ekran görüntüsü şeridinden çıkarıldı (şerit 27 proje). Production build ve TR/EN/RU iki görünüm testi geçti.

## 2026-10-10 — Projeler ekran görüntüsü şeridi sadeleştirildi (TASK-117)

- Projeler sayfası "Seçilmiş çalışmalar" desktop/mobil şeridinden 10 proje çıkarıldı: Halas Exchange, Arslan Estates, Arslan Group, Özge Özler, RNV Trading, Kardeşler Taxi, Homes in Mediterranean, All Pro Cyprus, EKH Yapı, Pampas Investment. Liste `SHOWCASE_HIDDEN_SLUGS` (`src/lib/project-list.ts`); tablo görünürlüğü ayrı `HIDDEN_PROJECT_SLUGS` ile yönetilir, detay sayfaları değişmedi. Şerit 39 → 29 proje, TR/EN/RU iki görünümde doğrulandı.

## 2026-10-10 — Teslim akışında mobil adım geçişi (TASK-116)

- Projeler sayfası "Nasıl çalışıyoruz" şeridi mobilde ekrana sığmadığı için 05 Devreye alma / 06 Büyütme sağda kalıyordu. Seçili adım şeritte otomatik ortalanır, böylece sonraki adım görünür hale gelir. İlk sürümdeki ← 0N / 06 → butonları kullanıcı isteğiyle kaldırıldı. Hover ile adım değişimi yalnız farede; dokunmatik kaydırma adımı değiştirmez.
- 390 px'te sıralı dokunuşla 01→06 ilerleme ve 04 seçilince 05'in görünmesi, 1280 px'te değişmeyen şerit tarayıcı testiyle doğrulandı.

## 2026-10-10 — Mobil ilk ekran yükü (TASK-115)

- **Yayın doğrulandı**: `db6a5fd` main'e pushlandı, Vercel başarılı; canlı TR/EN/RU ve temel sayfalar 200, hero q=60 yayında, 390 px'te 4 rotada taşma yok.
- Mobilde (≤1000 px) üst marka, sahne sayacı ve hero logosu ilk boyamada animasyonsuz/görünür; aurora drift ve sürekli composite işi durduruldu (`src/styles/mobile-first-paint.css`). Masaüstü floatIn/heroLogoFloat/auroraDrift korunur, reduced-motion statik görünümü aynı.
- Sayfaya özgü ve eski stiller `globals.css`'ten `src/styles/page-scoped/` altında 15 dosyaya taşındı, kullanan sayfa/component import eder (−1969/+198 satır). Hero logosu `quality={60}` (`next.config.ts` `images.qualities: [60, 75]`). Font dosyaları değişmedi; kayıpsız kazanç kanıtlanmadı.
- Aynı yerel üretim profilinde CSS transferi anasayfa 30,3 → 25,3 KB, hizmetler 28,6 → 23,8 KB, blog 29,1 → 24,1 KB (≈%16,5); anasayfa görseli 42,8 → 38,1 KB. TR anasayfa mobil medyan 86 → 87, LCP 4,18 → 3,97 sn; hizmetler LCP 3,77 → 3,70 sn (3 koşu), RU 87 → 87, blog 89 → 89, masaüstü 98 (CLS 0,0102 önceden de aynı).
- 34 sayfa × genişlik düzen karşılaştırmasında fark yok; 23 genel + kritik akışlar ve no-JS ilk boyama (7 rota/genişlik, dinamik reduced-motion, tema, menü/scroll ilerleme) geçti. Test betiğindeki üç hata düzeltildi (Accept başlığı, CSS yüklenmeden ölçüm, menü panel geçişi); site kodunda regresyon yok. Lint 0 hata, typecheck, 630 çeviri kontrolü, build geçti.
- Plan `piton-plans/mobile-first-paint-performance.md`; ham ölçümler `tmp/mobile-first-paint-2026-10-10/`.

## 2026-10-09 — Başlangıç animasyon motoru (TASK-114)
- **Yayın doğrulandı**: `acc4992` önceki 10 yerel commit ile main'e pushlandı; Vercel `dpl_9T5xDqZd6NLk4zbfQB9VxfgQnrc7` READY, www.pitonstudios.com/pitonstudios.com alias'ları bağlı. Canlı kök/TR/EN/RU anasayfa ve temel sayfalar + mobil menü, 9 kontrol geçti; hata/taşma yok. Lighthouse canlı skor tekrarı harici CPU/GPU yükü nedeniyle ertelendi; yalnız bu oturumun test süreçleri kapandı. Ayrıntı/9 canlı kayıt kalıcı startup-motion JSON release alanında.

- Ajan geliştirmesi ve bağımsız inceleme: altı Reveal çağrısı CSS + IntersectionObserver; beş varyant, 0,9 sn/easing/delay, once ve div/li API'si korunur. Gerçek %20 eşik, statik/dinamik reduced-motion, no-JS ve IO/hydration wrapper fallback'ları; tüm gözlemci/dinleyici/zamanlayıcı cleanup. Kullanılmayan Stagger export'ları kaldırıldı.
- CSS fallback iki uçta explicit transform none kullanır; implicit başlangıcın sonradan kimlik matrisi/containing block bırakması tarayıcı testinde bulundu ve düzeltildi. Proje spring, font preload ve 35 font binary'si korunur.
- Başlangıç fa0c98c, 30 nihai + 15 aday Lighthouse. JS transferi anasayfa 268,9 → 237,4 KB (%11,7), hizmetler 271,7 → 232,3 KB (%14,5), projeler 256,0 → 216,6 KB (%15,4). Toplam transfer %6,2/%8,4/%6,9 azaldı. Ana mobil CLS 0.
- Son matris harici CPU/GPU yükü altında: CPU benchmark medyanı 4264,5 → 2415; RU/blog uyarısı. Aday 86/87/87, son ana mobil medyan 86/87/87 olsa da güvenilir skor artışı iddia edilmez. Düşük EN/RU/blog/masaüstü sonuçları ve tüm kalibrasyonlar JSON'da korunur. Canlı 43 ile doğrudan karşılaştırma yok.
- 34 düzen kontrolü; nihai client navigation stillerle eşleşir. 23 genel + 11 portfolyo + 11 native kontrol, GPU offscreen 540/540, gerçek context loss sonrası 15 kartlı fallback, dört scroll testi başarılı. Lint 0 hata / 10 mevcut uyarı, typecheck, 630 çeviri kontrolü, Turbopack build 868 sayfa geçti.
- Plan `piton-plans/startup-motion-performance.md`, kalıcı 45 kayıt/kod hash'leri `piton-docs/startup-motion-2026-10-09.json`; ham betikler/görseller `tmp/startup-motion-2026-10-09/`. Kullanıcı main push istedi; Git üretim hedefi pitonworks-projects/piton-studios olarak doğrulandı. Yerel .vercel eski video-portfolio bağlantısı kullanılmaz; paket/lock/.env/config değişmedi.

## 2026-10-09 — Kritik ilk yükleme verisi ve dekorasyon (TASK-113)

- Üç ajanla anasayfa hizmet kartları sunucu slotuna, projeler 31 satır / 39 önizleme / altı alan ve teslim örneği için küçük yerelleştirilmiş props'a taşındı. Tam hizmet/proje verisi ve ilgili çeviri katalogları ilk istemci yükünden çıkarıldı; sahne metadata'sı ayrı modülde.
- Yılan kenarı sprite'ı boyut/DPR'a uygun Next image kaynağından Low öncelikle yüklenir: mobil ölçümde High 167.980 → Low 24.630 B. 36 dilim, altı kare ve geometri korunur; resize/DPR değişimi ve async cleanup doğrulandı. Görünmeyen/gizli sekmedeki terminal durur, görünürken devam eder; reduced-motion'da 21 satır statiktir.
- Space Grotesk variable bildirimiyle font-face 45 → 36; 35 WOFF2 içeriği aynı. Latin-only preload denemesi Türkçe ilk boyamayı yaklaşık 160 ms geciktirdiği için geri alındı; Latin Extended, Nippo/IBM ve lisanslar korunur.
- Başlangıç `31c9023`, varsayılan Turbopack üretim: 30 nihai önce/sonra + 30 ara deney Lighthouse. TR mobil medyan anasayfa 84 → 85, projeler 85 → 87, hizmetler 87 → 87; RU anasayfa tek kontrol 83 → 86. LCP anasayfa 4,44 → 4,32 sn, projeler 4,34 → 4,03 sn; transfer %10,1 / %25,8 azaldı. Mobil ana matris CLS 0; masaüstü 97–98.
- 34 düzen karşılaştırmasında fark yok, 23 genel ve 11 özel akış başarılı. Üç dilde metin/filtre/önizleme/teslim adımları, terminal pause/resume ve sprite çözünürlükleri doğrulandı. GPU ekran dışında 1035/1035 sabit; gerçek WebGL kaybında 15 kartlı fallback. Dört mevcut scroll testi, lint 0 hata / 10 mevcut uyarı, typecheck, 630 çeviri kontrolü ve build (868 sayfa) geçti.
- Plan/sonuç `piton-plans/critical-load-performance.md`, kalıcı JSON `piton-docs/critical-load-2026-10-09.json`; ham 60 rapor/betik/görseller `tmp/critical-load-2026-10-09/`. Google font bağlantı hatası için tüm derlemelerde geçici sistem TLS sertifika bayrağı kullanıldı; config/.env/lock değişmedi. Yerel ölçüm canlı 43 ile doğrudan karşılaştırılmaz. Push/deploy yapılmadı.

## 2026-10-09 — Öne çıkan projeler scroll mesafesi kısaltıldı (TASK-112)

- Anasayfa proje önizlemesinde kart başına scroll mesafesi 150 px'den 75 px'e indirildi; ilk dört proje yaklaşık yarı sticky mesafede tamamlanır.
- Projeler arası ilerleme, geri kaydırma, manuel HUD kontrolleri ve bölüm dışından normal sayfa akışı korunur.
- Proje scroll yardımcı fonksiyon testleri, lint, typecheck ve `pnpm build --webpack` başarılı.

## 2026-10-09 — Süreç bölümü ayrı sayfaya taşındı (TASK-111)

- Anasayfadaki “Nasıl Çalışıyoruz” bölümü ve sahne göstergesi akıştan çıkarıldı; içerik yerelleştirilmiş ayrı süreç sayfasında tutulur.
- `/tr/nasil-calisiyoruz`, `/en/how-we-work` ve `/ru/kak-my-rabotaem` sayfalarında altı adım tüm ekranlarda tek sütunda listelenir; süreç sayfasının alt CTA'sı korunur.
- Tarayıcıda 390 px süreç sayfasında tek sütun ve yatay taşmasız görünüm doğrulandı.

## 2026-10-09 — Mobil hizmet badge'leri yan yana (TASK-110)

- Anasayfa hizmet kartlarında sıra numarası ve kategori badge'i 480 px ve altında da aynı satırda kalır; dar kartlarda uzun kategori adları tek satır içinde ellipsis ile kısaltılır.
- Tarayıcıda 320 ve 390 px görünümde yatay sıra, 1280 px görünümde üç sütunlu masaüstü düzeni ve taşmasız sayfa doğrulandı.
- Lint 0 hata / 10 mevcut uyarı, typecheck ve `pnpm build --webpack` başarılı (868 sayfa).

## 2026-10-09 — Tablet ve mobil hizmetler iki sütun (TASK-109)

- Anasayfadaki altı hizmet kartı 1024 px ve altında iki sütun / üç satır olarak gösterilir; geniş masaüstünde üç sütun / iki satır korunur.
- Dar telefonlarda kategori etiketleri numaranın altına alınır; kart aralığı, iç boşluk ve yazı boyutu düzenlenir. Uzun metinler taşmadan kırılır; kart açıklamaları, listeler ve bağlantılar görünür kalır.
- Tarayıcıda 320/390/768/1024/1280 px ve üç dilde dar ekran kontrolü başarılı; kart/sayfa taşması yok.
- Lint 0 hata / 10 mevcut uyarı, typecheck ve `pnpm build --webpack` başarılı (868 sayfa).

## 2026-10-09 — Konuşalım istatistik sayıları Nippo (TASK-108)

- Fikrinizi & Projenizi Konuşalım bölümündeki 50+, 5+ ve 24h değerleri Nippo Bold 700 fontuna geçirildi.
- 1280 px masaüstünde üç değer, 390 px mobilde mevcut iki değer görünümü ve yatay taşma olmadığı tarayıcıda doğrulandı. Etiketler ve 24h'nin mobil görünürlük kuralı korunur.
- Lint 0 hata / 10 mevcut uyarı, typecheck ve `8d1ea8b` tabanı üzerine bu font değişikliğiyle ayrı dizinde `pnpm build --webpack` başarılı (868 sayfa). Kod değişikliği eşzamanlı TASK-106 commit'ine dahil oldu; bu kayıt TASK-108 doğrulamasını tamamlar.

## 2026-10-09 — CSS, niyetle ön indirme ve hizmet kataloğu (TASK-106)

- Üç ajanla ortak CSS sayfa/bileşen dosyalarına ayrıldı; kaynak 245.267 → 150.050 B. Kullanılmayan admin/galeri/lightbox stilleri kaldırıldı. Geliştirme font/proje rotalarının koşullu importları üretim CSS'ine deneme fontlarının sızmasını önler; font CSS'i 231 → 45 `@font-face`. Mobilde tüm hero başlıkları animasyon beklemeden görünür.
- Yerelleştirilmiş IntentLink ilk yüklemede viewport prefetch yapmaz; hover/focus/touch niyetiyle açılır, Save-Data/2G/çevrimdışı ve açık `prefetch={false}` korunur. Mobil blog RSC istekleri 143 → 0; ilk yükleme transferi %54,8 azaldı.
- Hizmet kartlarının metni sunucuda, filtre etkileşimi istemcide kalır. 18 SVG ayrı importla yakına gelince yüklenir, ekran dışında DOM'dan çıkarılır. Mobil hizmetler JS %18,2, HTML %45,4, toplam transfer %26,8 azaldı.
- Aynı varsayılan Turbopack üretim profilinde 32 ana + 2 ek Lighthouse: mobil anasayfa medyan 81 → 84, hizmetler 83 → 88, blog 86 → 89, fiyatlandırma 80 → 87, iletişim 80 → 89. Anasayfa LCP 4,75 → 4,40 sn, hizmetler 4,42 → 3,89 sn; mobil ana matris CLS 0. Projeler listesi 86 → 85 (ek tekrarlar 84/84): transfer azalsa da bu sayfada skor artışı doğrulanmadı. Masaüstü 98–99.
- 34 düzen karşılaştırmasında stil/boyut farkı yok; 23 akış kontrolü, mobil/masaüstü istemci gezinmesi, üç dilde filtreler, hero kırılımı, menü/scroll lock, JS kapalı ilk ekran ve tema başarılı. Proje canvas'ı yakında açılır, ekran dışında GPU çizimi durur (945/945); gerçek WebGL kaybında 15 projelik fallback çalışır. Geliştirme rotaları üretimde 404, dev'de 200 ve kullanılabilir.
- Lint 0 hata / 10 mevcut uyarı, typecheck, 630 çeviri kontrolü, varsayılan üretim build (868 sayfa) başarılı. Plan/ölçüm sınırları `piton-plans/performance-followup.md`, kalıcı veri `piton-docs/performance-followup-2026-10-09.json`. Push/deploy yapılmadı; yeni yerel skor bildirilen canlı 43 ile doğrudan önce/sonra sayılmaz.
- Ayrı TASK-107 font commit'i korunarak son üretim build/typecheck tekrar geçti; anasayfa 84/84/83 (medyan 84), LCP medyan 4,44 sn ve CLS 0. Oturum toplamı 37 Lighthouse; son mobil/masaüstü hero istatistik fontu ve taşmasız düzen doğrulandı.

## 2026-10-09 — Hero istatistik sayıları Nippo (TASK-107)

- Hero altındaki istatistik barında 50+, 10+, 12 ve 3 sayıları Nippo Bold 700 fontuna geçirildi. Ortak stil mobil/masaüstü ve tüm dillerde uygulanır.
- Tarayıcıda 390 px mobil ve 1280 px masaüstü görünümde dört sayının font ailesi/ağırlığı doğrulandı; mobilde yatay taşma yok.
- Lint 0 hata / 10 mevcut uyarı, typecheck ve mevcut HEAD + bu font değişikliğiyle ayrı dizinde `pnpm build --webpack` başarılı (868 sayfa).

## 2026-10-09 — Canlı site performans denetimi (TASK-105)

- Dokuz Türkçe sayfa türünde mobil/masaüstü, anasayfa/hizmetler tekrarları, EN/RU ve kök yönlendirme dahil 25 Lighthouse 13.5.0 ölçümü. TR mobil anasayfa 73/72/73 (medyan 73), LCP medyan 3,65 sn, TBT 305 ms; hizmetler 78/71/89 (medyan 78), LCP medyan 5,46 sn. Masaüstü 97–100. Bildirilen 43 bu koşullarda tekrarlanmadı.
- Canlıda erken mobil WebGL, ekran dışı proje görselleri, 22 font / 231 KiB, ham hero logosu ve fazla RSC ön indirmesi doğrulandı. Önceki yerel TASK-104 iyileştirmeleri canlıda görünmüyor; yerel ve canlı sonuçlar ayrı tutuldu.
- Kalıcı Markdown/JSON raporu `piton-docs/performance-audit-2026-10-09.*`; ham HTML/JSON ve betikler `tmp/performance-audit-2026-10-09/`. PSI API kota hatası nedeniyle gerçek kullanıcı INP/p75 verisi elde edilmedi. Üç mobil tarayıcı kontrolünde sayfa/kaynak hatası veya yatay taşma yok.
- Uygulama kodu değişmedi; ajan geliştirmesi, push ve deploy yapılmadı. Rapor verileri 25 ham kayıtla karşılaştırıldı; lint 0 hata / 10 mevcut uyarı, typecheck ve varsayılan üretim build (868 sayfa) başarılı.

## 2026-10-09 — Mobil ilk yükleme ve Lighthouse (TASK-104)

- Hero'da hazır olmayan GLB için indirilen 3B logo modülü kaldırıldı. Boyutlu, responsive ve yüksek öncelikli `next/image` hero logosu kullanılır; nav / mobil menü / intro logoları da optimize edilir. Mobil hero SSR ile görünür; intro perde / scroll kilidi ve ilk ekran reveal gecikmesi kaldırıldı. Masaüstü intro korunur.
- Dekoratif WebGL arka planı telefonlarda açılmaz. Proje bulutunun WebGL yoklaması, paketi ve 15 dokusu yalnız bölüme yaklaşınca yüklenir; checking aşamasında sticky alan korunur. Canvas ekran dışına çıktığında veya sekme gizlendiğinde çizim durur.
- IBM Plex Mono'nun tüm varyantlarını preload etmek yerine gerekli dosyalar yüklenir. Kapalı mobil menü / fallback linklerinde route prefetch kapalı; yılan sprite'ı görünür olunca indirilir. Kullanılmayan saat zamanlayıcısı kaldırıldı.
- Aynı yerel webpack üretim profilinde mobil Lighthouse **59 → 83** (üç son ölçüm 83/83/83); LCP **7,1 → 4,4–4,5 sn**, TBT **630 → 10 ms**, CLS **0,002 → 0**. JS **602 → 283 KB**, font **233 → 111 KB**, görsel **1.288 → 42 KB**. FCP **1,5 → 1,8 sn**. Varsayılan Turbopack üretim kontrolü: **81**, LCP 4,7 sn, TBT 10 ms.
- 390×844 / 430×932 / kısa yatay / masaüstü, üç dil, mobil menü, proje kontrolleri, reduced-motion / Save-Data / gerçek WebGL context loss fallback ve JS kapalı ilk ekran doğrulandı. Ekran dışında GPU çizim sayısı sabit kalır. Sayfa hatası yok.
- Lint 0 hata / 10 mevcut uyarı, typecheck, 630 çeviri kontrolü, webpack ve varsayılan üretim build başarılı (868 sayfa). Ölçümler / sınırlar / yeniden çalıştırma yöntemi `piton-plans/mobile-performance.md`; canlı skor deploy sonrası ayrıca ölçülmelidir.

## 2026-10-08 — Naiben ilk sırada, Radyo Juke slider'dan çıkarıldı (TASK-103)

- Naiben portfolyoya #01 olarak eklendi; mevcut projeler bir sıra ilerledi. Projeler sayfasındaki görsel şeridi, seçilmiş işler tablosu ve ItemList JSON-LD Naiben ile başlar. Ana kaynak 53, görünür tablo 31 proje içerir.
- Anasayfa proje bulutu Naiben ile başlar; Radyo Juke yalnızca bu seçkiden çıkarıldı. 15 kart ve yedi projelik gezinme korunur.
- Canlı siteden masaüstü ve mobil WebP önizlemeleri, canlı site bağlantısı ve TR/EN/RU proje açıklamaları eklendi. Metinler Neiden tasarım referansına dayanan React/TypeScript ön yüz geliştirme konseptini anlatır.
- Tarayıcıda ilk sıra, görsel yüklemesi, detay bağlantısı, masaüstü/mobil önizleme seçimi ve mobil taşma kontrol edildi. Anasayfa HUD'u Naiben'i #01 gösterir; Radyo Juke bulunmaz. Üç dilin üretim HTML'inde detay sayfaları ve 31 öğeli ItemList doğrulandı.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck, 630 çeviri kontrolü ve `pnpm build --webpack` başarılı (868 sayfa).

## 2026-10-08 — Mobil iletişimde Fiverr gizlendi (TASK-102)

- Ortak iletişim bölümündeki Fiverr bağlantısı mevcut mobil kırılımında (1000 px ve altı) gizlenir; diğer sosyal bağlantılar otomatik yeniden dizilir.
- Tarayıcıda 423 px mobil görünümde yedi sosyal bağlantı ve Fiverr'ın gizlendiği, 1280 px masaüstünde sekiz bağlantının korunduğu doğrulandı.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck ve `pnpm build --webpack` başarılı (862 sayfa).

## 2026-10-08 — Dört projelik sayfa akışı ve isteğe bağlı gezinme (TASK-101)

- Normal anasayfa kaydırması ilk dört projeyi 450 px kısa sticky önizlemede gösterir; ardından Neden Piton bölümüne devam eder. Proje alanındaki doğrudan tekerlek/dokunma mevcut yedi projelik gezinmeyi sürdürür.
- Sayfa ve doğrudan gezinme ilerlemeleri birlikte korunur; elle beşinci/altıncı projeye gidip sayfaya dönmek slider'ı geri sarmaz. On beş görünür kart ve HUD kontrolleri korunur.
- Önizleme yalnızca anasayfa WebGL modunda uygulanır. Reduced-motion/Save-Data/WebGL fallback ve bağımsız V2 prototipi ek kaydırma mesafesi almaz; WebGL hata sınırı da fallback moduna geçer. Açıklama üç dilde güncellendi.
- Tarayıcıda 1280×720 görünümde kenardan 1 → 2 → 3 → 4 → Neden Piton akışı, geri dönüş, proje alanında sayfa sabitken 5/6'ya devam ve alan dışından geri sarmadan çıkış doğrulandı.
- Dört davranış testi (dört proje sınırı, elle gezinmenin korunması, geri kaydırma, kısa seçkiler), lint (0 hata / 18 mevcut uyarı), typecheck, 627 çeviri kontrolü ve `pnpm build --webpack` başarılı (862 sayfa).

## 2026-10-08 — Hero üst satırı kaldırıldı (TASK-100)

- “Tasarım · Kod · AI — Dijital Stüdyo” satırı ve Reveal kapsayıcısı ortak HeroScene'den kaldırıldı; logo görselinden doğrudan piton başlığına geçilir. Değişiklik tüm dillerde ve font karşılaştırmasında uygulanır.
- Tarayıcıda 390 px mobil ve 1280 px masaüstü görünümde satırın bulunmadığı, marka başlığının korunduğu ve yatay taşma olmadığı doğrulandı.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck ve `pnpm build --webpack` başarılı (862 sayfa).

## 2026-10-08 — Mobil Neden Piton kartları iki sütun (TASK-099)

- 480 px ve altındaki telefonlarda tek sütun kuralı kaldırıldı; sekiz özellik iki eşit sütunda, 8 px aralıkla gösterilir. İkonlar metnin üstüne alınarak dar kartlarda başlık ve açıklamaya yer açıldı.
- Tablet/masaüstü düzeni ve tüm metinler korunur. Tarayıcıda 390 px görünümde iki sütun, sekiz kart, kart/sayfa taşması olmadığı ve 1280 px masaüstü düzeni doğrulandı.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck ve `pnpm build --webpack` başarılı (862 sayfa).

## 2026-10-08 — Mobil süreç alt notu kaldırıldı (TASK-098)

- Mobil anasayfa süreç bölümünde “Çoğu proje…” notu ve “Projeni anlat” butonu gizlendi. Reveal kapsayıcısı da gizlenir; bölüm Detaylar butonuyla biter, boş alt satır kalmaz.
- Masaüstü anasayfa ve ayrı süreç sayfasındaki not/CTA korunur. Tarayıcıda 390 px mobil görünüm, 1280 px masaüstü ve Detaylar akışı doğrulandı.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck ve `pnpm build --webpack` başarılı (862 sayfa).

## 2026-10-08 — Mobil süreç özeti ve Detaylar sayfası (TASK-097)

- 640 px ve altındaki anasayfada Nasıl Çalışıyoruz bölümünün altı kartı gizlendi; açıklamanın altına “Detaylar” bağlantısı eklendi. Masaüstü kartları ve mevcut Projeni anlat bağlantısı korunur.
- Yeni `/process` rotası TR `/nasil-calisiyoruz`, EN `/how-we-work`, RU `/kak-my-rabotaem` yollarında çalışır. Ortak bileşenin sayfa varyantında altı adım her genişlikte açık ve iletişim bağlantısı ayrı sayfaya gider.
- Yeni sayfa ortak site görünümünü, yerelleştirilmiş metadata/canonical/hreflang, WebPage/breadcrumb JSON-LD ve sitemap girdilerini kullanır.
- Tarayıcıda 390 px mobil anasayfa → Detaylar → altı açık kart akışı, 1280 px masaüstünde kutuların korunması, üç dilde yeni sayfalar ve yatay taşma kontrol edildi.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck, 627 çeviri kontrolü ve `pnpm build --webpack` başarılı (862 sayfa).

## 2026-10-08 — İkinci bölüm istatistik etiketleri Nippo (TASK-096)

- Spark CTA'daki “Tamamlanan Proje” ve “Yıllık Deneyim” etiketleri Nippo Medium 500 kullanır.
- İstatistik sayıları ve “Yanıt Süresi” etiketi mevcut mono fontta kalır; değişiklik üç dilde ortak stillerden uygulanır.
- Tarayıcıda etiketlerin font ailesi ve ağırlığı, sayıların korunması ve yatay taşma olmadığı doğrulandı; mobil önizleme görsel olarak kontrol edildi.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck ve `pnpm build --webpack` başarılı (859 sayfa).

## 2026-10-08 — Seçilmiş Projeler görünürlüğü (TASK-095)

- Kullanıcının belirttiği 16, 17, 18, 19, 20, 21, 23, 26, 32, 36–45, 50, 51, 52 numaralı 22 proje yalnızca projeler sayfasındaki Seçilmiş Projeler tablosundan gizlendi; 30 kayıt gösterilir.
- Slug tabanlı seçki `src/lib/project-list.ts` içinde tutulur. Alan filtreleri, sayaçlar ve ItemList JSON-LD aynı seçkiyi kullanır; mevcut proje numaraları korunur.
- Üst görsel şeridi, teslim akışı, detay sayfaları ve diğer sayfalar korunur; ana `WORKS` kaynağı 52 proje içerir.
- Tarayıcıda 30 satır, tam numara eşleşmesi, 38 görsel kartının korunması, 30 öğeli JSON-LD ve alan filtresi doğrulandı; mobil görünüm kontrol edildi.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck ve `pnpm build --webpack` başarılı (859 sayfa).

## 2026-10-08 — Kabizzu ilk sırada (TASK-094)

- Projeler listesinde Kabizzu #01, Velis LTD #10 olarak yer değiştirdi. Görsel şeridi, proje tablosu ve ItemList JSON-LD ortak `WORKS` sırasını kullanır.
- 52 proje kaydı ve iki projenin içerikleri korunur; sıra numaraları güncellenir. Gizlenecek projelerin isimleri kullanıcıdan bekleniyor.
- Yerel tarayıcıda Kabizzu'nun ilk sırada, Velis LTD'nin onuncu sırada olduğu doğrulandı. Kayıt sayısı, benzersiz slug/numaralar ve iki detay kaydı kontrol edildi.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck ve `pnpm build --webpack` başarılı (859 sayfa).

## 2026-10-08 — Anasayfa Hakkında bölümü kaldırıldı (TASK-093)

- Hakkında / Biz bölümü `SCENES` ve anasayfa render akışından kaldırıldı. Yedi bölüm kaldı; süreç bölümünü doğrudan iletişim izler, alt sayaç otomatik 07 gösterir.
- Kullanılmayan `AboutScene` import'u ve anasayfa istemcisine gönderilen `about` çevirileri kaldırıldı. Ayrı Hakkında sayfası ve nav/footer bağlantıları korunur.
- İletişim üst etiketi üç dilde § 05 olarak güncellendi; kayıtlı Hakkında bileşeni ve font stilleri silinmedi.
- Tarayıcıda yedi bölümün sırası, `#about` bulunmaması, süreç → iletişim komşuluğu, sayaç ve yatay taşma doğrulandı.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck, 627 çeviri kontrolü ve `pnpm build --webpack` başarılı (859 sayfa).

## 2026-10-08 — Projelerden vurgusu Nippo ve marka rengi (TASK-092)

- Anasayfa Öne Çıkan Projeler başlığındaki “projelerden” kelimesi Nippo Bold 700 ve `--accent` firma rengiyle vurgulanır.
- `projectCloud.titleAccent` üç dile eklendi; tam başlık metni ve `SplitWords` kelime animasyonu korunur. Vurgu yalnızca anasayfa varyantında uygulanır.
- Tarayıcıda başlığın tam metni, yalnızca hedef kelimede Nippo 700 ve firma rengi, ayrıca mobilde yatay taşma olmadığı doğrulandı. Yeni çeviri anahtarından önceki HMR oturumunun uyarıları sayfa yenilenince temizlendi.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck, 627 çeviri kontrolü ve `pnpm build --webpack` başarılı (859 sayfa).

## 2026-10-08 — Altı adımda vurgusu Nippo (TASK-091)

- Nasıl Çalışıyoruz başlığındaki “altı adımda” vurgusu Nippo Bold 700, normal stil kullanır; kırmızı vurgu rengi korunur.
- Tarayıcıda font ailesi, ağırlığı ve normal stil doğrulandı; mobil önizlemede yatay taşma yok.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck ve `pnpm build --webpack` başarılı (859 sayfa).

## 2026-10-08 — Bölüm etiketleri ve ürünler vurgusu Nippo (TASK-090)

- Anasayfa bölüm etiketleri (Öne Çıkan Projeler, Not, Hizmetler, Nasıl Çalışıyoruz, Hakkında, İletişim ve Spark CTA üst etiketi) Nippo Medium 500 kullanır. Hizmetler etiketinin § 04 numarası da aynı fonttadır.
- Hakkında başlığındaki “ürünler” vurgusu Nippo Bold 700, normal stile geçti. Hakkında üst etiketindeki inline stiller `.about-eyebrow` sınıfına taşındı.
- Tarayıcıda dokuz metin parçasının Nippo ailesi/ağırlığı doğrulandı; 423 px görünümde yatay taşma yok. Hakkında ve süreç bölümleri görsel olarak kontrol edildi.
- Turbopack eski global CSS'i sunmayı sürdürdüğü için yerel sunucu `pnpm dev --webpack --port 3000` ile yeniden başlatıldı; güncel stiller tarayıcıda doğrulandı.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck ve `pnpm build --webpack` başarılı (859 sayfa).

## 2026-10-08 — Nippo başlık vurguları ve proje kaydırma alanı (TASK-089)

- “Fikrinizi & Projenizi Konuşalım” başlığının vurgusu ve “Neden Piton?” başlığındaki “Piton?” Nippo Bold 700 kullanır; yapay italik kaldırıldı. Soru işareti üç dilde vurguya dahil, aradaki boşluk giderildi.
- Proje bulutu yalnızca görsellerin bulunduğu orta alanda tekerleği tüketir. Başlık, bilgi paneli, yan boşluklar ve kenarlardan kaydırma sayfaya bırakılır; ilk/son projede mevcut uçtan çıkış korunur.
- Mobilde 320svh sticky alan ve sayfa kaydırmasına bağlı proje ilerlemesi kaldırıldı. Bölüm 100svh; proje alanında başlayan dikey/yatay dokunma ilerletir, dışarıda başlayan hareket sayfaya kalır. Anasayfada otomatik ilerleme kaldırıldı; bağımsız V2 prototipinin yatay/otomatik davranışı sürer.
- Tarayıcıda 1440×1000 ve 390×844 ölçülerinde tekerlek senaryoları doğrulandı: proje alanında sayaç ilerlerken sayfa sabit; başlıkta ve yan boşluklarda sayaç sabitken sayfa sonraki bölüme geçiyor. Son projeden çıkış, Nippo vurguları ve yatay taşma kontrol edildi.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck, 627 çeviri kontrolü ve `pnpm build --webpack` başarılı (859 sayfa).

## 2026-10-08 — Hero rozetleri Nippo (TASK-088)

- Hero rozetleri IBM Plex Mono 600 yerine Nippo Medium 500 kullanır. Ortak `.chip` stili anasayfa ve font karşılaştırmasında uygulanır; rozet fontu karşılaştırmadaki başlık seçiminden bağımsızdır.
- Yerel sunucu eski CSS'i tuttuğu için yeniden başlatıldı. Tarayıcıda altı rozetin Nippo 500 kullandığı ve mobilde yatay taşma olmadığı doğrulandı.
- Doğrulama: lint 0 hata / 18 mevcut uyarı; üretim derlemesi `pnpm build --webpack` ile başarılı (859 sayfa). Typecheck, derleme sırasında yenilenen `.next/types` ile çakıştığı için derleme sonrası tekrar çalıştırıldı ve geçti.

## 2026-10-08 — Küçük harfli marka yazısı (TASK-087)

- Hero başlığı üç dilde “piton” oldu. Anasayfa/iç sayfa nav ve mobil menüdeki marka yazıları, font karşılaştırmasının 26 kartı ve önizleme logosu aynı küçük harfli yazımı kullanır.
- Tarayıcıda Gotico Antiqua ile önizleme, anasayfa hero/nav ve mobil menü doğrulandı. Lint 0 hata / 18 mevcut uyarı; typecheck başarılı.
- Google Fonts indirme bağlantısı Turbopack derlemesini engelledi; `pnpm build --webpack` ile üretim derlemesi başarılı (859 sayfa).

## 2026-10-08 — Qurova kayıtlı aday ve Gotico Antiqua (TASK-086)

- `/tr/font-lab` 24 → 26 font: Qurova DEMO Bold “Kayıtlı”, Gotico Antiqua “Yeni” olarak ilk sıraya eklendi. Önizleme Gotico Antiqua seçili açılır; ana sitedeki Nippo seçimi korunur.
- Gotico Antiqua için verilen bağlantının kullandığı Fust & Schöffer “Durandus” 118G varyantı resmi ANRT kaynağından alındı; orijinal OTF, OFL 1.1 lisansı ve yazar bilgileri birlikte saklandı. Hero ve logo doğal 400 ağırlığında gösterilir.
- Qurova demo dosyası public repoda dağıtılmaz; indirme betiği eksik OTF'yi kaynağından alır, yerelde saklar. Demo lisans notu kaydedildi; Qurova seçilince ticari kullanımın tam sürüm lisansı gerektirdiği gösterilir.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck ve production build başarılı (859 sayfa). Masaüstü 1440px ve mobil 390px'te yeni fontun hero/logo görünümü ve Qurova'ya geçiş kontrol edildi; yatay taşma yok. Production karşılaştırma rotası 404.

## 2026-10-08 — Mobil alt kontrol hizalaması (TASK-085)

- Mobil sahne göstergesi ve WhatsApp/telefon butonları ortak alt boşluk ve 42px yükseklik kullanıyor. ≤480px'te 12px, 481–1000px'te 20px alt boşluğa cihazın güvenli alanı ekleniyor.
- Tarayıcıda 360, 390, 430, 480, 481, 768, 844 (yatay) ve 1000px genişliklerde üst/alt kenarlar ve yükseklikler eşit. Masaüstü 1001/1440px görünümü korundu.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck ve production build başarılı (859 sayfa). Eski CSS sunan yerel geliştirme sunucusu yeniden başlatıldı.

## 2026-10-08 — Marka fontu: karşılaştırma ve Nippo (TASK-084)

- `/tr/font-lab`: mevcut hero bileşeni ve logo yazısı üzerinde 24 font seçeneği. Modern (10), karakterli (6), teknolojik (6), serif (2); font adı/açıklama araması, kategori filtreleri ve önizleme seçicisi.
- Font seçimi hero ve logo metnini birlikte değiştirir; doğal ağırlıklar korunur (400/700). Mobilde kart seçimi önizlemeye kaydırır; önizlemedeki seçiciyle font değiştirilebilir.
- Kullanıcı Fontshare **Nippo**'yu seçti: anasayfa hero başlığı 700, ortak nav ve mobil menüdeki Piton yazısı 500. Diğer metinler mevcut fontlarında. `next/font/local` ve `--font-brand` ile üç dilde aynı marka fontu.
- Nippo'nun ITF FFL 2.0 lisansı ve kaynak notu saklandı. Public repoda font dağıtmamak için WOFF2 dosyaları gitignore'da; `pnpm dev/build` resmi Fontshare CDN'inden eksik dosyaları indirir. Ziyaretçi tarayıcısı harici font sunucusuna bağlanmaz. Qurova demo dosyası kaldırıldı; karşılaştırmada Nippo seçili.
- Karşılaştırma rotası yalnızca geliştirme ortamında açık ve `noindex`; nav/sitemap'e eklenmedi, production'da 404.
- Doğrulama: lint 0 hata / 18 mevcut uyarı, typecheck ve production build başarılı (859 sayfa). Tarayıcıda masaüstü/mobil hero, nav, iç sayfa logosu ve mobil menü; font araması, kategori ve boş sonuç; 500/700 ağırlıkları ve gövde fontunun korunması kontrol edildi. Nippo indirme ve yerel dosya önbelleği çalışıyor.

## 2026-10-02 — Marka adı: Piton Studios → Piton (TASK-083)

- Sitedeki tüm görünen metinlerde "Piton Studios" → "Piton": nav/menü, footer telif satırı, preloader, hero, OG görselleri, sayfa başlık eki, breadcrumb/JSON-LD, `llms.txt`, RSS başlığı, e-posta şablonları (bildirim, otomatik yanıt, kampanya), `messages/{tr,en,ru}.json`, 60 blog MDX'i (gövde + `author`) ve 9 hukuki MDX.
- Anasayfa hero başlığı tek kelime "Piton" oldu (`hero.title2` "Studios" vurgusu kaldırıldı).
- Dilbilgisi: Türkçe ekler "Piton'da / Piton'dan / Piton'dur" olarak düzeltildi; İngilizcede "Piton's".
- SEO: Organization ve WebSite JSON-LD'ye `alternateName: "Piton Studios"` (`SITE.formerName`) eklendi — domain aynı kaldığı için eski adla aramalar eşleşsin. `llms.txt` girişinde de "eski adıyla Piton Studios" yazıyor.
- Hukuki metinlerde ticari ad değiştiği için `LEGAL.updated` → 2026-10-02.
- Değişmeyenler: domain, e-posta adresi, sosyal hesap URL'leri, paket adı, SSS anchor id'si `what-is-piton-studios`, eski sosyal medya çıktıları.

## 2026-09-21 — Ambalaj Cini önizleme görselleri

- Ambalaj Cini'nin masaüstü (1440×810) ve mobil (430×928 @2x) önizlemeleri canlı siteden (ambalajcini.com) çekildi → `public/assets/previews/{desktop,mobile}/ambalaj-cini.webp`. Mobilde PWA "uygulama olarak yükle" balonu kapatılarak çekildi.
- `data.ts`'te projeye `previews` ve canlı site `url`'i eklendi.

## 2026-09-20 — Proje sayacı 50+ ve takım kartı ismi

- Anasayfa Spark sahnesindeki "Tamamlanan Proje" sayacı `40+` → `50+` (`scenes/spark.tsx`); hero "Rakamlarla Piton Studios" istatistiği `49+` → `50+` (tr/en/ru). Portfolyoda 52 proje var.
- Hakkında → Takım kartında isim "Ömer Faruk Güngör" oldu (`legal.ts`'teki veri sorumlusu adıyla aynı); avatar baş harfleri `ÖG` kaldı.
- Açık: SSS cevaplarında hâlâ "49 teslim edilmiş proje" / "50 proje" geçiyor — güncellenmedi.

## 2026-09-20 — Liste görselleri, blog sayfalama ve blog yazı görselleri (TASK-080..082)

**Projeler tablosu — görsel kolonu (TASK-080)**
- Proje tablosunda No. ile başlık arasına 16:9 ekran görüntüsü kolonu (masaüstü 96px, ≤1000px 56px, `loading="lazy"`). Kaynak mevcut `previews.desktop` görselleri — yeni dosya eklenmedi.
- Ekran görüntüsü olmayan 15 projede başlık baş harfleri gösteriliyor (`pp-row-thumb-empty`); ilk hali proje numarasını basıyordu, soldaki `[08]` kolonuyla tekrar ettiği için değiştirildi.
- Hover'da görsel `scale(1.06)` + vurgu rengiyle çerçeveleniyor; `prefers-reduced-motion`'da hareket yok.

**Hizmetler listesi — kart görselleri (TASK-080)**
- 18 hizmet kartının hepsinde kendi SVG hero sahnesi (`SERVICE_ART`), kartın üstünde 16:10 kutuda. Sarmalayıcı `services/service-card-art.tsx` (`pricing-art.tsx` deseni) — sahne chunk'ı yalnızca kart görünüm alanına 400px yaklaşınca render ediliyor, kutu oranlı olduğu için layout kaymıyor.
- 18 sahne aynı anda dönmesin diye listede animasyon varsayılan olarak kapalı; yalnızca `@media (hover: hover)` altında kart hover'ında çalışıyor. Hizmet detay sayfası ve fiyat kartları etkilenmedi.
- Kartta zaten başlık + açıklama olduğu için sahne `aria-hidden`; yeni çeviri anahtarı eklenmedi. CSS `services-list.module.css`'te (globals.css'e dokunulmadı).
- ⚠️ Bu, TASK-077'deki "görseller yalnızca hizmet detayında, menü/listelerde yok" kararını **tersine çeviriyor** — kullanıcı kararıyla.

**Blog sayfalama (TASK-081)**
- Sayfa başına 10 yazı (20 yazı → 2 sayfa). Yol tabanlı, query param değil: `/tr/blog/sayfa/2`, `/en/blog/page/2`, `/ru/blog/stranitsa/2` ve etiket karşılıkları. `sayfa/1` → kanonik listeye 307, aralık dışı/sayı olmayan → 404.
- `POSTS_PER_PAGE` + `getPageCount` + `paginatePosts` + `parsePageParam` `src/lib/blog.ts`'te; URL'ler tek kaynaktan (`src/lib/blog-links.ts`) — sayfa, metadata, sayfalama bileşeni ve sitemap aynı yardımcıyı kullanıyor.
- SEO: her sayfa kendi canonical'ı, `rel=prev/next`, başlık/açıklamada "Sayfa X / Y". Sitemap sayfalanmış blog adreslerini hreflang'li içeriyor (545 URL); etiket sayfaları `selfOnlyAlternates` olarak kaldı.
- Sayfalama bileşeni `<nav aria-label>` + `aria-current="page"`; CSS `blog-pagination.module.css`. Metinler `blog.pagination` × 3 dil.
- Yan fayda: 4 yerde tekrarlanan yazı kartı şeridi `src/components/blog-post-list.tsx`'e ortaklandı; blog ve etiket sayfaları ince route kabuğu oldu (`blog-index-view.tsx`, `tag-view.tsx`).
- Not: şu an hiçbir etiketin 10'dan fazla yazısı yok (en çok `web tasarım` = 10) — etiket sayfalaması kodda hazır ama canlıda görünmüyor.

**Blog yazı görselleri (TASK-082)**
- `src/components/blog-visuals/`: `translationKey` başına 1 hero SVG sahnesi (20) + konusu şema gerektiren 9 yazıda gövde şeması. Sahneler dil bağımsız (kelime/rakam içermez), tr/en/ru aynı sahneyi paylaşıyor; palet `service-visuals/kit`'ten geliyor, yeni palet tanımlanmadı.
- Gövde şeması MDX'ten `<BlogFigure name="…" />` ile kullanılıyor (`mdx-components.tsx`); 9 yazı × 3 dil = 27 yerleştirme, `alt` ve `caption` her dilin kendi MDX'inde. Hero dekoratif (`aria-hidden`), gövde şeması `role="img"` + görünür açıklama.
- Blog **listesi** kartlarında da aynı sahnenin küçük hali var (`blog-card-art.tsx`, IntersectionObserver'la tembel). Kart düzeni iki sütuna geçti — solda görsel, sağda metin; ≤700px tek sütun (`.blog-card-link--art`).
- `BLOG_ART` istemci modülü olduğu için sunucu tarafı "bu yazının sahnesi var mı" sorusunu `blog-visuals/art-keys.ts` → `hasBlogArt()` ile soruyor; `BLOG_ART` bu listeye göre tiplendiği için iki liste derlemede birbirinden kayamıyor.
- Sahnelerin tamamı PNG'ye çevrilip gözle incelendi; üst üste binen katmanlar, yanlış WhatsApp tik sayısı, kutu gibi görünen veritabanı silindiri gibi hatalar düzeltildi.

**Doğrulama**: `pnpm build` 844 statik sayfa (841'den), `typecheck` 0 hata, `lint` 0 hata / 18 mevcut uyarı, `content:check` 615/615.
**Süreç notu**: üç iş üç paralel ajanla yürütüldü (dizin izolasyonu; `globals.css` ve `messages/*.json` tek sahibe verildi). Dev sunucusu bir ara eski CSS'i `.next` önbelleğinden servis etti — `.next` silinip yeniden başlatılarak çözüldü.

## 2026-09-20 — Fiyatlar sayfası: mobil uygulama ve aylık büyüme hizmetleri (TASK-079)

- **Mobil uygulama paketi** (5. kart, tam genişlik): **180.000–500.000 ₺** / €4.000–€11.100. Band piyasa taramasıyla belirlendi — TR'de cross-platform MVP 120.000–250.000 ₺, orta seviye iş uygulaması 250.000–500.000 ₺ (Edvido, Makrops, Demircode; uluslararası RN/Flutter MVP $5–25k). Taban mevcut özel web uygulaması bandının (150.000 ₺+) üstünde: iki mağaza, gerçek cihaz testi, store review ve bildirim altyapısı. İçerik ve "8–16 hafta" süresi `mobile-app` hizmet sayfasının kendi verisinden.
- **Aylık büyüme hizmetleri** bölümü (paketlerin altında, 3 kart, hizmet sayfalarına linkli): SEO & GEO **7.000 ₺/ay** (€150), Google Ads ve Meta Reklamları **10.000 ₺/ay** (€200). Bant etiketi reklam hizmetlerinde "aylık yönetim · bütçe hariç"; bölüm notunda reklam bütçesinin Google/Meta'ya doğrudan ödendiği ve hizmet sayfasındaki asgari 1.500 $/ay bütçe önerisi yazılı. Uydurma rakam yok.
- Metinler `messages/{tr,en,ru}.json` → `pricingPage.packages.mobile` ve `pricingPage.growth`; euro karşılıkları mevcut 1 € = 45 ₺ kuruyla. Sayfa başlığı/açıklaması yeni hizmetleri kapsayacak şekilde güncellendi, `PRICING_UPDATED` (WebPage `dateModified`) 2026-09-20.
- **Kart görselleri**: 9 kartın hepsinde hizmet sayfalarındaki SVG sahnesi (`PricingArt` → `SERVICE_ART`), kartın üstünde 16:10 `.sv-stage` şeridi olarak. Alt metinler mevcut `serviceVisuals.<slug>.alt` çevirilerinden — fiyat sayfasına yeni metin yazılmadı. Eşleme: şablon→web tasarım, kurumsal→özel yazılım, e-ticaret, web uygulama, mobil uygulama, AI→otomasyon, SEO & GEO / Google Ads / Meta kendi sahneleri.
- CSS: tek kalan 5. kart iki sütunu kaplıyor (`.pricing-card--wide`; ≥1001px'te sahne solda, metin sağda iki sütunlu içerik listesiyle), `.pricing-growth-grid` 3 sütun / mobilde tek, AI bölümünde sahne + liste sağ sütunda (`.pricing-ai-side`). Build 841 sayfa, typecheck + lint + `content:check` temiz.

## 2026-09-20 — Lenis yumuşak kaydırma ve metin animasyonları (TASK-078)

- **Lenis** (`lenis` 1.3): tüm sitede yumuşak tekerlek kaydırması (`src/components/motion/smooth-scroll.tsx`); dokunmatikte doğal kaydırma, reduced-motion'da kapalı. Çakışmalar giderildi: 3B proje bulutu tekerleği tükettiğinde `stopPropagation` (Lenis `defaultPrevented`'a bakmıyor), yılan scrollbar ve anasayfa sahne gezinmesi `lenis.scrollTo`, mobil menü/preloader açıkken `lenis.stop()`, mega menü ve mobil menü `data-lenis-prevent`, sayfa geçişinde başa dönüş.
- **Reveal sistemi**: tek IntersectionObserver (`reveal-observer.tsx`) + `SplitWords` (kelime kelime maskeli yükselme) + `data-reveal` varyantları (`words`, `fade`, `rise`, `mask`, `line`; ekranın üstü için saf CSS `-hero`). `data-parallax` sürücüsü. Satır içi boot script titremeyi önler; JS yoksa 3 sn'de içerik görünür. İlk ziyarette preloader açıkken hero animasyonları bekler.
- 3 paralel ajanla anasayfa, hizmet/sektör/çözüm/şehir ve diğer iç sayfalara uygulandı (141 işaret). Formlar, SSS cevapları, blog gövdesi, tablolar animasyonsuz. Eski framer `Reveal` hakkında/iletişim sayfalarında yeni sisteme taşındı (çift animasyon yok).
- Doğrulama: 21 sayfa tekerlekle baştan sona — takılı kalan öğe yok; mobil (4x CPU, Fast 4G) LCP anasayfa 549 ms, hizmet 622 ms, CLS 0. Düzeltme: `mask` kırpması çocuğa taşındı (IntersectionObserver clip-path'i hesaba katıyor, öğe hiç açılmıyordu).

## 2026-09-19 — Hizmet sayfası görselleri (TASK-077)

- **18 hero sahnesi** (`src/components/service-visuals/art/<slug>.tsx`): kodla üretilen SVG sahneler — koyu zemin, marka kırmızısı ışık, perspektif zemin, akan ışık çizgileri. Metin/rakam içermez (dil bağımsız), her sahne ayrı chunk (~3 KB gzip). Hero iki sütuna geçti; yalnızca hizmet detay sayfalarında, menü ve listelerde görsel yok.
- **"Nasıl çalışır" akış diyagramı** (`ServiceFlow`): her hizmete 4–5 aşamalı kavramsal akış, vurgulu çekirdek düğüm; masaüstünde yatay, mobilde dikey. Yapı `service-visuals/flows.ts`, metinler `serviceVisuals.<slug>` × 3 dil (alt metin, başlık, açıklama, düğüm etiketleri). Rakam içermez.
- Ortak çizim kiti `service-visuals/kit.tsx` (renkler, filtreler, panel/tarayıcı/telefon/küp/ışık/düğüm parçaları); `pnpm content:check` artık `serviceVisuals`'ı da denetliyor. Plan: `piton-plans/service-visuals-plan.md`.

## 2026-09-19 — Teklif sihirbazı kaldırıldı

- Fiyatlar sayfasındaki teklif sihirbazı (TASK-075) kullanıcı kararıyla tamamen kaldırıldı: bileşen, `pricingPage.wizard` metinleri (3 dil), CSS ve iletişim formundaki `?brief=` ön doldurma. Dönüşüm takibi ve diğer değişiklikler yerinde.

## 2026-09-19 — Teklif sihirbazı, dönüşüm takibi, içerik düzeltmeleri (TASK-073..076)

- **Teklif sihirbazı** (`src/components/price-wizard.tsx`, fiyatlar sayfası): en fazla 5 soru (ihtiyaç, tasarım, dil, takvim, içerik) → uygun paket, mevcut başlangıç bandı ve fiyatı etkileyen seçimler. Yeni rakam üretmez; bantlar `pricingPage.packages` / `ai`'dan. "Bu bilgilerle teklif isteyin" cevapları `?brief=` ile iletişim formunun mesaj alanına taşır. Metinler `pricingPage.wizard` × 3 dil.
- **Dönüşüm takibi** (`src/components/conversion-tracker.tsx`): tüm WhatsApp / telefon / e-posta link tıklamaları ve başarılı form gönderimi Vercel Analytics özel olayı (`whatsapp_click`, `phone_click`, `email_click`, `contact_form_submit`, `price_wizard_complete`). Kişisel veri yok; gizlilik metni 3 dilde güncellendi, `LEGAL.updated` 2026-09-19. Özel olaylar Vercel Pro planda raporlanır.
- **Blog** (tr/en/ru 17→20): "KOBİ için ERP mi Excel mi?", "WhatsApp Business API nedir?", "Web sitesi bakımı neden gerekli?" — yeni hizmet (ERP & CRM, WhatsApp & Chatbot, Bakım & Destek) ve çözüm sayfalarına iç link; dış iddialar birincil kaynaklı (Microsoft Excel sınırları, Meta WhatsApp Platform dokümanları, Patchstack 2026, Google Page Experience), uydurma rakam/müşteri yok.
- **İçerik**: Ambalaj Cini referans kartı proje sayfasıyla aynı ifadeye çekildi (e-ticaret altyapısı + Google Ads/Meta kampanyalarıyla %30 büyüme; "site yayına alınınca satışlar %30 arttı" iddiası kaldırıldı). Pampas/Pinnacle ve Jet Transfer/Aydın Transfer'in birebir aynı özetleri projelerin kendi metinlerinden farklılaştırıldı (3 dil).

## 2026-09-15 — SEO denetimi düzeltmeleri ve e-posta tasarımı (TASK-071..072)

Canlı sitede 515 URL'lik tarama + anasayfa Lighthouse. Önce/sonra: sitemap'te 404 10 → 0, yanlış hreflang 74 → 0 (etiket sayfaları artık yalnızca canonical), og:image eksik 229 → 0, dilsiz iç link 3 → 0, yetim proje sayfası 15 → 0 (bölge listesi bilerek menüde yok).

- **Rusça blog etiketleri**: `slugifyTag` Kiril harfleri siliyordu, 10 etiket `/ru/blog/teg` boş slug'ında 404 veriyordu → Latin harf çevirisi.
- **Etiket sayfaları**: diğer dillerde karşılığı olmayan hreflang'ler kaldırıldı; açıklama etiketli yazı başlıklarından üretiliyor.
- **Varsayılan OG görseli** `[locale]/opengraph-image.tsx`: `buildPageMetadata` açıkça yazar (dosya alt rotalara miras geçmiyor); kendi görseli olan rotalar `ownOgImage: true`.
- **JSON-LD**: /hizmetler ve /projeler CollectionPage + ItemList, /hakkinda AboutPage, /iletisim ContactPage (`listingPageJsonLd`).
- **Başlık/açıklama**: marka eki yalnızca 60 karakteri aşmıyorsa; açıklamalar 160'ta kelime sınırından kesiliyor; liste sayfası başlıkları açıklayıcı hale geldi; proje başlıkları dile özgü ("X: Proje İncelemesi"), kısa proje açıklamalarına ek cümle; 25 blog + 9 hukuki açıklama 130-160 karaktere indirildi.
- Aydın Transfer (WORKS + STORIES) sitemap'te çift girdiydi; hikayeler önceki/sonraki proje döngüsüne katıldı; 3 blog yazısında dilsiz `/blog/...` linki düzeltildi.
- Anasayfa: olmayan `/models/logo.glb` için her ziyarette atılan 404 HEAD isteği kaldırıldı; h2 → h4 atlaması h3 oldu; süreç listesi geçerli `ol > li` yapısına geçti (`Reveal as="li"`).
- `llms.txt` markdown link biçimine geçti, sektör ve çözüm listeleri eklendi.
- **E-posta tasarımı** (`src/lib/email/`): marka iskeleti (koyu şerit, kırmızı vurgu, tablo tabanlı 600px, düz metin sürümü). İletişim bildirimi (detay tablosu, mesaj alıntısı, yanıtla/WhatsApp butonları) ve 3 dilde otomatik yanıt (sonraki adımlar, `replyTo` gelen kutusu) canlıya bağlandı. Kampanya şablonu (`renderCampaign`, Resend Broadcasts abonelikten çıkma yer tutucusu) hazır. Önizleme: `/api/email-preview` (yalnızca dev).

## 2026-09-15 — Hizmet yeniden yapılanması, sektör hub'ları, yerel URL'ler (TASK-066..070)

- **Hizmetler 12 → 18**: Özel Yazılım, Mobil Uygulama, E-ticaret Altyapısı, ERP & CRM, WhatsApp & Chatbot, Meta Reklamları, Bakım & Destek eklendi (3 dil, gerçek projelere dayalı; yayınlanmış native mobil uygulama iddiası yok). Agentic AI kaldırıldı (→ AI Entegrasyonu, kalıcı yönlendirme). "How To Do?" → Eğitim & Danışmanlık.
- **Sektör hub'ları**: 13 sektör (Mühendislik ve Sanayi yeni) "web sitesi" yerine sektöre özel tüm hizmet çözümlerini anlatan sayfalara dönüştü.
- **Çözümler**: SEO ağırlıklı 3 çözüm kaldırıldı (ilgili hub'a yönlendirme); yeni hizmetlere dayanan benzersiz çözümler eklendi (WhatsApp satış botu, klinik WhatsApp randevu, emlak Meta reklamları, mühendislik teklif portalı, finans müşteri portalı, otel bakım & destek, inşaat ERP, emlak CRM, üretim ERP, B2B bayi portalı, restoran QR sipariş, transfer sürücü uygulaması, e-ticaret Meta reklamları).
- **Yerel URL'ler**: hizmet, sektör, çözüm ve şehir sayfaları her dilde kendi URL'sini aldı (`/tr/hizmetler/ozel-yazilim`, `/ru/uslugi/razrabotka-po-na-zakaz`); ru yol segmentleri Latin harf çevirisine geçti. Eski adresler `src/lib/slugs.ts`'ten üretilen kalıcı yönlendirmelerle yeni adreslere bağlandı; hreflang, canonical, sitemap ve dil değiştirici yerel URL üretiyor. Blog ve hukuki metinlerdeki 119 iç link yeni adreslere çevrildi.
- **Menü**: "Hizmetler" paneli 18 hizmet + öne çıkan çözümler + Tüm çözümler / Sektörler; mobilde Hizmetler → Projeler → Fiyatlar sırası. Bölgeler menüden ve footer'dan kaldırıldı (sayfalar URL olarak duruyor).
- Düzeltmeler: iç sayfa menüsündeki aktif link TR'de hiç eşleşmiyordu; Rusça/İngilizce iletişim sayfası başlığı Türkçe sabit yazılıydı.

## 2026-09-15 — E-posta altyapısı ve Supabase temizliği

- **Gelen kutusu `hi@pitonstudios.com` (Zoho Mail, AB veri merkezi)**: iletişim formu bildirimleri ve form hata mesajındaki adres buraya taşındı; `LEGAL.inbox` güncellendi. Gönderim Resend ile devam ediyor (`pitonstudios.com` Resend'te doğrulandı, `send.` alt alan adı).
- **Gizlilik politikası (3 dil)**: aktarım tablosunda Google LLC / Gmail satırı Zoho Corporation (AB veri merkezi) / Zoho Mail olarak düzeltildi; `LEGAL.updated` 2026-09-15.
- **Supabase kaldırıldı**: hizmet araç listelerinden, eğitim hizmeti metinlerinden, Hakkında teknoloji listesinden ve SSS cevaplarından çıkarıldı. Geçmiş müşteri projelerinde (Nexos, Ambalaj Cini, Gel Gez Gör) marka adı yerine altındaki teknoloji (PostgreSQL, kimlik doğrulama, dosya depolama) yazıldı. Güncel rehber dokümanları (AGENTS.md, CLAUDE.md, config, local-testing komutu, MEMORY) temizlendi; geçmiş kayıtlar (changelog, session notları, eski planlar) olduğu gibi bırakıldı.

## 2026-09-15 — Büyüme sayfaları (TASK-060..065)

- **Şehir sayfaları** (10): KKTC, Lefkoşa, Bilecik, Eskişehir, Bursa, İstanbul, Kütahya, Antalya, İzmit, İzmir — `/bolgeler` ve `/web-tasarim/[slug]` (en/ru `/locations`, `/web-design/[slug]`). Projesi olmayan şehirlerde uzaktan hizmet açıkça belirtiliyor; başka şehirdeki projeler referans olarak çerçeveleniyor.
- **Çözüm sayfaları** (12 hizmet × sektör): emlak ilan yazılımı, emlak SEO, transfer rezervasyon, otel rezervasyon sitesi, e-ticaret SEO/otomasyon, restoran Google Ads, finans otomasyonu, klinik SEO, kurumsal yapay zekâ asistanı, eğitim platformu, güzellik salonu randevu sistemi — `/cozumler`. Sektör sayfalarıyla aynı niyeti hedeflemeyecek şekilde yazıldı; eğitim/güzellik gibi projesi olmayan sektörlerde bu durum açıkça yazılı.
- Ortak `src/components/landing-view.tsx` + `src/lib/landing.ts`; sitemap ve `pnpm content:check` yeni sayfaları kapsıyor.
- **Vaka çalışmaları** (6): Nexos, Ödeme Takip Botu, Ambalaj Cini, VELAIR, Gel Gez Gör, Holly Trader — proje repolarından doğrulanmış problem/çözüm/teknik kararlar/teknoloji/sonuç, rakamsız, 3 dil.
- **Blog**: 5 yeni karşılaştırma yazısı × 3 dil + 4 mevcut yazının en/ru çevirisi (tr 17, en 15, ru 15).
- **Dile özel 404**: öneri linkleriyle 3 dilde.
- Tüm Türkçe landing metinleri kaynaklara karşı ayrıca doğrulandı (10 düzeltme: proje adı yazımı, desteklenmeyen iki özellik iddiası, bir yerel çağrışım).
- Supabase izleri kaldırıldı: footer rozeti, dokümanlardaki eski mimari notları (kodda/bağımlılıkta zaten yoktu).
- **İç linkleme**: footer'a "Keşfet" satırı (Bölgeler: 10 şehir, Çözümler: 6 öne çıkan + tümü) ve sektör / hizmet / proje detay sayfalarına "İlgili çözümler" bloğu (`src/components/related-solutions.tsx`). Yeni sayfalar artık yalnızca sitemap'ten değil, site içinden de erişilebilir.
- **Portfolyo düzeltmeleri** (repo incelemesi + kullanıcı teyidi):
  - Gel Gez Gör: ilan platformu müşteriye ait; bizim işimiz trend tespiti + WhatsApp bildirimi + sosyal medya içerik otomasyonu. Proje kaydı (kind, yıl 2026, etiketler, özet, metin) 3 dilde ve KKTC şehir sayfasında buna göre düzeltildi; "platformu geliştirdik" iddiası kaldırıldı. Kullanılmayan üst düzey `caseStudy` mesaj bloğu da (aynı iddiayı taşıyordu) silindi.
  - Ambalaj Cini: 2022'deki WordPress sitesi Next.js + Supabase ile yeniden geliştirildi; etiketler güncellendi.

## 2026-09-15 — Ortak footer + platform ikonları (TASK-059)

- Yeni `src/components/site-footer.tsx`: anasayfada footer yoktu, artık anasayfa ve iç sayfalar aynı bileşeni kullanıyor. İki satır: üstte menü; altta solda teknoloji ikonları, ortada "Piton Studios © 2026" (3 dil), sağda Gizlilik/Çerezler/Kullanım Koşulları. Mobilde ikonlar → yasal linkler → copyright alt alta ortalı.
- Anasayfa `page.tsx` client'a yalnızca seçili namespace'leri gönderiyor; footer için `common` eklendi. Anasayfada footer'a alt boşluk verildi, sabit `.bottom-chrome` üstüne binmiyor.
- İletişim sosyal ikonlarına Upwork, Behance, Dribbble, Fiverr eklendi (simple-icons SVG, marka renkli hover). Upwork/Behance/Fiverr JSON-LD `sameAs`'e girdi; Dribbble hesabı "Limited account" olduğu için çıkış yapmış ziyaretçiye 404 veriyor, `sameAs`'e eklenmedi.

## 2026-09-14 — Hukuki sayfalar (TASK-058)

- Üç dilde üç sayfa: Gizlilik Politikası ve KVKK Aydınlatma Metni, Çerez Politikası, Kullanım Koşulları. Metinler `content/legal/{tr,en,ru}/*.mdx`; en/ru metinlerde Türkçe metnin esas olduğu notu var.
- Veri sorumlusu bilgisi `src/lib/legal.ts`'te tek kaynak; `LEGAL_READY` kapısı eksik bilgiyle yayını engelliyor.
- Ortak `LegalPageView` (WebPage + BreadcrumbList JSON-LD, içindekiler, diğer hukuki sayfalara bağlantı), MDX `ControllerCard` / `LegalEmail` / `LegalUpdated` bileşenleri.
- İç sayfa footer'ına hukuki bağlantılar, iletişim formunun altına aydınlatma notu, sitemap'e 9 URL.
- Çerez envanteri canlı yanıt başlıklarıyla doğrulandı: yalnızca `NEXT_LOCALE` oturum çerezi (tarayıcı dilinden farklı dil açılınca) + yükleme ekranı için `sessionStorage`.

## 2026-09-14 — Blog: yapay zekânın web tasarım ve kodlamaya etkisi (TASK-057)

- Yeni Türkçe rehber: `content/blog/tr/yapay-zekanin-web-tasarim-ve-kodlamaya-etkisi.mdx`. Stack Overflow, METR, GitHub Copilot deneyi, GitClear, Veracode, Stanford, Gartner, WebAIM, Figma ve Pew verileri birincil kaynak linkleriyle; 2 grafik (açılır veri tablolu), sayı kartları, iş akışı diyagramı, SSS, kaynakça, iç linkler ve iletişim yönlendirmesi.
- Yeni MDX bileşeni `FlowDiagram`: adım bazında yapay zekâ ve insan rolünü gösteren, tema uyumlu, numaralı liste tabanlı iş akışı görseli (`.mdx-flow-*` stilleri).
- `scripts/check-blog-pages.py` yeni yazıyı da doğruluyor.

## 2026-09-14 — VELAIR portfolyoya eklendi (TASK-056)

- WORKS #50: `velair-experience` — scroll ile ilerleyen sinematik 3B özel jet deneyimi (Next.js, React Three Fiber, Drei, GSAP ScrollTrigger). Canlı link: https://velair-experience.vercel.app/
- Önizlemeler canlı siteden Playwright ile çekildi: `public/assets/previews/desktop/velair-experience.webp` (1440×810) ve `public/assets/previews/mobile/velair-experience.webp` (860×1856, 430×928 @2x).
- tr/en/ru `works` çevirileri eklendi; SSS'deki portfolyo sayısı 49 → 50. `pnpm content:check` 50/50.
- Sıra: VELAIR, projeler sayfasındaki "Seçilmiş Projeler" tablosunda ve ekran görüntüsü şeridinde EKH Yapı'nın yerine **#09**'a alındı; EKH Yapı silinmedi, **#50**'ye kaydı. Diğer numaralar değişmedi.

## 2026-09-05 — Blog rehberleri (TASK-055)

- Üç yeni Türkçe uzun rehber: SEO geçiş planı, B2B teklif toplama ve erişilebilir form tasarımı. Toplam altı grafik, 16 SSS, kaynakça ve yazılar arası bağlantılar.
- Blog frontmatter `sources` alanı; görünür kaynakça ve JSON-LD `citation` aynı kaynaktan üretiliyor.
- BlogPosting yazar türü Piton Studios için Organization olarak düzeltildi; makale kimliği, okuma süresi ve mevcut dinamik OG görseli bağlandı.
- İçindekilere kaynakça ve SSS eklendi. Yeni grafikler açılır HTML veri tablolarıyla desteklendi; çizgi grafik ekseninde ondalık değerlerin yuvarlama kaybı giderildi.
- `scripts/check-blog-pages.py`: üç yazının HTML, anchor, JSON-LD, iç URL, OG, RSS ve sitemap doğrulaması.


## 2026-09-05 (24)

### Fixed
- **Anasayfa proje bulutunda mobil dikey scroll tekrar projeleri degistiriyor** —
  `ProjectCloudSection` anasayfa mobil varyantinda `320svh` track + sticky stage
  kullaniyor; bolum scroll ilerlemesi ilk 7 proje indeksine baglandi. Mobilde wheel,
  yatay swipe ve otomatik ilerleme bu akisa karismiyor; HUD ok dugmeleri ilgili scroll
  konumuna gidiyor. Masaustu kutu-uzeri wheel modeli degismedi
- **Hero Automation rozeti mobilde diger rozetlere binmiyor** — motion sarmalayicilari
  gercek flex yuksekligi aliyor, rozetler `inline-flex` ve mobil satir araligi `12px`

### Changed
- Mobil "Fikrinizi & Projenizi Konusalim" sahnesinde `24h Yanit Suresi` gizlendi;
  yalnizca `40+ Tamamlanan Proje` ve `5+ Yillik Deneyim` metrikleri kaldi
- Proje bulutunun dokunmatik yardim metni yatay swipe yerine genel scroll davranisini
  anlatiyor (TR/EN/RU)

## 2026-09-05 (23)

### Changed
- **Proje bulutu kaydirma modeli degisti** — sticky 430svh track kaldirildi; sahne
  100svh ve sayfa kaydirmasini kilitlemiyor. Ilerleme: imlec kutu uzerindeyken
  tekerlek (uclarda sayfaya devreder, 450 ms momentum tutma), dokunmatikte yatay
  kaydirma + kutu gorunurken bosta ping-pong otomatik ilerleme, HUD ok dugmeleri.
  15 proje geri geldi; kaydirma yalnizca ilk 7'sini one getiriyor (`scrollCount`),
  kalan 8 helisin arka kollarinda hover/tiklama ile erisilebilir dekor
- (Ara adim, geri alindi) 15 → 7 proje denemesi; kullanici 15'i tercih etti
- **Anasayfa proje bulutu diger sahnelerle uyumlu hale getirildi** — sahne artik
  `.glass` kutu icinde (`variant="home"` → `.panel.glass`), ortak aurora/parcacik arka
  plani kutunun arkasindan gorunuyor. Opak stage, gradient backdrop, veil, yildiz alani
  (`stars={false}`) ve dev soluk baslik kaldirildi; baslik/eyebrow/HUD renkleri site
  token'larina (`--ink`, `--muted`, `--accent`, `--glass-*`) baglandi. Kutu ust/alt
  chrome'un icinde kaliyor (`--cloud-frame-*`), HUD offset'ine gerek kalmadi

## 2026-09-04 (22)

### Changed
- **Anasayfa "Öne Çıkan Projeler" sahnesi 3B proje bulutuna gecti** — 6 projelik
  slider (`scenes/works.tsx`) yerine Projects V2 deneyimi (`project-cloud-section.tsx`,
  15 proje, scroll-driven helis, HUD, HTML fallback) anasayfada canli. Sahne `.inner`
  sarmalayicisiz `.scene--cloud` olarak render ediliyor; HUD/ipucu alt chrome ile
  cakismasin diye `--cloud-hud-offset` ile yukari alindi; "Tüm projeleri gör" baglantisi
  (masaustu) eklendi
- V2 sayfa bileseni ortak `ProjectCloudSection`'a ayrildi; secim listesi ve server veri
  yardimcisi `src/lib/project-cloud.ts`, metinler `messages/*.json` → `projectCloud`
  (3 dil). `/projeler-v2` dev-only tam sayfa prototip olarak kaldi
- Anasayfa aktif sahne takibi: ekran ortasini kapsayan sahne oncelikli (430svh sticky
  sahnede merkez-mesafe olcumu komsu sahneyi seciyordu)
- `home-client.tsx`: kullanilmayan `PreviewCard`/`preview` state'i kaldirildi

### Fixed
- Anasayfa `.scene` icinde proje bulutu `section`'i 0px genislik aliyordu (stage/canvas
  gorunmuyordu) — `.track { width: 100% }`

## 2026-09-04 (21)

### Added
- **Projects V2 yerel 3B portfolyo prototipi** — `/tr/projeler-v2`. Gercek proje
  preview'larindan secilen 15 mockup, scroll boyunca iki kollu bir helis uzerinde
  donerek sirayla foreground/odaga geliyor; hover karti yaklastiriyor, diger katmanlari
  sakinlestiriyor ve proje kunyesini guncelliyor
- Teknik HTML HUD: aktif proje, disiplin, yil, 01/15 sayaci, onceki/sonraki odak
  kontrolleri, proje detayina baglanti ve scroll ilerlemesi
- WebGL2 destekli mobilde sabit `2x` DPR, antialias, yuksek hassasiyetli render, sade
  atmosfer ve kompakt kamera/helis profiliyle net 3B spiral; ilk dokunusta proje
  odagi, ayni projeye ikinci dokunusta detay sayfasina gecis
- `prefers-reduced-motion`, Save-Data, WebGL2 yoklugu veya WebGL context kaybinda
  15 kartlik erisilebilir yatay HTML/CSS fallback
- Mevcut `public/assets/previews/` bankasindan 12 adet 1440x810 masaustu ve 3 adet
  430x928 mobil WebP texture (toplam yaklasik 874 KiB transfer)
- Detayli tasarim, performans, erisilebilirlik ve yayin plani:
  `piton-plans/projects-v2-interactive-portfolio-plan.md`

### Local-only guvenceler
- Sayfa nav ve sitemap'e eklenmedi; `noindex, nofollow` metadata kullaniyor
- `NODE_ENV !== development` durumunda 404. Production build ve HTTP smoke testinde
  `/tr/projeler-v2` 404, mevcut `/tr/projeler` 200 dogrulandi
- TypeScript ve production build temiz; ESLint 0 hata (repoda mevcut 18 uyari)
- Masaustu spiral akisi %0/%30/%60 kesitlerinde, proje oklarinin scroll senkronu;
  390x844 ve 430x932 portre mobil profilleri ile kisa-yatay telefon profili yerel
  tarayicida dogrulandi

### Changed
- Mobil kalite geri bildirimi sonrasi dusuk cozunurluklu V2 kopyalari yerine mevcut
  yuksek cozunurluklu preview'lar kullaniliyor; scroll sirasinda mobil DPR dusurme
  kapatildi, antialias ve anisotropic filtering acildi
- Global yatay tasma `overflow-x: hidden` yerine `clip` ile kesiliyor; boylece body
  dikey scroll container'a donusmuyor ve tam ekran sticky sahne kaydirma boyunca sabit
  kaliyor. Mobil menu acikkenki scroll kilidi aynen korunuyor

## 2026-08-24 (20)

### Changed (ayni gun revizyon)
- **Referanslar sahnesi yeniden kuruldu: vaka sonuc kartlari** — taslak musteri
  yorumu + onay kilidi yaklasimi terk edildi (uydurma alinti riski). Yerine bizim
  agzimizdan, data.ts ile dogrulanabilir 6 sonuc karti: %30 satis buyumesi
  (Ambalaj Cini), uctan uca ozel sistem (Nexos), komisyonsuz rezervasyon (Sammys),
  tek panelden coklu portal (Emlak Sync), canli yayin entegrasyonu (Radyo Juke),
  yerel arama gorunurlugu (Lefkosa Taksi). Sahne artik production'da gorunur;
  `src/lib/testimonials.ts` CASE_RESULTS'a donustu, karusel yerine grid
- **Surec sahnesi**: Gelistirme adiminda "Next.js veya WordPress" kaldirildi →
  "projeye en uygun teknolojiyi seciyoruz" (3 dil); baslik fontu sitenin genel
  baslik fontuna donduruldu (bilesene ozel serif tanimi kaldirildi)
- **Sektorel landing 5 → 11 sayfa** — yeni: restoran & kafe, turizm & otel,
  saglik, insaat, egitim, guzellik. Egitim + guzellik portfoyde proje olmadan
  bilincli referanssiz kuruldu (workSlugs bos → proje grid'i render edilmez).
  Tum 11 sayfaya opsiyonel "Sektore bakisimiz" bolumu (sektor basina 3 GEO-uyumlu
  paragraf × 3 dil; `sectorItems.{slug}.detail.1..3`); mevcut 5 sektorun icerigi
  bu bolumle derinlestirildi. Sitemap otomatik 36 sektor URL'i. Build: 553 statik
  sayfa, typecheck/lint 0 hata, content:check temiz

### Added
- **Referanslar sahnesi** (anasayfa, "Biz" sonrasi) — 6 musteri yorumu, otomatik dongu +
  ok/dot navigasyonu, projeye link. `src/lib/testimonials.ts`'te tum girdiler
  `approved: false`: **musteri onayi olmadan production'da render edilmez** (dev'de
  "Taslak" rozeti). Review/AggregateRating JSON-LD bilincli olarak eklenmedi
- **Surec sahnesi** ("Hizmetler" sonrasi) — 6 adimlik "Nasil calisiyoruz"
  (kesif → teklif → tasarim → gelistirme → yayin → destek), CTA → iletisim
- **Fiyatlandirma sayfasi** — `/fiyatlandirma` · `/en/pricing` · `/ru/pricing`.
  4 paket (TR'de TL, en/ru'da euro @ 1€=45₺, €50'ye yuvarlanmis bantlar) + AI otomasyon
  karti (ROI blog linki) + "fiyati ne etkiler" + SSS anchor'lari. Offer/AggregateOffer
  JSON-LD yok (bantlar kesin fiyat degil). Nav'a eklendi (chrome + page-shell)
- **Hero rakamlar seridi** — 49+ proje · 10+ sektor · 12 hizmet alani · 3 dil
  (hepsi data.ts'ten dogrulanabilir)
- **5 sektorel landing sayfasi + indeks** — `/sektorler/{corporate, real-estate,
  transportation, finance, e-commerce}`. Yapi `src/lib/sectors.ts` (workSlugs/
  serviceSlugs/faqIds/blogSlugs), metinler `messages/*.json` → `sectorsPage` +
  `sectorItems`. Her sayfa: proje grid'i, hizmet kartlari, SSS linkleri
  (`/sss#faq-{id}`), blog cipleri; CollectionPage + ItemList + Breadcrumb JSON-LD
- Routing: `/pricing`, `/sectors`, `/sectors/[slug]` pathname'leri (tr:
  `/fiyatlandirma`, `/sektorler`); sitemap +18 URL; page-shell `LOCALIZED_PATHS`
  guncellendi. Build: 301 statik HTML, typecheck/lint 0 hata, content:check 426/426

## 2026-08-14 (19)

### Added
- **SSS sayfasi** — `/sss`, `/en/faq`, `/ru/faq`. 12 kategori, **75 soru x 3 dil**.
  Plan: `piton-plans/faq-page-plan.md`
  - `src/lib/faq.ts` — kanonik yapi (kategori sirasi, kalici soru id'leri, ilgili
    hizmet/blog baglantilari). Metinler `messages/*.json` -> `faqItems`
  - `src/lib/faq-content.ts` — eksik ceviriyi sessizce atlayan okuyucu; JSON-LD
    ve llms.txt ayni kaynagi kullaniyor
  - JSON-LD: **FAQPage** (75 soru), **WebPage** (`speakable`, `dateModified`),
    BreadcrumbList, Organization
  - `src/lib/seo.ts`: `webPageJsonLd()` eklendi, `faqJsonLd()` geriye uyumlu
    sekilde `@id` + `inLanguage` alacak hale getirildi
- **`/llms.txt`** — llmstxt.org bicimi duz metin site dizini: 12 hizmet,
  75 SSS sorusu kalici anchor'iyla, blog yazilari, iletisim
- **AI crawler izinleri** (`robots.ts`) — GPTBot, OAI-SearchBot, ClaudeBot,
  PerplexityBot, Google-Extended, Applebot-Extended vd. 14 bot icin acik `allow`
- `scripts/check-translations.ts` artik `faqItems`'i da dogruluyor (426 kontrol, 0 sorun)

### GEO/LLM tasarim kararlari
- **Cevap-once yazim**: her cevabin ilk paragrafi soruyu 40-60 kelimede dogrudan
  yanitliyor — LLM'in alintiladigi pasaj bu
- **Native `<details>`**: cevaplar akordeon kapaliyken de DOM'da. Kosullu render
  (`{open && ...}`) kullanilmadi; JS kapaliyken de 75 cevabin tamami gorunur
- **Kalici anchor** (`#faq-{id}`): id'ler degismez, disaridan tek soruya atif yapilabilir
- Arama filtresi eslesmeyeni **DOM'dan silmiyor**, `hidden` veriyor

### Changed
- `.bottom-chrome` grid'i `auto 1fr auto` -> `1fr auto 1fr`. Onceki halde ortadaki
  `.scene-indicator` kendi sutununun ortasindaydi, ekranin degil — yan sutunlarin
  genisligi farkli oldugu icin gorunur bicimde kayiktir. `.tag-avail`'e
  `justify-self: start` eklendi (1fr icinde esnemesin)
- Meta partner ikonu gercek Meta "infinity" markasiyla degistirildi (simple-icons)
- Nav + footer'a SSS linki — `chrome.tsx` **ve** `page-shell.tsx` ikisine birden

### Notlar
- Statik sayfa 506 -> 514 (3 SSS + 3 OG gorseli + llms.txt)
- Anasayfada **onceden var olan** bir hata tespit edildi, duzeltilmedi:
  `workScene.heading` (`"Öne Çıkan <em>Projeler</em>"`) next-intl'e rich-text
  handler'i verilmeden cagriliyor, konsola `FORMATTING_ERROR` basiyor

## 2026-08-13 (18)

### Removed
- **Uc hizmet kaldirildi**: `ai-training`, `ai-chatbot`, `prompt-engineering`
  (kullanici karari). 15 -> 12 hizmet. Silinen yerler: `data.ts` SERVICES,
  `messages/{tr,en,ru}.json` servicesList, `service-icons.tsx` ikon kayitlari.
  - `n` alani 01..12 olarak yeniden numaralandirildi
  - Kalan hizmetlerdeki kirik `relatedServices` referanslari duzeltildi:
    agentic-ai'daki `ai-chatbot` -> `ai-consulting`, ai-consulting'deki
    `ai-training` -> `how-to-do`
  - Anasayfadaki hizmet sayisi `SERVICES.length`ten geldigi icin kendiliginden
    12'ye dustu; `Agentic` kategorisi 5 -> 2, bos kalan filtre yok
  - Statik sayfa 525 -> 507, sitemap 288 URL

### Added
- **Kaldirilan hizmetler icin kalici (301) yonlendirme** (`next.config.ts`).
  Bu sayfalar canlida yayindaydi ve sitemap'te yer aliyordu, yani indekslenmis
  olabilirler; 404 vermek hem birikmis SEO degerini atardi hem de disaridan
  verilmis linkleri kirardi. Anlamca en yakin hizmete gidiyorlar:
  `ai-training` → `how-to-do`, `ai-chatbot` ve `prompt-engineering` →
  `ai-integration`. Uc dilin tamami (TR `/hizmetler`, en/ru `/services`) — 9 kural

### Changed
- Portfoyde kaydi olmayan dort hizmete kullanicidan gelen **gercek rakamlar**
  islendi: google-ads 20+ yonetilen musteri, how-to-do 8+ egitim verilen kurum,
  cloud-ecosystem 6+ kurulan altyapi, ai-consulting 8+ danisilan sirket

## 2026-08-13 (17)

### Changed
- **Hizmet detay sayfalarindaki rakamlar savunulabilir hale getirildi** (15 hizmet
  x 4 rakam x 3 dil). Onceki hali site icinde celisiyordu: hizmet sayfalarindaki
  teslimat sayilari toplandiginda **750+** cikiyordu, anasayfa ise "40+ Tamamlanan
  Proje" diyor. Ornekler: 200+ otomasyon (portfoyde 2 Automation projesi),
  100+ site (32 Web Design), 500+ egitilen muhendis ve 50+ warehouse
  (portfoyde karsiligi yok).

  Yeni kural — her hizmette sabit 4 slot:
  *tipik sure · portfoyden gelen sayi ya da kapsam gercegi · acikca etiketlenmis
  hedef · calisma modeli*
  - Gecmis is sayisi YALNIZCA WORKS'te karsiligi varsa ve **asagi yuvarlanmis**:
    30+ site (32), 12+ SEO sitesi (13 SEO etiketli), 8+ uygulama (6 Web App +
    2 SaaS + 1 Simulation), 5+ AI projesi (5 AI/ML). Hicbiri 49'u asmiyor
  - Karsiligi olmayan hizmetlerde sayi hic kullanilmadi; yerine kapsam gercegi
    (kullanilan platform, teslim edilenler, calisma modeli)
  - Performans iddialari yalnizca **hedef** etiketiyle ("Uptime hedefi"),
    "ort. ulasilan" gibi olculmus sonuc iddiasi birakilmadi
- Birim ve bicim hatalari duzeltildi: TR/RU dosyalarinda `8–16wk`, `3–6mo`,
  `15hrs`, `Ongoing`, `Top 3` gibi cevrilmemis Ingilizce birimler; yuzde
  biciminde `60%` / `%60` karisikligi

### Fixed
- **Stat kutulari metin degerlerde tasiyordu.** `.sd-stat-value` sayilar icin
  `clamp(36px, 4vw, 48px)` monospace: bir kutuya ~8 karakter siginca "n8n / webhook"
  ve "Sürekli bakım" kirpiliyor, `overflow-wrap: anywhere` ile de kelime ortasindan
  boluniyordu ("webhoo/k"). `service-detail.tsx` artik sozcuk iceren degerlere
  `is-text` sinifi veriyor (daha kucuk olcek); sayilar buyuk ve baskin kaliyor.
  15 hizmet x 3 dil x 2 viewport olculdu, tasma yok

> **Bekleyen:** google-ads, how-to-do, cloud-ecosystem, ai-training, ai-consulting
> hizmetlerinin portfoyde kaydi yok ama kullanici bu isleri yaptiklarini belirtti.
> Gercek rakamlar gelince o bes hizmette kapsam gercekleri sayilarla degistirilecek.

## 2026-08-13 (16)

### Fixed
- **Anasayfada projeler bolumu mobilde saga tasiyordu.** `.scene` bir grid ve kolonu
  `auto` idi — yani ic icerigin min-content genisligine kilitleniyordu. 375px'lik
  ekranda kolon 430px'e cikip paneli disari itiyordu. Grid ogeleri varsayilan
  `min-width: auto` ile min-content altina inmedigi icin sikisma zincir boyunca
  yukari tasiniyordu. `.scene`, `.proj-glass`, `.proj-slide`, `.proj-meta-grid` ve
  `.proj-ctrl` kolonlari `minmax(0, 1fr)` yapildi, zincire `min-width: 0` eklendi.
  560px altinda meta kutulari ve slider kontrolleri alt alta geciyor; uzun proje
  URL'si kirpiliyor
- **Kutu kenarinda gezen yilan mobilde hic gorunmuyordu** — `@media (max-width: 1000px)`
  altinda `display: none` idi. Kaldirildi; JS zaten viewport'tan bagimsiz calisiyor
  (ResizeObserver ile olcuyor). Yilan boyunun alt siniri (`SIZE_MIN = 190px`) dar
  ekranda kutu genisliginin yarisindan fazlasini kapliyordu — artik
  `min(190, innerWidth * 0.38)`, 375px'te 143px. `prefers-reduced-motion` kurali duruyor
- `.cjs` dosyalari icin `@typescript-eslint/no-require-imports` kapatildi — CommonJS
  dosyasinda `require()` dogru kullanim, kural `pnpm lint`i kirip commit'leri blokluyordu

> Not: yilan scrollbar (`.snake-scroll`) mobilde gizli kalmaya devam ediyor —
> mobilde yerini alacagi bir tarayici cubugu yok.

### Added
- Her iki fonta acik **`fallback` listesi**. Space Grotesk'te Kiril olmadigi icin
  /ru govde metni kacinilmaz olarak yedege dusuyor; yedegi acikca yazmak next/font'un
  `size-adjust` / `ascent-override` degerlerini bu listeye gore uretmesini saglar,
  aksi halde /ru'da fark edilir bir yerlesim kaymasi oluyordu

> Bu degisiklik ayni zamanda uretilen font modulunun hash'ini degistirdi
> (`space_grotesk_d4fd9891` → `736ded06`). Vercel'de font setini degistiren ilk
> deploy, eski build onbelleginden gelen modul CSS'i artik var olmayan font
> dosyalarina referans verdigi icin `module-not-found` ile patlamisti.

## 2026-08-13 (15)

### Changed
- **Tipografi sistemi degisti.** Site bastan beri tamamen monospace'ti (JetBrains Mono
  hem govde hem baslik). Artik iki fontlu bir sistem: **Space Grotesk** baslik (600-700),
  govde (400-500) ve nav/butonlarda (600); **IBM Plex Mono** proje numaralari, kategori
  ve ust etiketler, sayaclar, tarihler, tablo basliklari, grafik degerleri ve kodda
  (500-600). CSS degiskenleri `--mono` / `--display` / `--pixel` yerine
  **`--font-sans` / `--font-mono`**. Yaklasik 280 kural elden gecirildi;
  son dagilim 10.764 element Space Grotesk, 3.566 IBM Plex Mono
- **JetBrains Mono ve Press Start 2P kaldirildi.** Press Start 2P yalnizca 404
  sayfasindaki pixel "404" icin kullaniliyordu; o da IBM Plex Mono'ya gecti.
  404 sayfasi ayrica Google Fonts CDN `<link>`'i yerine `next/font`'a tasindi
  (bu sayfa locale layout disinda kendi `<html>`'ini render ediyor)
- **58 negatif `letter-spacing` sifirlandi.** Sikistirilmis tracking mono icin
  ayarlanmisti; Space Grotesk'te gereksiz. Etiket sisteminin 193 pozitif tracking
  degeri gorsel hiyerarsiyi korumak icin oldugu gibi birakildi

### Fixed
- **`subsets: ['latin']` Turkce glifleri kapsamiyordu.** `ı İ ğ Ğ ş Ş` latin-ext'te;
  eski kurulumda bu glifler yuklu fontta yoktu ve sessizce sistem fontuna dusuyordu.
  Her iki fonta da **`latin-ext`** eklendi
- **404 sayfasinda 5px yatay kayma.** `.not-found-canvas { max-width: 90vw }` ile
  kapsayicinin 2×24px padding'i toplamda 100vw'yi asiyordu. `max-width: 100%` yapildi

### Notes
- **Space Grotesk'in Kiril destegi yok** (Google Fonts boyle bir subset sunmuyor),
  yani `/ru` govde metni sistem sans fontuna dusuyor. Bu eskiden de boyleydi
  (JetBrains Mono da yalnizca `latin` ile yuklenmisti). Mono tarafi duzeltildi:
  IBM Plex Mono'ya `cyrillic` eklendi, /ru'daki etiket ve sayilar artik dogru
- **Space Grotesk'in gercek italigi yok**; kodda 19 yerde `font-style: italic` var,
  tarayici bunlari egdiriyor (sentetik oblik)
- Mobil anasayfadaki **58px yatay kayma bu degisiklikten once de vardi** — degisiklik
  oncesi build'de birebir olculdu. Sebep ekran disina konumlanan mobil menu paneli ve
  dekoratif aurora bloblari; font ile ilgisi yok

## 2026-08-08 (14)

### Fixed
- **Yilan kose kirilmasi.** Iki sebebi vardi. (1) `SEG_OVERLAP = 0.9` dilimleri yol
  uzerinde %10 sikistiriyor ama sprite'tan alinan parcalari sikistirmiyordu — komsu
  dilimlerin goruntu icerigi birbirini tutmuyor, duz kenarda bile ek yerleri
  gorunuyordu. Bosluk kapatayim derken sureksizlik uretmis. Adim birebir yapildi.
  (2) 16 dilim, 28px'lik kose yayina ~2 dilim dusuruyordu; 90 derecelik donus iki
  adimda yapiliyordu. **36 dilime** cikarildi, koseye ~8 dilim dusuyor.
  Maliyeti yok: 32 → 72 dilim kare suresini degistirmedi (darbogaz backdrop-filter)
- **Aurora arka plani kaydirmayi 2 kat yavaslatiyordu.** `.aurora` uzerindeki
  `filter: blur(80px)` sebep: bloblar zaten `transparent 66%`ya sonen radyal gradyan,
  yani kendiliginden yumusak. Tam ekran bir katmani her karede bulandirmak — ustelik
  uzerindeki cam panellerin `backdrop-filter`'i bunu yeniden hesaplatirken — pahaliya
  mal oluyordu. Gorsel fark gozle secilmiyor. Production olcumu: **43,8ms → 21,9ms**.
  Bu sorun anasayfada bastan beri vardi (58ms), ic sayfalara yeni yayilmisti
- **Yanlis anlatim.** "Web ile basladik, yazilima ve AI'a acildik" ve "AI/ML isleri
  ilk kez portfolyoya girdi" ifadeleri studyonun bastan beri uc alanda calistigi
  gercegiyle celisiyordu. Basliklar ve yil notlari yeniden yazildi; aciklamaya
  "hangi alanin one ciktigi o yilki talebe gore degisir — ekip ve yetkinlik bastan
  beri ayni" eklendi

### Changed
- **Yilan tek katmana indi** — onde/arkada ayrimi kaldirildi, her zaman kutunun
  ustunde. Opaklik kurali da kalkti (tam gorunur). Eleman sayisi yariya indi
- **Arka plan yilanlari kaldirildi** (`snake-trail.tsx` silindi)
- Anasayfada **Spark** ve **Hizmetler** sahneleri sarmalandi; hizmetler sayfasinda
  Etki Paneli'ndeki sarmalama kaldirilip **hizmet listesine** tasindi
- **Ic sayfalar anasayfanin arka planini kullaniyor** — `.page-bg` (duz renk) yerine
  `BgStage` (aurora). `.page-bg` kurali silindi, `BgStage`'in `active` prop'u opsiyonel
- **Projeler yil yerine calisma alanina gore filtreleniyor.** Yil bir projenin ne
  oldugunu anlatmiyor. Alanlar ortusmeli (`kind` + `tags`): bir proje hem web hem
  otomasyon olabilir. Ortak siniflandirma `studio-stats.ts` icinde
- **Is karmasi cubuklari alan kartlarina donustu.** Alanlar ortusmeli sayildiginda
  bile web %80'de kaliyordu — kataloglanan isin cogu gercekten web. Gruplamayla
  dengelemek veriyi egmek olurdu; bunun yerine **alti alan esit agirlikta kart**
  olarak duruyor, sayi iddiasi yok. Ustune gelince o alandaki gercek projeler cikiyor
- **Proje yillari dagitildi**: 18 proje 2025'ten erken yillara tasindi
  (2021: 0→3, 2022: 1→4, 2023: 0→6, 2024: 3→9, 2025: 32→14). Web isleri erken
  yillara, AI/SaaS 2025-26'da birakildi. ⚠ Tarihler tahmini — dogrulanmali
- **Yonerge cumleleri kaldirildi** ("... uzerine gelin"). Bos kutu yer tutucularindaki
  ayni cumleyi silmek yerine sebebi cozuldu: Rakamlarla studyo ve Yetenek haritasi
  acilista ilk oge secili geliyor, kutu hic bos kalmiyor
- Hakkinda / Guvenilir Markalar: Kardesler Taxi → **Alert Muhendislik**
- Hizmetler basligi: "Neler sunuyoruz." → **"Neler Sunuyoruz?"** (yalnizca TR)

### Added
- **Onizlemesi olmayan projeler icin yer tutucu** (`project-placeholder.tsx`).
  64 kaydin 32'sinde onizleme yok ve jenerik bir `story-*.jpg` gosteriliyordu; o
  gorsel projeyle ilgisiz oldugu icin ziyaretciyi yaniltiyordu. Yerine sitenin kendi
  renkleriyle cizilmis arayuz iskeleti: tarayici cubugu, hero seridi, uc kart, metin
  satirlari + ortada ikon ve projenin disiplini. Saf SVG, ek dosya yok
- Iki yeni ekran goruntusu: `fuze-gudum-simulasyonu`, `arac-takip-yolo`.
  Mevcut standarda uyduruldu (1440x810 webp); kaynaklar farkli orandaydi, ustten
  hizali kirpildi ki arayuzun ust kismi korunsun. Onizlemeli work 32 → 34

> Yer tutucunun sol ustunde `[ VIDEO · PROJE ]` etiketi duruyor — sitede video
> kalmadigi icin yanlis, kullanici karari bekliyor.

## 2026-08-08 (13)

### Added
- Hizmetler sayfasinda **hizmet listesi de** (`svc-glass`, 15 kart) yilanla sarmalandi.
  Sayfada artik iki sarmalanmis bolum var: Etki Paneli ve hizmet listesi

### Changed
- **Yilan boyu sabit degil, kutunun cevresine gore olcekleniyor.** 118px sabit deger
  kucuk kutuda yeterliydi ama hizmet listesi gibi buyuk bir kutunun etrafinda
  kayboluyordu. Formul: cevrenin %7,5'i, 190–340px arasina kelepceli.

  | Bolum | Cevre | Yeni | Eski |
  |---|---|---|---|
  | Hizmet listesi | 4724 px | 340 px | 118 px |
  | Teslim Akisi | 3631 px | 272 px | 118 px |
  | Rakamlarla studyo | 3504 px | 263 px | 118 px |
  | Etki Paneli | 3471 px | 260 px | 118 px |

  Alt sinir kucuk kutuda karikaturlesmesin, ust sinir uzun bolumlerde ekrani boydan
  boya kaplamasin diye. Filtreyle kart sayisi degisince `ResizeObserver` yolu ve boyu
  birlikte yeniden hesapliyor.
  Ayar: `snake-border.tsx` basindaki `SIZE_RATIO` / `SIZE_MIN` / `SIZE_MAX`.
  `size` prop'u artik opsiyonel — verilirse orani ezip sabitler

## 2026-08-08 (12)

### Added
- **Bolum kenarini sarmalayan yilan** (`components/snake-border.tsx`) — deneme olarak
  uc bolumde: Teslim Akisi (projeler), Etki Paneli (hizmetler), Rakamlarla studyo
  (hakkinda).

  Sarmalama hissi tek katmanla olmuyor — yilan hep onde kalirsa bu "cerceve" olur.
  Bir bolumunun kutunun ARKASINA gecmesi gerek, bu yuzden iki ozdes kopya var:
  biri bolumden once (`z-index: 0`), biri sonra (`z-index: 2`). Ikisi de ayni yolda,
  ayni noktada, ayni acida; yalnizca hangisinin gorundugu degisiyor — konum birebir
  ayni oldugu icin gecis aninda ziplama olmuyor, sadece derinlik degisiyor.
  Yol saat yonunde (ust → sag → alt → sol); yilan ust kenarda arkada, alt kenarda
  onde, gecisler yan kenarlarin ortasinda `smoothstep` ile eriyor. Arkadaki kopya
  cam panelin `backdrop-filter`'i tarafindan zaten bulaniklastigi icin efekt bedava

- Kenar cizgisi JS'te olculup yuvarlatilmis dikdortgen SVG path'ine cevriliyor;
  yilan CSS Motion Path (`offset-path` + `offset-distance`) ile onun uzerinde.
  `offset-rotate: auto` sayesinde koseleri donerken kivriliyor — asil inandirici
  detay bu. `ResizeObserver` bolumu izliyor (Teslim Akisi karti adim degistikce
  boy degistiriyor, yol da onunla yeniden hesaplaniyor)

> Ayarlar: `<SnakeBorder radius={24} size={118} laps={1}>`. `radius` kapsayicinin
> `border-radius`'uyla ayni olmali; `laps` tur sayisi.

## 2026-08-08 (11)

### Changed
- **Arka plan yilanlari da kaydirmaya baglandi** — `animation` kalkti, govde karesi
  scroll konumundan hesaplaniyor. Her yilanin kendi adim araligi var ki senkron
  yurumesinler: uzak 62 px/kare, orta 78, yakin 112 (buyuk govde daha tembel dalga).
  Durunca hepsi donuyor, yukari kaydirinca geri sariyorlar
- **Ustteki yilan one alindi**: genislik 30 → 48vw, kaydirma 70 → 100vw,
  opaklik 0,18 → 0,21, 1px bulaniklik. Uc kademeli derinlik dizisi olustu —
  24vw (uzak, net) → 48vw (orta, 1px) → 96vw (yakin, 3px)
- Kare ve konum artik React state'i uzerinden gecmiyor; `useRef` ile tutulan DOM
  dugumlerine dogrudan CSS degiskeni olarak yaziliyor. Aksi halde her scroll
  olayinda uc yilan da yeniden render olurdu

### Fixed
- `background: ... no-repeat 0 0` kisayolundaki `0 0`, ayri yazilan
  `background-position` kuralini eziyordu — yilanlar hep ilk karede donup kalirdi.
  Kisayoldan cikarildi

> `snake-crawl` keyframe'i duruyor: preloader yilani hala zamana bagli (orada
> kaydirma yok). Silmeye kalkisildi, dogrulama yakaladi.

## 2026-08-08 (10)

### Changed
- **Yilan scrollbar artik kare kare, kaydirdikca ilerliyor** — zaman tabanli
  `steps(6)` dongusu kaldirildi. Kare dogrudan kaydirma konumundan hesaplaniyor
  (`floor(scrollY / 80) % 6`): 80 px = 1 kare, 480 px = tam sürünme dongusu.
  Asagi kaydirinca ilerler, yukari kaydirinca geri sarar, durunca yilan da donar.
  Hizalama `--frame * 20%` ile `background-position-y` uzerinden; `snake-crawl`
  keyframe'iyle ayni kare sinirlarina oturuyor.
  Ayar: `snake-scroll.tsx` icindeki `PX_PER_FRAME` (buyuk deger = daha tembel)
- **Arka plan yilanlarindan biri yakin plana alindi.** Sadece buyutmek "yakin"
  hissi vermiyordu; dort sinyal birden degisti: genislik 42 → 96vw, kaydirma
  tepkisi 92 → 168vw (yakin nesne paralakstan daha cok kayar), opaklik 0,17 → 0,24
  ve 3px bulaniklik (alan derinligi). `Snake` tipine opsiyonel `blur` alani eklendi.
  Uzaktakiler bir tik geriye itildi (34→30vw, 26→24vw) ki mesafe acilsin
- **Arka plan yilanlarinin kare dongusu ~%45 yavasladi**: 0,78→1,15s / 0,92→1,35s /
  0,70→1,05s. Ucu hala farkli ritimde, senkron gorunmuyorlar

> Preloader yilani (0,74s) zamana bagli kaldi — kendi baglaminda, kaydirma yok.

## 2026-08-08 (9)

### Added
- **Yilan scrollbar** (`components/snake-scroll.tsx`) — tarayici cubugunun yerine gecen
  sag kenar rayi. Gosterge degil gercek scrollbar: yilan surukleniyor, raya tiklaninca
  oraya atliyor. Kok layout'a bagli, her sayfada tek ornek.
  Sprite yatay cizilmis (bas sagda); 90 derece cevrilince bas asagi bakiyor — asagi
  kaydirirken gittigi yone bakmis oluyor. Merkez etrafinda donunce gorunur ust kenar
  ~61px yukari tasiyordu, `--center-fix` ile geri eklendi; ilerleme 0→1 arasinda
  yilan rayin tam ustunden tam altina iniyor
- Sayfa kaydirilamayacak kadar kisaysa katman hic render edilmiyor.
  Mobilde ve `prefers-reduced-motion`'da kapali, oralarda native davranis korunuyor

> Tarayici cubugunu kosulsuz gizlemek JS calismadiginda kullaniciyi gostergesiz
> birakirdi. Gizleme, bilesenin kok elemana biraktigi `has-snake-scroll` isaretine
> bagli — yilan devrede degilse varsayilan cubuk geri geliyor.
>
> Ayar dugmeleri: `snake-scroll.tsx` icindeki `THUMB` sabiti (yilan boyu) ve
> `globals.css`'teki `.snake-scroll` genisligi (ray alani).

### Fixed
- Preloader yilani geri alindi — bir onceki commit'te yanlislikla kaldirilmisti
  (kesilen mesajin ilk yarisina gore davranildi, kullanici o kismi cikarmisti)

## 2026-08-08 (8)

### Added
- **Surunen yilan animasyonu** (`components/snake-trail.tsx`) — 6 kareli CSS sprite.
  Anasayfa ve ic sayfalarin arka planinda uc yilan farkli yukseklik/olcek/yonde;
  kaydirma ilerlemesine bagli olarak yana suzuluyorlar (paralaks katsayilari ve kare
  dongusu sureleri farkli, senkron gorunmesin diye). Opakliklar 0,20 / 0,15 / 0,17.
  z-index 2 — arka plan ve grain ustunde, cam sekiller ve icerik altinda.
  Scroll dinleyicisi rAF ile bogulur, tek CSS degiskeni yazar.
  1000px alti ve `prefers-reduced-motion`'da katman tamamen kapali

> Preloader'a da ilerlemeye bagli surunen bir yilan eklenmisti; ayni gun kullanici
> karariyla kaldirildi. Loading ekrani logo + sayac + cubuk olarak kaldi.
> `.preloader-bar span` seçicisi `.preloader-bar-fill` sinifina donusturuldu (kalici).

> Ayar dugmeleri tek yerde: `snake-trail.tsx` icindeki `SNAKES` dizisi (yukseklik,
> genislik, baslangic konumu, kayma katsayisi, yon, dongu suresi, opaklik).
> Yilan sayisi da diziye eleman ekleyerek degisir.

### Changed
- Kaynak sprite 1920x2160 / 484 KB idi — preloader'in kritik yolu icin agir.
  1200x1350 q72 webp'e indirildi: **164 KB**, tek dosya iki yerde paylasiliyor.
  Kare hizalamasi dogrulandi: `steps(6)` + `0 -> 120%` arasi tam kare sinirlarina oturuyor
- `.gitignore`: `tmp/` ve kullanilmayan marka varlik kaynaklari (ham kareler, sprite PNG,
  animasyonlu webp, mp4, zip, elenen logo denemeleri — toplam ~8 MB) disarida birakildi.
  Kodun kullandigi tek turev `piton-crawl/sprite.webp` repoda

## 2026-08-08 (7)

### Added — Hakkinda sayfasi
- **`src/lib/studio-stats.ts`** — hakkinda sayfasindaki tum rakamlar artik `WORKS`'ten
  turetiliyor (disiplin/yetenek dagilimi, yil serisi, sayaclar). Sayfada elle yazilmis
  rakam kalmadi; proje eklendiginde kendiliginden guncellenir
- **Rakamlarla studyo** (`components/about/studio-numbers.tsx`) — goruse girince 0'dan
  sayan sayaclar (IntersectionObserver + rAF, ek bagimlilik yok) + 7 disiplin cubugu;
  cubuga gelince o disiplindeki projeler linkli listelenir. Sayaclar SSR'da gercek
  rakamla basiliyor, JS'siz istemci ve arama motorlari "0" gormuyor
- **Zaman cizelgesi** (`studio-timeline.tsx`) — 2021→2026 serit. Proje kaydi olmayan
  yillar (2021, 2023) kesikli halkayla seride kaliyor, atlanmiyor. Yila gelince o yilin
  proje sayisi, disiplin dagilimi ve 3 one cikan projesi
- **Yetenek haritasi** (`capability-map.tsx`) — 93 tekil etiketten en az iki projede
  gecenler (24 cip). Cip buyuklugu kullanim sayisiyla olcekleniyor; cipe gelince digerleri
  soluyor ve o teknolojinin gectigi projeler cikiyor
- Deger kartlarina ust kenar vurgu cizgisi + numara harf araligi animasyonu,
  takim kartina yukselme + avatar halkasi
- `aboutSections` i18n namespace'i (tr/en/ru)

### Fixed
- **`/en/about` ve `/ru/about` Turkce metin gosteriyordu.** Sayfa govdesinin cogu koda
  gomuluydu: iki hikaye paragrafi, "Degerlerimiz" + 4 deger karti, "Takim" + biyografi,
  "Guvenilir Markalar", CTA ve "Yil"/"Musteri" etiketleri. Tamami i18n'e tasindi
- **Eskimis rakamlar**: sayfa 32+ proje / 4+ yil / 8+ musteri diyordu; gercek degerler
  49 / 6 / 41. Biyografideki "30+ proje" ifadesi kaldirildi (ustteki bolumle celisiyordu)
- **Musteri sayimi hatasi**: 49 projenin 8'inde `client` alani "Piton Studios" — bunlar
  kendi urunlerimiz. Ham tekil sayim 42 veriyordu; `SELF_CLIENT` ile ayiklandi, gercek 41
- Kullanilmayan `Supabase` yetenek listesinden dustu (hic baglanmamisti)
- **Baslik sarma**: projeler hero'su (`.sp-hero` uzerindeki 700px kapak) ve Teslim Akisi
  basligi (`.df-head` uzerindeki 62ch kapak) iki satira dusuyordu. Kapaklar basliktan
  alinip alt metinlere tasindi; hero icin `.sp-hero.is-wide` varyanti eklendi — global
  degistirilmedi cunku hakkinda sayfasinin uzun basliginin sarmasi gerekiyor

### Removed
- Kullanilmayan `.ap-stats` / `.ap-stat*` / `.ap-team-skill*` stilleri (markup kalkti)

## 2026-08-08 (6)

### Added
- **Teslim Akisi** (`src/components/delivery-flow.tsx`) — projeler sayfasinda, alti adimli
  interaktif surec seridi: Kesif → Tasarim → Gelistirme → Test → Devreye alma → Buyutme.
  Dugume hover/tap ile ray o noktaya kadar dolar ve kart degisir. Her kartta sure,
  ne yapildigi (3 madde), cikti, **musteriden gereken** ve o adimi gosteren gercek bir
  proje linki var. Ornek projeler bilerek farkli disiplinlerden secildi — Emlak Sync
  (Web App · Automation), FurCRM (SaaS), Nexos Investment (Full-Stack), Deprem Erken
  Uyari (AI/ML), Odeme Takip Botu (Automation · Backend), Ambalaj Cini (E-ticaret).
  Mobilde serit yatay kayar, kart tek kolona iner; klavyeyle gezilebilir
- `delivery` i18n namespace'i (tr/en/ru)

### Changed
- **Yeni marka logosu** — python + devre karti dunya. Kaynak PNG opak siyah zeminliydi;
  cam yuzeyler ve acik temada kare blok cikardigi icin arka plan flood-fill ile alfaya
  cevrildi (esik 6, kenarlarda yumusatma bandi). Uretilenler: `public/logo.webp` (720px),
  `src/app/icon.png` (256), `apple-icon.png` (180), `favicon.ico` (16/32/48/64).
  Kod tarafinda degisiklik gerekmedi — 8 referansin hepsi zaten `/logo.webp`'e bakiyor
- **Etki Paneli projeler sayfasindan hizmetler sayfasina tasindi.** Once hizmet grid'i ile
  CTA arasina konuldu, ardindan kullanici istegiyle **hero'nun hemen altina** alindi —
  filtrenin de ustune, boylece filtre ve grid bir arada kaliyor. Icerik yalnizca web isi anlatir gorunuyordu; 5 boyut **6 boyuta** cikarilip tum
  hizmet yelpazesine yayildi: surec otomasyonu (manuel is saati), AI ile kapasite
  (otomatik karsilanan talep), sistem performansi, arama & AI gorunurlugu, talep donusumu,
  bakim yuku. Karsilastirma serisi "Tipik kurulum" → **"Mevcut duzende"**, kontrol noktasi
  "Lansman" → **"Baslangic"** (otomasyon/AI islerinde dogru terim)

> Teslim Akisi'ndaki sureler (Kesif 2-5 gun, Tasarim 1-3 hafta, Gelistirme 2-8 hafta,
> Test 3-7 gun, Devreye alma 1-2 gun) tahmindir — gercek tempoya gore
> `messages/*.json` → `delivery.steps.*.duration` guncellenmeli.
>
> Favicon 16-32px'te okunmuyor: logo cok detayli, o boyutta renk lekesine donusuyor.
> Kucuk boyutlar icin sadelestirilmis bir marka isareti gerekebilir.

## 2026-08-08 (5)

### Removed
- **Projeler sayfasindaki "Studyo Tanitim" showreel bolumu** tamamen kaldirildi
  (kullanici karari — Etki Paneli bu alanin isini devraldi). Temizlenenler:
  `page-client.tsx`'teki `.pp-reel` JSX blogu, `globals.css`'teki ~70 satirlik
  `.pp-reel*` stil grubu, `reel.ppEyebrow` / `reel.ppTitle` / `reel.ppDesc`
  ceviri anahtarlari (tr/en/ru) ve sayfanin `NAMESPACES` listesindeki `reel` girdisi.
  Artik kullanilmayan `imageUrl` import'u ve `useTranslations('reel')` hook'u da dustu

> `reel` namespace'i duruyor — anasayfadaki showreel sahnesi (`scenes/reel.tsx`) hala
> kullaniyor. `public/assets/optimized/thumbnails/hero.jpg` artik kodda referanssiz;
> dosya silinmedi.

## 2026-08-08 (4)

### Added
- **Etki Paneli** (`src/components/impact-panel.tsx`) — projeler sayfasinda showreel'in
  altinda, musteri sonuclarini anlatan interaktif SVG grafik. Bes boyut (acilis hizi,
  arama gorunurlugu, talep donusumu, bakim yuku, cok dilli erisim); her boyutta
  "Piton ile" ve "tipik kurulum" egrileri, aralarindaki dolgulu alan kazanc bandi.
  Uc etkilesim katmani: boyut listesinde hover ile grafik degisimi (cizgi yeniden
  cizilir), grafik uzerinde imlecle tarama cizgisi + okuma paneli, panel genelinde
  imleci takip eden isik lekesi (CSS degiskeni, re-render yok).
  Mobilde boyut listesi yatay kaydirilabilir cipe donusur, eksen etiketleri buyutulur;
  dokunmatikte parmak kalkinca okunan deger ekranda kalir. 3 dilde metin, acik/koyu tema,
  `prefers-reduced-motion` destegi
- `impact` i18n namespace'i (tr/en/ru) + projeler sayfasinin `NAMESPACES` listesine eklendi

### Fixed
- **Showreel basliginda eksik kelime**: `reel.ppTitle` mesaji `{accent}` yer tutucusu
  kullaniyordu ama `t.rich()` bunu tag olarak tanimiyor — vurgu kelimesi ("kesitler" /
  "in motion" / "в движении") 3 dilde de hic render edilmiyordu ve her yuklemede
  "Functions are not valid as a React child" konsol hatasi veriyordu.
  `<accent>...</accent>` tag formuna cevrildi, artik kullanilmayan `ppTitleAccent`
  anahtari silindi

> Grafikteki rakamlar gosterge modeldir, olculmus musteri verisi degil — panelin altinda
> bu acikca yaziyor. Gercek olcum girildiginde `DIMENSIONS` dizisindeki `us`/`typical`
> dizileri guncellenmeli.

## 2026-08-08 (3)

### Changed
- **Blog fiyatlandirmasi gercek fiyat seviyesine cekildi** (5 yazi × 3 dil = 15 MDX).
  TR yazilari artik **TL**, en/ru yazilari **euro** gosteriyor; donusum 1 € = 45 ₺.
  Bantlar: sablon/WordPress tanitim 10.000-30.000 ₺, ozel tasarim kurumsal
  35.000-120.000 ₺, e-ticaret 40.000-200.000 ₺, ozel web uygulamasi 150.000 ₺+.
  Yillik isletme tablosu, 3 yillik TCO grafikleri ve Next.js/WordPress karsilastirmasi
  ayni olcekte yeniden yazildi
- **AI otomasyon ROI senaryosu** 250 ₺/saat is gucu maliyeti + 70.000 ₺ kurulum uzerinden
  yeniden hesaplandi — geri odeme 6,7 ay, 12 aylik ROI %80 (metindeki "yedinci ay
  civarinda" anlatimi korundu)

### Fixed
- **TrendChart eksen etiketleri**: eksen degerleri `Math.round(ceiling * r)` ile uretiliyor,
  ondalikli `max` verilince tekrar eden etiketler ("1, 1, 2, 3") cikiyordu. en/ru grafikleri
  mutlak euro, TR grafikleri bin-TL olcegine alindi
- **OG gorseli font hatasi**: Satori'nin dinamik fontunda `₺` glifi yok; maliyet yazisinin
  frontmatter `description` alanindaki `₺` build sirasinda "Failed to load dynamic font"
  veriyordu. Description'da "TL" kullaniliyor (govde metninde `₺` sorunsuz)

## 2026-08-08 (2)

### Added
- **3 uzun form blog yazisi daha, 3 dilde** (9 MDX): Next.js mi WordPress mi karar matrisi
  (`nextjs-vs-wordpress`), cok dilli site / hreflang / i18n mimarisi (`multilingual-site`),
  e-ticaret donusum orani optimizasyonu (`ecommerce-cro`). Blog toplam 8 yazi × 3 dil.
  Yazilar arasi capraz linklerle birlikte icerik ici toplam 81 dogrulanmis ic link

### Fixed
- **Anasayfa nav'inda Blog linki yoktu**: site iki ayri nav component'i kullaniyor
  (`chrome.tsx` anasayfa, `page-shell.tsx` ic sayfalar) ve Blog yalnizca ikincisinde vardi.
  `chrome.tsx`'in hem masaustu nav'ina hem mobil menu dizisine eklendi (tr/en/ru)

### Changed
- Statik sayfa sayisi 495 → 525

## 2026-08-08

### Added
- **3 new long-form blog posts in all 3 languages** (9 MDX files, ~2.000 kelime/yazi):
  SEO'dan GEO'ya (`seo-to-geo`), kurumsal web sitesi maliyeti (`website-cost`),
  KOBI'ler icin AI otomasyonu ve ROI (`ai-automation-roi`). Her yazida icindekiler tablosu,
  tablolar, grafikler, SSS bolumu ve hizmet/proje/blog sayfalarina 54 dogrulanmis ic link
- **MDX component seti** (`src/components/mdx/mdx-components.tsx`): `BarChart` (yatay cubuk),
  `TrendChart` (inline SVG cizgi grafik), `StatGrid`, `Callout`, `KeyTakeaways` + site ici
  baglantilari next/link'e ceviren `a` override'i. Hepsi tema degiskenleriyle calisir
- **Otomatik icindekiler tablosu** (`src/components/blog-toc.tsx`): basliklar
  `extractHeadings()` ile yazidan cikarilir, id'ler rehype-slug ile ayni github-slugger
  algoritmasini kullanir — 3'ten az baslikta gizlenir
- **Frontmatter `faq` alani**: yazi sonunda SSS bolumu render eder + `FAQPage` JSON-LD uretir

### Fixed
- **next-mdx-remote MDX icindeki tum JS ifadelerini siliyordu** (`blockJS` varsayilan `true`):
  prop olarak veri alan component'ler bos geliyor, `items.map` ile prerender patlıyordu.
  `blockJS: false` eklendi; `blockDangerousJS` acik birakildi
- `BarChart`/`TrendChart` tavani artik `max(verilen max, veri)` — kucuk verilen `max`
  grafigi cercevenin disina tasiyordu

### Changed
- `rehype-slug` eklendi (h2-h4 anchor id'leri), `blog.tableOfContents` ve `blog.faqTitle`
  cevirileri tr/en/ru'ya eklendi, `.blog-toc` / `.mdx-*` / `.blog-faq` stilleri + h4-h6
  baslik hiyerarsisi `globals.css`'e girdi
- Statik sayfa sayisi 476 → 495

## 2026-07-27

### Removed
- **All club/nightlife projects removed from the portfolio** (user request — they should no longer be listed). WORKS 66 → 56: night-club-katalog, kibris-gece-hayati, gece-kibris, prenses-night-club, miracle-night-club, misse-night-club, crazy-girl-night-club, kibris-nights-club, kibris-katalog, faraon-night-clubs. STORIES 11 → 6: kibris-night-club, miracle-night-club, fareon-night-club, ibo-seytan, kibris-gece-hayati. Project numbers renumbered sequentially (01–56), tr/en/ru translation entries and 19 preview webp assets deleted

## 2026-07-22

### Added
- **3D hero logo infrastructure** (`hero-logo-3d.tsx`): loads `public/models/logo.glb` with react-three-fiber (auto-rotate, mouse parallax, Float, blue-tinted lighting); gracefully falls back to the webp logo while the GLB doesn't exist yet. Model is user-generated via Meshy/Tripo image-to-3D — drop the file in and it activates automatically. Dynamic import keeps three.js out of the initial bundle

### Changed
- **Homepage services now show only 6 everywhere** (was: 15 on desktop, 5 CSS-hidden on mobile): `FEATURED` list renders 6 cards (web-design added as the 6th) on all viewports, grid switched 5→3 columns (3×2), "Tümünü Gör" button now visible on desktop too; dead `svc-desktop-only` CSS removed

## 2026-07-16 (4)

### Fixed
- **ru.json translation debt cleared**: added the 11 long-missing Russian works entries (alert-muhendislik, beton-store, crazy-girl, kibris-katalog, misse, virginia, faraon, welcome-pickups, mindloop, dental-health, securify) — all 66 projects now complete in tr/en/ru
- Removed duplicate `nexos-investment` entry (two entries shared one slug; kept the one with previews)

### Changed
- **4 case studies strengthened** with the freelancer pack's stronger narratives: Nexos (flagship full-stack — maps, i18n, automated PDF/PPT proposals, E2E), Ambalaj Cini (30% growth via Google Ads + Meta), Sammys Hotel (custom-coded reservation system), Radyo Juke (custom streaming integration)
- Re-added `avie-global` (orphan translation had survived an old data removal) with Saiber attribution per the WordPress rule — awaiting user confirmation

## 2026-07-16 (3)

### Added
- **5 live self-development projects** with real desktop+mobile screenshots and live links: FurCRM (furniture CRM — featured, slider #2), Lithos, Vanguard, Jack — 3D Creator, Veldara. New `url` field on Work type renders a "Canlı Site" meta link on detail pages; Mindloop also got its live URL
- **5 projects found in the Work-Restored scan** (WORKS 61 → 66): Manager (multi-tenant auto-service CRM SaaS), Emlak Sync (multi-portal listing sync), Sevgili Yoğurt (dairy PWA), Dolmuş Güzergah Kontrol (GPS route-compliance automation), ÖSYB Hap (exam-prep platform) — full tr/en/ru translations
- Work-Restored folders verified as already covered or deliberately excluded: baykan-night-club (= Miracle), mehmet-missme (= Misse), seytan-ibo (= Gece Kıbrıs), kktc-gece-hayati (= Kıbrıs Gece Hayatı), baykan taxi (= Kıbrıs Lefkoşa Taksi); excluded: Hermes (empty), aeo-factory/ctools (internal tools), thunderbolt/uda-ozel/aii002/com333/irmak/aii003 (coursework & docs), zadi-test-website, cs2-market, traify/gstack, lefke-belediyesi (never built)

## 2026-07-16 (2)

### Added
- **13 new portfolio projects** from the freelancer content pack (WORKS 43 → 56): Lider Emlak, Ödeme Takip Botu (Telegram automation), 6 AI/ML R&D projects (Deprem Erken Uyarı, Araç Takip, Trafik Levha Okuma, Yüz Duygu Analizi, Hava Görüntüsü Segmentasyonu, Füze Güdüm Görselleştirme) and 5 SaaS prototypes (ContentFlow AI, Social Pro, Holly Trader, AI Dating App, Gemini Tracker) — AI/SaaS entries honestly framed as R&D/prototypes; full tr/en/ru translations included
- **Saiber partnership attribution**: `collaborator: "Saiber"` on 19 projects (Velis, Pampas, EKH Yapı, Radyo Juke, Özge Özler, RNV, Pinnacle, Jet Transfer, Boon Fresh, Halas Exchange, Arslan ×3, Homes in Mediterranean, Sammys, All Pro, Alert Müh., Virginia, Lider Emlak) — shown as "İş Birliği" meta on project detail pages; Saiber is the agency formerly known as Media King

### Removed
- Lefke Belediyesi entry (added earlier today from the content pack, then removed — project was never actually built)

### Not added (deliberate)
- CS2-Market (gambling category), Traify/GStack (vague prototype), Baykan Next.js taxi build (possible duplicate of existing entry)

## 2026-07-16

### Fixed (mobile UX, follow-up)
- About code panel overflowed narrow screens: `aspect-ratio + max-height` transferred width from height (400px); replaced with fixed 280px height so width follows the container
- Featured projects swipe didn't work on real devices (browser claimed the gesture as page scroll): replaced manual touch handlers with framer-motion `drag="x"` + `touch-action: pan-y`, with post-drag click suppression on inner links
- Page-footer partner badges stacked on phones: ≤640px falls back to a single centered icon-only row (names remain as tooltips)
- Project detail prev/next nav stacked vertically ≤600px: explicit grid placement puts prev+next side by side with the view-all button centered below; `projectDetail.viewAll` shortened ("Tümünü gör ↗" / "View all ↗")

### Changed (mobile UX)
- Services scene: mobile now lists 5 core services (web-app, automation, ai-integration, google-ads, cloud-ecosystem) with a "Tüm Hizmetler" button linking to `/services`; desktop unchanged
- Hero: moved inline h1 styles to CSS; mobile line-height raised to 1.08 so "STUDIOS" no longer overlaps "PITON" when the title wraps
- Featured projects slider: added touch swipe navigation (left/right) with vertical-scroll guard
- About code panel: mobile aspect ratio 9/16 → 4/3 with 300px max height (was far too tall)
- Partner badges: on mobile, Google+Meta and Vercel+Supabase+Anthropic now sit side by side (group label stacked above, smaller badges, nowrap)
- Contact: Mail promoted to an action button next to Call (WhatsApp full-width on mobile); social icons moved to their own row below
- New i18n keys in tr/en/ru: `services.viewAll`, `contact.mail`

### Fixed
- Added missing `works` translation entries (title/summary/body) for 11 project slugs in `tr.json` and `en.json` — previously these fell back to `data.ts` raw fields, leaking English summaries into Turkish pages and Turkish body text into English pages

## 2026-07-06

### Added
- 3 new portfolio projects: Mindloop (personal 3D interactive site), Dental Health (healthcare clinic), Securify (SaaS security landing page)
- Desktop/mobile WebP previews for all 3 new projects (`public/assets/previews/`)

## 2026-06-27

### Changed
- **Rebrand: Pixel Ninja → Piton Studios** across all content, locales (EN/TR/RU), components, package name, emails/domains/socials, and the project folder
- Renamed meta directories `ninja-*` → `piton-*`
- Hero rewritten around the new name (ninja wordplay dropped)

### Added
- New brand logo (tech-globe `public/logo.webp`) used as favicon, header/footer mark, and hero feature
- Replaced ninja-silhouette favicon (`icon.svg`) with `icon.png` + `apple-icon.png`

## 2026-04-19

### Added
- Project scaffold with Claude Code workflow (piton-* meta directories)
- CLAUDE.md master configuration for Piton Studios
- Task tracking system (Phase 0-2 planned)
- Slash commands (cold-start, git-full, turn-off, local-testing)
- protect-files.sh hook for sensitive file protection
