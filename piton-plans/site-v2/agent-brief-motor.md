# site-v2 iç sayfa agent'ları: motorlu sayfa brief'i (2026-12-18)

Eski `agent-brief.md`, `kit.md`, `ic-sayfalar-plan.md` ve `src/components/v2*` GEÇERSİZ tasarımdır (hafif iç sayfalar reddedildi).
Geçerli yön: iç sayfalar anasayfanın motorunu (runtime: WebGL zemin, üçgen geçiş, dolan yazı, imleç, krom) kullanır.

## Önce oku (sırayla)
1. `piton-plans/site-v2/plan.md` → "Anasayfa kararları" tablosu ve iki "Devam notu".
2. `src/components/home-v2/inner/shell.tsx` (ortak iskelet: `InnerShell`, `Opening`, `Steps`, `Closing`, `Label`, `carouselItems`).
3. Bitmiş örnekler: `inner/services-page.tsx`, `inner/about-page.tsx`, `inner/projects-page.tsx`, `home-v2/project-v2.tsx`
   (onaylı proje sayfası örneği), `home-v2/sections.tsx` (anasayfa bölümleri), `inner/inner.css`.
4. Rota bağlantısı örneği: `src/app/[locale]/services/page.tsx`.
5. Dönüştüreceğin rotanın bugünkü dosyaları (içerik, veri ve JSON-LD kaynağı).
Canlı örnekler (dev): `http://localhost:3000/tr/v2`, `/tr/hizmetler`, `/tr/projeler`, `/tr/hakkinda`, `/tr/v2/nexos-investment`.
Başlamadan bu sayfaları tarayıcıda aç, kaydır, ekran görüntüsüne bak: hedefin "aynı siteden çıkmış" görünmek.

## Ömer'in tasarım kararları (bozma)
- Sayfa, anasayfayla aynı parçalardan kurulur. **Yeni desen, efekt, kart türü, renk icat etme**; var olan sınıfları ve bölüm
  kalıplarını (`home-section`, `services` listesi, `Steps`, `surface-white`, `studio-overview`, `project-more`, `btn-glass`,
  `text-link`, `section-label`) kullan. Gerekirse küçük, sayfaya özel yerleşim CSS'i yaz.
- **Uzun kapak dizisi yok**: küre + cümle + beyaza açılma dizisi "çok yorucu" bulundu. İçerik ilk ekranda gelir
  (`Opening direct` ya da kendi ilk bölümün). İstisna: proje detayı, onaylı örnekteki küreli kapağı korur.
- Butonlar liquid glass (`.btn-glass`), butonda üçgen desen yok. Üçgenler yalnız geçişlerin dili.
- Ticari, modern, az öğe, bol boşluk, büyük Outfit başlık. Şablon hissi (her bölümde aynı kart ızgarası) reddedilir.
- Uydurma rakam, müşteri, yorum, ofis yok. Görünür metinde kod ifadesi (dosya yolu, fonksiyon adı) yok.

## Değişmez
URL'ler, mevcut içerik ve bağlantılar, `generateMetadata`, canonical/hreflang, JSON-LD, `generateStaticParams`, kalıcı anchor'lar
(`#faq-{id}` vb.), 3 dil, tek `<h1>`. SSS cevapları native `<details>` içinde, kapalıyken de DOM'da (koşullu render yasak).
Rota dosyasında yalnız render edilen görünüm değişir; metadata ve JSON-LD yerinde kalır.

## Dosya kuralları
- Yalnız görevinde sayılan dosyalara yaz. Aynı çalışma kopyasında başka agent'lar paralel çalışıyor: tanımadığın değişikliği
  geri alma, düzeltme, taşıma. **Git komutu çalıştırma. Paket kurma. `pnpm build` çalıştırma, `.next` silme, process öldürme.**
- **Salt okunur:** `src/components/home-v2/runtime/**`, `shell.tsx`, `inner.css`, `sections.tsx`, `chrome.tsx`, `home-v2*.css`,
  `project-v2.css`, `not-on-v2.tsx`, `src/i18n/**`, `src/messages/{tr,en,ru}.json`, `src/messages/v2/inner/**`, `src/lib/**`.
  Orada eksik ya da hata varsa kendi dosyanda çöz; çözülemiyorsa raporda "ana oturuma" diye yaz. `ENGINE_PAGES` kaydın hazır.
