# site-v2 sayfa agent'ları: ortak brief

Sırayla oku: bu dosya → `kit.md` (parçalar, token'lar, kurallar) → `ic-sayfalar-plan.md` → `ic-sayfalar.html` içinde kendi sayfanın mock'u
(görsel doğruluk kaynağı) → dönüştüreceğin mevcut dosyalar. Anasayfa dili: `/tr/v2` (dev). Canlı parçalar: `/tr/v2-kit`.

## Hedef
Sayfan, seçilen anasayfayla aynı siteden çıkmış görünmeli: siyah/açık tam genişlik yüzeyler, büyük Outfit 400 başlık, az öğe, bol boşluk.
Eski kırmızı vurgulu başlıklar, cam kartlar, aurora, `.page-main` kalıntıları kalmaz. `<PageShell bare>` kullan.
Müşteri ticari ve modern site görünümü ister; şablon hissi (her bölümde aynı kart ızgarası, her başlıkta etiket) reddedilir.

## Değişmez
URL'ler, mevcut içerik ve bağlantılar, metadata/canonical/hreflang, JSON-LD, kalıcı anchor'lar, 3 dil, SSS cevaplarının kapalıyken DOM'da durması.
Uydurma rakam, müşteri, yorum, ofis yok. Kod ifadesi (dosya yolu, fonksiyon adı) görünür metne girmez.

## Dosya kuralları
- Yalnız görevinde sana verilen dosyalara yaz. Başka agent'lar aynı çalışma kopyasında paralel çalışıyor: tanımadığın değişiklikleri
  geri alma, düzeltme, taşıma. **Git komutu çalıştırma** (salt okunur olanlar dahil gerekmez). Paket kurma.
- `src/components/v2/**`, `src/styles/v2/{tokens,base,shell,kit}.css`, `globals.css`, `messages/{tr,en,ru}.json`, `page-shell.tsx`, layout: salt okunur.
  Kit'te eksik ya da hatalı bir şey varsa kendi dosyanda çöz ve raporda yaz.
- Stil: `src/styles/v2/pages/<paket>.css`; kendi bileşeninden import et, bütün seçiciler `.v2` altında ve paket önekli (`.v2-<paket>-…`).
- Yeni bileşenler: `src/components/v2-<paket>/`.
- Yeni metin: yalnız `src/messages/v2/<paket>/{tr,en,ru}.json`. Namespace `v2` + baş harfi büyük paket adı (`project` → `v2Project`).
  İstemci bileşeni okuyacaksa sayfanın `NAMESPACES` listesine ekle. Önce mevcut anahtarları kullan. Türkçe karakterler doğru yazılır;
  en/ru gerçek çeviri olur. Metin sade, ziyaretçinin gözünden, abartısız.
- Artık kullanılmayan eski dosyaları silme; raporda listele.

## Skill'ler
Başlamadan `frontend-design:frontend-design` skill'ini yükle (opus agent'lar ayrıca `animate` ve `emil-design-eng`). Bitirince `impeccable` ile
kendi sayfanı critique et ve önemli bulguları düzelt. Skill'in genel tavsiyesi bu brief'le çelişirse brief geçerli.
Skill'ler soru sormanı isterse sorma: yön onaylı, makul kararı ver ve raporda yaz.

## Çalışma ortamı
- Dev server `http://localhost:3000` açık ve ortak: ikinci server açma, `pnpm build` çalıştırma, `.next` silme, process öldürme.
  Başka agent'ın yarım dosyası derlemeyi geçici bozabilir; bir dakika bekleyip yeniden dene.
- Tarayıcı: chrome-devtools MCP. `new_page` ile `isolatedContext: "<paket>"` aç, dönen `pageId`'yi **her** çağrıda ver, başka sayfalara dokunma.
  Boyutu `emulate` ile kendi sayfanda ayarla. Ekran görüntüsü repo içine: `piton-plans/site-v2/shots/<paket>/` (jpeg, kalite ~55).
- Arkada süreç ya da bekleme döngüsü bırakma.

## Kabul
1. 1440×900 ve 390×844: ekran görüntülerine gerçekten bak; tr tam, en ve ru en az birer sayfa (uzun Rusça başlıklar taşmamalı).
2. Yatay taşma yok, console'da hata yok, sayfa yenilemeden gezinme çalışıyor.
3. Klavye odağı görünür; hareket azaltma tercihinde içerik eksiksiz ve okunur; dokunma hedefleri en az 44 px.
4. Eksik veri durumları (ekran görüntüsü olmayan projeler vb.) tasarlanmış görünür.
5. Kendi dosyalarında `pnpm typecheck`, `npx eslint <dosyaların>` temiz; `pnpm content:check` 0 sorun.

## Rapor (kısa)
Ne yapıldı, hangi dosyalar, neyi nasıl doğruladın, doğrulamadıkların, bilinen zayıflıklar, artık kullanılmayan dosyalar, kit için öneriler.
Emin olmadığın bir şeyi doğrulanmış gibi yazma.
