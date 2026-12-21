# Yön B · Katalog

## Fikir
İlk ekranda 18 hizmetin tamamı kategorilere ayrılmış sütunlarda büyük tipografiyle görünür; bir ada gelince (ya da odaklanınca) sağdaki koyu önizleme paneli sahneyi, kısa açıklamayı ve teknoloji yığınını yumuşakça kaydırarak değiştirir, diğer adlar soluklaşır. Kategori sekmeleri listeyi FLIP ile (yalnız transform) yeniden dizer. Altında iki sayfaya özgü öğe var: hizmet × teknoloji matrisi ve ilişki şeması; sonra fiyatı bilinen hizmetler için sade bir "Başlangıç" bandı ve kapanış.

## Tasarım öğeleri
- Açılış: kapaksız, tek satır başlık (kelime kelime mask girişi) + kategori sekmeleri (sayaçlı).
- Katalog: 8 kategori bloğu, 3 sütun (CSS columns), numaralı büyük adlar, hover'da kırmızı alt çizgi + 8px kayma.
- Önizleme paneli: sticky, 18 makale aynı grid hücresinde üst üste (yükseklik zıplamaz); yön duyarlı giriş/çıkış (opacity + 14px), teknoloji çipleri sırayla belirir, cam "Ayrıntılar" butonu.
- FLIP filtre: eşleşmeyen bloklar solar, kalanlar ve satırlar eski konumdan yeni konuma transform ile kayar; tek kategori seçilince liste 2 sütuna açılır.
- Matris (koyu bölüm): 18 hizmet × en az 2 hizmette geçen 23 araç; satır/sütun hover ve odakla vurgulanır, kesişim kırmızı halkalı; noktalar görünür olunca sırayla ölçeklenir.
- İlişki şeması: 18 düğüm halkada (kategori sırasıyla), `relatedServices` kenarları eğrilerle; düğüme gelince kenarları kırmızı, komşular öne, yan panelde bağlantı listesi. Mobilde yalnız numara etiketli küçük halka + liste.
- Başlangıç bandı: yalnız BRIEF eşlemesi (web-design, ecommerce, web-app, mobile-app, automation, ai-integration), fiyatlar tr.json'dan olduğu gibi; hover'da kırmızı alt çizgi.
- Kapanış: koyu zemin, "Birlikte çalışalım." + cam buton.
- Mobil (≤900px): sekmeler yatay kayar, katalog tek sütun akordiyon; tek panel DOM düğümü açılan satırın altına taşınır.

## Motora taşırken
- Reveal: `data-reveal` `fade`/`group` (blok ve kartlar), başlıklar `SplitWords`; kelime maskesi için mevcut `mask` mantığı. Matris noktaları ve çipler yerel CSS (transform/opacity), motor gerekmez.
- Lenis: değişiklik yok; sticky panel Lenis ile uyumlu. Mobil akordiyon sonrası `useLenis()?.scrollTo(...)` kullanılmalı (prototipte `scrollIntoView`).
- Cam buton: `.btn-glass` (prototipteki sadeleştirilmiş kopya yerine gerçek sınıf).
- Sahneler: `service-visuals/art/<slug>` bileşenleri `SERVICE_ART` üzerinden; prototipte statik SVG gömülü (kimlikler hizmet başına önekli). Panelde 18 sahneyi birden render etmeyin: yalnız aktif ve bir önceki, `next/dynamic`.
- Veri: kategoriler `SERVICES[].cat`; kategori Türkçe adları `messages` altına eklenmeli (Yazılım & ürün, Tasarım, Yapay zekâ, Veri, Altyapı, Büyüme, Operasyon, Eğitim). Matris/şema `tools` ve `relatedServices`'tan türetilir (sunucuda hesaplanabilir). Sayfa metinleri 3 dile çevrilmeli, `pnpm content:check` kapsamına girmeli.
- Linkler yerel slug'larla `Link` üzerinden.

## Riskler
- Performans: 18 SVG sahne DOM'da (~230 KB HTML). Gerçekte yalnız aktif sahne mount edilmeli; sürekli animasyonlar yalnız aktif panelde çalışır (prototipte pasiflere `animation-play-state: paused`).
- Mobil akordiyon `grid-template-rows` geçişi kullanır (layout animasyonu); küçük bir istisna, istenirse transform tabanlı alternatife çevrilir.
- 1440×900'de panelin alt kenarı (Ayrıntılar butonu) ~35px kırpılır; kısa ekranda sayfa kayarken panel sticky kalır. Gerekirse çip sayısı 8 ile sınırlanır.
- Erişilebilirlik: öğeler gerçek link, ok tuşlarıyla gezilir, odak görünür; hover tek başına bilgi taşımaz (panel odakta da açılır). Matris `table` + satır/sütun düğmeleri. Şema düğümleri odaklanabilir. `prefers-reduced-motion`'da hareket kapanır, içerik tam görünür.
- Matris mobilde yatay kayar (sticky ilk sütun); sayfa taşması yok.
- Fiyat bantları kapsama göre değişen aralıklardır, "başlangıç" etiketi yalnız web uygulamasında (150.000 ₺+) kullanıldı.
