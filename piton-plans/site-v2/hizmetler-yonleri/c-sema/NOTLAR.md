# Yön C · Şema — notlar

## Fikir
Hizmetler bir liste değil, bir işin yolculuğunu anlatan sistem haritası: Kur → Bağla → Büyüt → Sürdür. Sabitlenmiş (sticky) koyu bir sahnede kaydırdıkça şema yatay ilerler, merkez çizgi ve düğüm bağlantıları `stroke-dashoffset` ile kaydırmaya bağlı çizilir. Her düğüm bir hizmet sahnesi + ad; tıklayınca yandan çekmece açılır (açıklama, kapsam, teknoloji yığını katmanları, varsa fiyat, detaya cam buton).

## Evre ataması (18 hizmet)
- Kur (7): Web Tasarım, Özel Yazılım, Web Uygulama, Mobil Uygulama, PWA, E-ticaret, ERP & CRM
- Bağla (6): AI Entegrasyonu, Otomasyon, WhatsApp & Chatbot, AI Danışmanlık, Veri Mühendisliği, Cloud
- Büyüt (3): SEO & GEO, Google Ads, Meta Reklamları
- Sürdür (2): Bakım & Destek, Eğitim & Danışmanlık

## Tasarım öğeleri
1. Kısa açılış: büyük başlık + dört evre satırı (sayaçlı, kırmızı çizgi çizilir)
2. Sticky yatay şema, scroll-driven SVG çizgiler, yukarı/aşağı dönüşümlü düğümler, evre başlıkları (dev numara)
3. Alt evre rayı (4 sekme, ilerleme çubuğu, tıklayınca o evreye kayar)
4. Yan çekmece: sahne, kapsam etiketleri, kademeli girişli "teknoloji yığını" katmanları, fiyat, cam buton
5. Ortak yığın matrisi: teknoloji × evre ısı haritası (`tools` alanından hesaplanır, uydurma yok), satıra tıklayınca dizin süzülür
6. Düz dizin: 18 hizmetin tamamı, evre süzgeci + teknoloji süzgeci, `aria-live` durum satırı; "Düz dizine atla" bağlantısı
7. Kapanış: "Hangi evredesiniz?" + cam buton
- Telefon (<=860px) ve `prefers-reduced-motion`: şema dikey zaman çizelgesine döner, çekmece alttan açılan sayfa olur, çizgi dikey ilerler.

## Motora taşırken
- Veri: `SERVICES` + `servicesList.*` (tr.json); evre ataması için `data.ts`'te `phase` alanı ya da ayrı bir harita gerekir (`cat` evreyle birebir örtüşmüyor: Design/Build/Ops/AI karışık).
- Sahneler: `service-visuals/art/<slug>` bileşenleri zaten var. Prototipte gömülü SVG'lerde gradyan id'leri hizmete göre ayrıştırıldı; React'te `useId` zaten bunu yapar. Düğümlerde animasyon kapalı, yalnız hover/çekmecede çalışır (`sv-flow` vb.).
- Reveal: açılış/diğer bölümler `data-reveal="fade|row|text"`; şema bölümü kendi scroll mantığıyla çalışır (Lenis ile uyumlu: sticky + translate3d, `useLenis` scroll olayını dinler). Çekmece içi kaydırmada `data-lenis-prevent` ve `useScrollLock` eklenmeli.
- Cam buton `.btn-glass` motordaki sınıfla değiştirilir. Çekmece `dialog` olarak kalır (şu an `aria-modal=false`, odak çekmeceye taşınır, Esc/× ile kapanır, odak düğüme döner).
- Çizgi/konum hesabı JS'te (DOM ölçümü); resize'da yeniden hesaplanır. Fiyat yalnız eşlemesi olan 6 hizmette görünür, diğerleri "Kapsama göre teklif".

## Riskler
- Performans: 18 satır içi SVG (~12 KB her biri) tek sayfada; motorda `next/dynamic` + görünür olana kadar tembel render önerilir. Kaydırma tek rAF'ta yalnız transform + dashoffset günceller.
- Yatay şema kaydırma uzunluğu ~4.4 ekran; kullanıcı sıkılırsa düğüm aralığı (210px) daraltılabilir.
- Erişilebilirlik: düğümler buton, klavyeyle odaklanınca şema o düğüme kayar; yine de asıl erişilebilir yol "Düz dizin". Çizgiler dekoratif (`aria-hidden`). Reduced-motion'da dikey liste.
- Mobil çekmece alttan açılır; çok uzun teknoloji listelerinde içeride kayar (max 88vh).
- Ekran görüntüleri DPR 2 (2880×1800).
