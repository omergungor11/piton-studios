# site-v2 iç sayfalar: tasarım ve iş paketleri

> **Geçersiz (2026-12-18):** Bu plandaki hafif iç sayfalar reddedildi. Geçerli yön `plan.md` karar tablosunda: iç sayfalar anasayfa motorunu kullanır.

Durum: **onaylandı** (2026-12-17): proje detayı = üç fikir birlikte, Hakkımızda = iki fikir birlikte, gerçek rotalar branch üzerinde dönüştürülür. 404 = "Karanlıkta ara", sitenin siyah ve küreli dilinde; merceğin içinde 404 rakamlarının arkasından projeler akar (`404-secilen.html`). Mock'lar: `ic-sayfalar.html`. Referans: apekon.com/apekon-studio
(hero cümlesi → beyaz özet → sayaçlı adımlar → tek mesajlı bölüm → iletişim + sonraki ürün → footer).

**Amaç:** Tüm iç sayfalar seçilen anasayfayla aynı dili konuşsun; proje detayı ve Hakkımızda özgün olsun.
**Değişmez:** URL'ler, içerik, 3 dil, metadata, JSON-LD, SSS'nin kapalıyken DOM'da durması, `content:check`.
**Yapılmaz:** referans sayfanın birebir kopyası; uydurma rakam, yorum, müşteri; yeni paket (ana oturum kurar).

## Yaklaşımlar
1. **Gerçek rotaları `site-v2` branch'inde dönüştür (öneri).** Tek kod yolu; canlı site main'de kaldığı için etkilenmez.
2. `/v2/...` altında ikinci bir site kur. Yan yana karşılaştırılır ama ~25 rota iki kez bakılır, sonra yine taşınır.

## Teknik karar
İç sayfalar anasayfanın 16 bin satırlık tipsiz runtime'ını **yüklemez**. Ortak kabuk ve parçalar temiz, tipli React
olarak yazılır; sitenin mevcut Lenis'i kullanılır. Anasayfa runtime'ı yalnız anasayfada kalır.

## Paketler

| # | Paket | Dosya sahipliği | Model | Bağımlı |
|---|---|---|---|---|
| 0 | Temel: token'lar, fontlar (Kiril dahil), header/menü/footer/alt bar, yüzey geçişi, sayaçlı liste, yığın kart, başlık reveal, mercek | `src/components/v2/**`, `src/styles/v2/**`, layout, `page-shell`, `site-footer` | opus | — |
| 1 | Proje detayı | `projects/[slug]`, `project-detail` | opus | 0 |
| 2 | Tüm projeler (akan vitrin + dizin) | `projects/` | sonnet | 0 |
| 3 | Hizmetler listesi + hizmet detayı | `services/**`, `service-detail`, `service-visuals` paleti | sonnet | 0 |
| 4 | Hakkımızda + 404 | `about/`, `not-found`, `components/about` | opus | 0 |
| 5 | Blog listesi, yazı, etiket + hukuki sayfalar | `blog/**`, `blog-visuals` paleti, `legal-page` | sonnet | 0 |
| 6 | Fiyatlar, SSS, iletişim, süreç, sektör/çözüm/şehir | ilgili rotalar, `landing-view` | sonnet | 0 |
| 7 | Entegrasyon: anasayfa geçişi, eski kodun temizliği, `isReady`/`domElement` hataları, Lighthouse | geneli | ana oturum | 1–6 |

## Agent kuralları
- Güncel kurallar: `agent-brief.md`. Yalnız kendi dosyaları; git yok, paket yok. Yeni metinler `src/messages/v2/<paket>/{tr,en,ru}.json`.
- Skill'ler: hepsi `frontend-design:frontend-design`; 0/1/4 ayrıca `animate` ve `emil-design-eng`; bitişte `impeccable` ile critique.
- Kabul: 1440×900 ve 390×844 ekran görüntüsü (3 dil), konsol temiz, klavye odağı görünür, `prefers-reduced-motion`
  çalışır, ekran görüntüsü olmayan 13 proje için düzgün boş durum, `typecheck` + `lint` temiz.
- Arkada süreç ya da bekleme döngüsü bırakılmaz.