- Bileşen: `src/components/home-v2/inner/<görevdeki ad>.tsx`; stil: `inner/<ad>.css` (kendi bileşeninden import, seçiciler `.hv2` altında
  ve `inner-<ad>-` önekli). İstemci bileşeni yalnız gerekince.
- Yeni metin: yalnız sana verilen paket `src/messages/v2/<paket>/{tr,en,ru}.json` (namespace `v2` + paket adının baş harfi büyük,
  ör. `innerWork` → `v2InnerWork`). Önce mevcut anahtarları kullan (ana messages'ta içerik zaten var). Türkçe karakterler doğru;
  en/ru gerçek çeviri; metin sade, ziyaretçinin gözünden. Üç dosyada aynı anahtarlar (yoksa `pnpm content:check` düşer).
- Rota `NAMESPACES` listesinde en az `common`, `homeV2`, `v2Inner` + istemci bileşenlerinin okuduğu namespace'ler olmalı.
- Kullanılmaz hâle gelen eski dosyaları silme; raporda listele.

## Motor notları
- Runtime DOM'u sınıf ve `data-*` ile bulur; kaydırmayı kendisi yönetir (Lenis yok, `data-lenis-prevent` gerekmez). Bölümlerin
  `id`, `data-scroll-buffer`, `data-nav-compact`, `data-reveal`, `data-surface-*` kullanımını örneklerden aynen al.
- Uzun içerikte (yazı gövdesi, tablo, form) sayfanın footer'a kadar kaydığını, `#anchor` bağlantılarının doğru yere gittiğini,
  form alanlarına yazılabildiğini, `<details>` açılınca yüksekliğin güncellendiğini gerçekten dene.
- Sayfa değişiminde hızlı geçiş (siyaha karar, üçgenlerle açıl) hazır; ek iş gerekmez. Site içi linkler düz `<a href>` (örneklerdeki gibi).

## Çalışma ortamı
- Dev server `http://localhost:3000` açık ve ortak. Başka agent'ın yarım dosyası derlemeyi geçici bozabilir; bir dakika sonra yeniden dene.
- Tarayıcı: chrome-devtools MCP (ToolSearch ile yükle). `new_page` ile `isolatedContext: "<paket>"` aç, dönen `pageId`'yi her çağrıda
  ver, başka sayfalara dokunma, bitince kendi sayfanı kapat. Boyut `emulate` ile. Ekran görüntüleri:
  `piton-plans/site-v2/shots/<paket>/` (jpeg, kalite ~55).
- Arkada süreç ya da bekleme döngüsü bırakma. Skill'ler soru sormanı isterse sorma: yön onaylı, makul kararı ver, raporda yaz.

## Kabul
1. 1440×900 ve 390×844: ekran görüntülerine gerçekten bak (ilk ekran + kaydırılmış en az 3 nokta + footer). tr tam; en ve ru en az
   birer sayfa (uzun Rusça başlık taşmamalı). Örnek sayfalarla yan yana kıyasla.
2. Yatay taşma yok, console'da hata yok, başka motorlu sayfadan linkle gelince ve geri tuşunda sayfa düzgün açılıyor.
3. Klavye odağı görünür, dokunma hedefleri ≥ 44 px, `prefers-reduced-motion`'da içerik eksiksiz okunur.
4. Eksik veri durumları (görüntüsü, vaka çalışması, fiyat bandı olmayan kayıt) tasarlanmış görünür.
5. `pnpm typecheck`, `npx eslint <kendi dosyaların>`, `pnpm content:check` temiz.

## Rapor (kısa, Türkçe)
Ne yapıldı; dosyalar; neyi nasıl doğruladın; doğrulamadıkların; bilinen zayıflıklar; kullanılmaz kalan eski dosyalar; ana oturuma notlar.
Emin olmadığın şeyi doğrulanmış gibi yazma.
