# site-v2 planı

**Karar (2026-12-17):** Tasarım yönü = Solvapps konsept-1 çizgisi (kaynak: `Work-Restored/piton-v2/solv/`,
Piton'a uyarlanmış taslak, `npx next dev -p 3201`). Evolve taslağı (`piton-v2/evolve/`) Piton için elendi,
ailedeki başka bir markaya ayrıldı.

İçerik, URL'ler, 3 dil, SEO/GEO kuralları ve veri dosyaları (`data.ts`, `messages/*.json`) değişmez;
değişen görsel katman.

## Adımlar

| # | Adım | Çıktı / doğrulama |
|---|---|---|
| 1 | Anasayfayı dev-only `/[locale]/v2` rotasına taşı (solv runtime + CSS, Piton verisi, tr/en/ru metinler `messages → homeV2`) | 3 dilde 1440 + 390 ekran görüntüsü; `typecheck`, `lint`, `content:check`, `build` temiz; prod'da 404 |
| 2 | Eksikleri doldur (logo/wordmark, ekip fotoğrafı, ses lisansları, çerez metni) | Ömer'den gelen dosyalar; `piton-v2/solv/EKSIKLER.md` kapanır |
| 3 | Akan proje video/görüntü şeridi (Vitrin yönünden) | Yer kararı Ömer'de; öneri: Projeler bölümünün girişi ya da `/projeler` hero'su |
| 4 | Header/footer'ı tüm siteye yay (`chrome.tsx` + `page-shell.tsx` + `site-footer.tsx`) | İç sayfalar yeni çerçevede açılır |
| 5 | İç sayfalar: projeler, proje detay, hizmetler, hizmet detay, fiyatlar, blog, SSS, hakkında, sektör/çözüm/şehir, hukuki | Sayfa başına ekran görüntüsü |
| 6 | Geçiş: `/v2` → `/`; eski sahneler, R3F bulutu, glass/yüzen şekil katmanı kaldırılır | Lighthouse (CI ayarıyla) JS bütçesi, SEO denetimi |
| 7 | Preview deploy (onayla) → production (onayla) | — |

## Bilinen riskler
- Solv runtime kendi Lenis/scroll döngüsünü kuruyor; sitenin `smooth-scroll.tsx` Lenis'iyle çakışmamalı.
- Runtime DOM'u class/`data-*` ile buluyor: React render'ı ile sıralama, rota değişiminde temizlik.
- `public/sounds/` lisansı belirsiz; netleşmeden canlıya çıkmaz.
- Konseptin Next.js sürümü 16.5.1, sitenin 16.2.4: taşıma sitenin sürümünde yapılır.

## Anasayfa kararları (2026-12-17, Ömer; panel: `anasayfa-fikirler.html`)

| Fikir | Karar |
|---|---|
| A1 Proje nehri | Yapılacak, "68 proje" mockup sahnesinin yerine |
| B1 Hero | Yapılacak: somut cümle + WhatsApp + turu başlat |
| B2 Hizmetler | Yapılacak: sayaç yerine hizmetin sahnesi, satırda fiyat bandı |
| B3 Panelin arka yüzü | Yapılacak, arka yüzde proje sayfasına giden buton |
| B4 Muhatap | Yapılacak, fotoğraf yerine 3B insan silüeti (güneş gözlüğü + şapka) |
| C1 Bölümü bilen WhatsApp | Yapılacak, arayüzle aynı dilde |
| C2 Bütçe cetveli | Anasayfada değil, hizmetler sayfasında |
| C3 Footer formu | Yok, e-posta yeterli |
| B3 sonrası (2026-12-18) | Arka yüz kaldırıldı; butonlar liquid glass; hizmet slayt çubukları kaldırıldı |
| Muhatap figürü (2026-12-18) | "1 · Gölge" (`figur-fikirler.html`), saçlı; alttaki üçgenler kaydırmayla hareket eder |
| İç sayfalar (2026-12-18) | Anasayfa motoruyla: ortak iskelet `src/components/home-v2/inner/shell.tsx`, her sayfa üçgen dağılmayla açılır. Taşınan yollar `not-on-v2.tsx` → `ENGINE_PAGES`. Yapılan: hizmetler, projeler, hakkımızda. Sıra: hizmet detay, proje detay (3 dil), blog, fiyatlar, SSS, iletişim, süreç, sektör/çözüm/şehir, hukuki, 404 |
| A2 Sektör seçici, A3 Çizgiden koda | Ömer görüş belirtmedi, sorulacak |

Proje sayfası örneği onaylandı (2026-12-17); sonuna footer'dan önce proje carousel'i eklendi.

**Uygulandı (2026-12-17, /v2):** A1 `project-river.tsx`, B1 hero eylemleri, B2 `service-scene.tsx` + fiyat bandı, B3 `runtime/sections/panel-flip.ts`,
B4 `runtime/visuals/persona.ts` (model kodla üretilir), C1 `runtime/chrome/section-whatsapp.ts` (`data-wa` / `data-wa-message`).
Nehir görselleri `public/v2/images/river/<slug>.webp` (960×540). Kalan: C2 bütçe cetveli, hizmetler sayfası yeni motorla kurulurken.

## Devam notu (2026-12-18)

**Biten:** hizmetler (bütçe cetveliyle), projeler (kürede akan ekran görüntüsü duvarı, süzgeçli dizin) ve hakkımızda anasayfa
motorunda, 3 dilde. Muhatap figürü Gölge. Yeni logo (Kangal p) yükleme ekranı, alt çerçeve, footer kromu, favicon ve e-postada;
tek kaynak `src/lib/brand-mark.ts` + `public/v2/models/mark.glb`. Build ve geri tuşu production'da denendi.

**Yeni iç sayfa nasıl eklenir:** `src/components/home-v2/inner/<ad>-page.tsx` (`InnerShell` + `Opening` + bölümler + `Closing`),
metin `src/messages/v2/inner/{tr,en,ru}.json`, yol `not-on-v2.tsx` → `ENGINE_PAGES`. Rotadaki metadata ve JSON-LD yerinde kalır.

**Sıra:** hizmet detay, proje detay (3 dil; `project-sample.ts` metinleri messages'a), blog, fiyatlar, SSS, iletişim, süreç,
sektör/çözüm/şehir, hukuki, 404. Sonra `/v2` → `/`, eski `src/components/v2*` temizliği.

**Canlıdan önce:** `public/v2/sounds` lisansı doğrulanmadı ve motorlu iç sayfalar da bu sesleri yükler (artık yalnız dev rotası
değil). Lighthouse, gerçek telefon, Kiril başlık fontu bakılmadı. Geliştirme sunucusunda seyrek hydration uyarısı çıkıyor
(production'da 15 açılışta yok).

## Devam notu 2 (2026-12-18, oturum sonu)

**Bu oturumda eklenen:**
- Anasayfa herosu: kürenin içinde akan ekran görüntüsü duvarı (`ORB_WALL`, `sections.tsx`); telefonda küre başlığın üstünde (`data-orb-lift`).
- Projeler sayfası: kapak/küre YOK, doğrudan beyaz zeminde "Projeler" + etkileşimli galeri (`inner/project-gallery.tsx`:
  üç sıra, sürükle / yatay kaydır, hover'da renk üçgenlerle açılır), altında dizin. `Opening` bileşeninde `direct` seçeneği.
- Site içi geçiş: yükleme sayacı/logo yok, çıkan sayfa siyaha kararır, yeni sayfa üçgenlerle açılır
  (`chrome.tsx` LoadingScreen betiği → `html[data-hv2-quick]`, `runtime/intro/loader.ts` `quick`, `runtime-host.tsx` `is-leaving-page`).
- Anasayfa projeler bölümünün sonunda "Tüm projeleri gör" butonu (`.products__all`).
- Figür: gür saç + perçem, şapkadan taşmaz (`scripts/persona/build.py` → `hair`, şapkayla kırpılır).
- `.scroll-down-btn` artık `position: fixed` (sayfa üstünde 30px boşluk bırakıyordu).

**Sıradaki (Ömer: "iç sayfalar düzenlenmeli"):** hizmetler ve hakkımızda sayfalarını gözden geçir (projelerdeki gibi yorucu
küre kapağı gerekli mi sor), sonra hizmet detay ve proje detay (galeriden tıklanınca hâlâ eski tasarıma gidiyor), blog,
fiyatlar, SSS, iletişim, süreç, sektör/çözüm/şehir, hukuki, 404.

**Bakılmadı:** anasayfada `.scroll-down-btn` konumu (kontrol yarıda kaldı), gerçek telefon, Lighthouse, production build
(son build galeri ve hızlı geçişten önceydi), galeri ve hızlı geçişte reduced-motion. `inner/tr|en|ru.json`'da kullanılmayan
`statement` anahtarı kaldı (projeler). `project-river.tsx` yalnız anasayfada kullanılıyor.

## Gece çalışması (2026-12-18, otonom)

Ana oturum orkestratör; agent brief'i `agent-brief-motor.md`. Her sayfa kendi mesaj paketinde (`src/messages/v2/inner<Ad>/`),
motorlu yollar `not-on-v2.tsx` → `STATIC` / `UNDER`. Push ve deploy yok; commit'ler yerelde, dal `site-v2`.

| Paket | Model | Commit |
|---|---|---|
| Blog liste/etiket/sayfalama/yazı (`innerBlog`) | sonnet | `87fb43c` |
| Hizmet detay (`innerService`) | opus | `c59503c` |
| Proje detay, 68 proje × 3 dil (`innerWork`) | opus | `bcb6cac` |
| Hukuki sayfalar (`innerLegal`) | sonnet | `9e0c153` |
| Fiyatlar, SSS, iletişim, süreç (`innerPages`) | sonnet | `acb013d` |
| Kiril font alt kümeleri (Geologica başlık, Inter gövde) | ana oturum | `4650c10` |
| Sektör/çözüm/şehir hub + detay (`innerLanding`) | sonnet | `6f86760` |
| Yeni anasayfa dil kökünde (`/tr`, `/en`, `/ru`) | ana oturum | `4825dcb` |

**Doğrulama (production build):** 940 statik sayfa; sitemap'teki 590 adresin hepsi 200, tek `<h1>`, hepsi motorda. `typecheck`,
`lint` (0 hata), `content:check` (750 kontrol, 0 sorun) temiz. Geri tuşu ve sayfalar arası hızlı geçiş temiz sekmede denendi.

**Ömer'in kararını bekleyenler**
- Hizmetler ve Hakkımızda hâlâ uzun küre kapağıyla açılıyor; yeni sayfaların hepsi kapaksız. Onlar da kapaksız olsun mu?
- Rusça başlık fontu Geologica seçildi (Outfit'te Kiril yok). Başka aile istenirse `fonts.ts` tek satır.
- Hizmet detayındaki istatistikler ("30+ teslim edilen site" gibi) eski sayfadan aynen geldi; uydurma rakam kuralına göre bakılmalı.
- velair künyesinde "Müşteri: VELAIR" yazıyor, metin "gerçek müşteri yok" diyor (`data.ts` → `client`).
- 404 eski v2 kabuğunda kaldı ("Karanlıkta ara"); menüsü yeni sayfalardan farklı. Motora taşınsın mı?
- Motor, sistemdeki "hareketi azalt" tercihini bilerek yok sayıyor (ayar erişilebilirlik panelinde). Böyle kalsın mı?
- Eski kod temizliği yapılmadı (silme onayı bekliyor): `src/components/v2*`, `scenes/`, `home-client.tsx`, `project-detail.tsx`,
  `service-detail.tsx`, `landing-view.tsx`, `pricing-content.tsx`, `blog-post-list.tsx`, `blog-pagination.tsx`,
  `faq|contact/page-client.tsx`, `src/styles/v2/**`, `src/messages/v2/{pages,blog,project,...}` içinde artık okunmayan anahtarlar.

**Bilinen ufak sorunlar**
- Anasayfada production'da bir kez React #418 (hydration) görüldü, sonraki üç yüklemede tekrarlamadı.
- Geliştirmede görünüm boyutu değişirken seyrek three.js `isReady` hatası (runtime `compileAsync`); production gezinmesinde çıkmadı.
- `home-v2-sections.css` → `.hv2 .services__aside { position: relative }` numaralı listelerin yapışkan sayacını her sayfada kapatıyor olabilir.
- Hizmet detayında "Sıradaki hizmet" bazen ilgili hizmetler listesindekiyle aynı; SSS id'leri sıraya bağlı (`faq-1`…).
- Erişilebilirlik panelindeki "Açık/Kapalı" metni runtime'da Türkçe sabit.
- Bakılmadı: gerçek telefon, Lighthouse, `public/v2/sounds` lisansı (canlıdan önce şart).

## İnceleme turu (2026-12-21)

Ömer: "iç sayfalarda anasayfadan tasarım olarak kopmalar görüyorum". Yedi sonnet agent sayfa grubu başına inceleyip düzeltti
(brief `agent-brief-inceleme.md`), öncesi/sonrası paneli `oncesi-sonrasi.html` (kaynak `shots/karsilastirma/<paket>/bulgular.json`).
Hareket/kaydırma için ayrı opus agent: Hakkımızda + İletişim.

**Kararlar**
- Hukuki sayfalar yeterli, tamam. 404 ("Karanlıkta ara", eski kabuk) olduğu gibi kalır.
- Hakkımızda anasayfa kopyası olmaktan çıkarıldı (küre kapak, figür, carousel yok; yıllar, rakamlar, alanlar, markalar).
  "Nerede" metni: online çalışıyoruz + otonom süreçler (KKTC/Türkiye vurgusu yok).
- Hakkımızda hero arka planı: A + B birleşimi = sağ üstte soluk akan ekran duvarı + başlık ile metin arasında yıllara göre proje
  grafiği (eğri, son yıl kırmızı). Taslak `hero-yonleri/ab.jpeg`; koda hareket agent'ı bitince geçilecek.
- Hizmet detayı "Bunlara da ihtiyacınız olabilir" satırlarında hizmet sahnesi var (gri, hover'da renk; `inner/related-service-art.tsx`).

### 2026-12-21 (devam)
- Hakkımızda hero A+B kodda: `inner/about-hero.tsx` (ekran duvarı + yıllara göre proje grafiği, veri `TIMELINE`'dan), stiller `about.css`. Hareket CSS'te (`.hv2.loaded`), hareketi azalt'ta durur.
- Aydın Transfer siteden tamamen kaldırıldı (Ömer): veri, 3 dil çeviri, sektör/şehir/çözüm metinleri ("beş proje" → "dört"), müşteri listeleri, 3 görsel. Proje sayısı 67. Eski adres 404 (önceki kaldırılan projeler gibi yönlendirme yok).
- Hareket paketi bitti (`arrival.ts`, `about-motion.tsx`, `contact-motion.tsx`). Not: motor `data-reveal="rise"` tanımıyor, kullanma.
- Hizmetler liste sayfası yeniden tasarlanıyor: 3 yön (A Yığın, B Katalog, C Şema) `hizmetler-yonleri/`, brief `hizmetler-yonleri/BRIEF.md`. Seçimden sonra motora taşınacak; bütçe cetvelinin 390px taşması bu işle birlikte çözülecek.
- Hizmetler yönü seçildi: **C · Şema** (karşılaştırma `hizmetler-yonleri/index.html`). Motora taşıma opus agent'ında; çıktı `shots/karsilastirma/hizmetler-liste/`.
- 2026-12-21: evreler (Kur/Bağla/Büyüt/Sürdür) ve ısı haritası Ömer kararıyla kaldırılıyor; şema 18 hizmet sırayla, gruplamasız.
- Hizmetler hero arka planı: B · Teknoloji şeritleri seçildi (Ömer: daha geniş alan, hep farklı teknoloji). Kod: inner/services-hero.tsx + services-list.css; taslaklar hizmetler-hero/.
- Projeler açılışı da koyu zemine alındı (Opening dark), 2026-12-21.
