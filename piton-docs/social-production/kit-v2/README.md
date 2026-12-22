# Piton sosyal medya kiti v2

Facebook / Instagram gönderileri için şablon sistemi ve render hattı. Sitenin parçası değil;
kendi `package.json`'u var, `src/`'ye dokunmaz. Görseller sitenin `public/assets/`'inden salt okunur alınır.

Görsel özet (denetim, format şeması, yön karşılaştırması): `index.html`'i tarayıcıda açın.

## Kurulum ve kullanım

```bash
cd piton-docs/social-production/kit-v2
pnpm install --ignore-workspace          # yalnız playwright-core; sistemdeki Chrome kullanılır
node render.mjs posts/ornek-proje.json   # gönderinin yerleşimi × formatları
node render.mjs --all-layouts            # tüm gönderiler × tüm yönler
node render.mjs rows/satir-01.json       # satırın 3 gönderisi + satır önizlemesi (out/satir-01/index.html)
node render.mjs --serve                  # canlı önizleme (&guides=1 güvenli alanı çizer)
```

Çıktı `out/<id>/<yerleşim>/<format>/NN.png|jpg`, `report.json` ve `out/<id>/index.html` temas sayfası
(3:4 profil ızgarası kırpma önizlemesiyle). `out/` gitignore'lu. Kontrol hatası varsa çıkış kodu 1.

## Yapı

| Yol | Ne |
|---|---|
| `runtime/formats.js` | Tek format kaynağı: boyutlar, güvenli alanlar, font alt sınırları, kontrast eşikleri |
| `runtime/checks.js` | Font, kontrast, güvenli alan, taşma, örtüşme, görsel üstünde metin, yüklenmeyen görsel |
| `runtime/kit.js` + `kit.html` + `base.css` | Gönderi JSON'unu yerleşimle birleştiren tarayıcı runtime'ı; tip rolleri |
| `tokens/<tema>.css` | Renk, font, köşe. Şimdilik `neutral.css` (geçici); site-v2'den sonra yenisi |
| `layouts/<yön>.js|css` | Yerleşim paketi: şablon adı → HTML fonksiyonu (`cover`, `project`…) |
| `posts/*.json` | Gönderi verisi: şablon, metin (`*vurgu*`), görseller, formatlar, gönderi metni, alt metin |

## Satırlar (3'lü yayın)

Gönderiler profilde 3'lü satırlar hâlinde paylaşılır; her satır bir hikâye anlatır (ör. Sorun → Yöntem → Kanıt).
`rows/<satır>.json` gönderileri **profil sırasıyla** (soldan sağa) listeler; yükleme sırası tersidir (sağdan sola, 5 dk arayla).
Her gönderi JSON'u `row: { name, index, of, label }` taşır: kapağın üst şeridinde bölüm etiketi (`SORUN · 1/3`) çıkar,
iç sayfalarda sayfa sayacı. Kapaklar ritim için farklı teknikle kurulur (yazı `statement` · kadraj `cover` · cihaz `project`).
Satırlar arası kesintisiz kompozisyon yok: her gönderi tek başına da okunur.

## Video (`video/`)

Reel/story videoları aynı token ve yön diliyle (vitrin + kadraj), kare kare render edilir (30 fps, h264, ffmpeg).

```bash
node video/render-video.mjs video/posts/nexos-proje-reel.json            # gönderideki tüm formatlar
node video/render-video.mjs video/posts/x.json --format story --limit 2 --fps 10   # kısa deneme
node video/render-video.mjs video/posts/x.json --shot 1,4.5              # yalnız bu saniyelerin kareleri
```

Şablonlar: `proje-reel` (cihaz vitrini, ~12 sn), `kanca-reel` (tam kadraj + kinetik başlık, ~10 sn),
`teklif-reklam` (story + feed45, ~12 sn). Başlık oturunca, ortada ve son karede `checkFrame` koşar; hata varsa video
üretilmez. Çıktı `video/out/<id>/` (gitignore'lu), önizleme `video/index.html`. Video sessiz; müzik katmanı yok.
Eski `scripts/render-ai-entegrasyon-ad.cjs` hattının yerini alır.

## Kurallar

- Her metin öğesi `data-role` taşır: `display | title | lead | body | card | micro`. Rol yoksa uyarı.
- Ana format `feed45` (1080×1350): Meta planlayıcısı feed'de en fazla 4:5 kabul eder. Metin, profil ızgarasının
  3:4 kırpmasının içinde kalır (yanlardan 98 px).
- Story/Reel: metin üst 270, alt 672, yan 65 px dışında kalmaz. Görseller alt arayüz bölgesine taşabilir.
- Görsel üstündeki metin kapsayıcısı `data-over-media` ve `data-scrim` (arkadaki en açık ton, hex ya da token adı) taşır.
  `data-scrim` gerçeği yazmalı: kontrast bu değerle ölçülür.
- Yerleşimler renk/font yazmaz, yalnız token değişkenlerini kullanır (cihaz çerçevesi gibi nesne renkleri hariç).
- Cihaz çerçevesi görselleri (Apple Design Resources) lisanslıdır, repoya konmaz; v2 cihazları CSS ile çizer.

## Durum (2026-12-17)

- Stilden bağımsız katman hazır: formatlar, runtime, kontroller, render hattı.
- **Yön: A + B karma** (`layouts/piton.*`, varsayılan yerleşim). `project` ve `offer` cihaz vitrini, `cover` tam kadraj,
  `points` ve `cta` vitrin sahnesi. `vitrin.*` ve `kadraj.*` karmanın parçaları olarak duruyor.
- Bento yönü ("arayüz parçaları") kaldırıldı. Ömer'in notu: o yön kendisi için özel yazılmış içerikle güzel olabilir;
  gerekirse git geçmişinde (`319e5c8`, `layouts/parca.*`).
- Örnekler: `posts/ornek-carousel.json` (4 sayfa), `posts/ornek-proje.json`, `posts/ornek-reklam.json` (feed, story, kare).
- Video şablonları ve ilk 4 video hazır (`video/`).
- Bekleyen: site-v2 renk/font tokenları; ortak statik sunucu (`render.mjs` ve `video/render-video.mjs` aynı kodu tekrarlıyor).
