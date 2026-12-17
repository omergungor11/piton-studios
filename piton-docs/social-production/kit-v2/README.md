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
- Üç yön ilk ekran taslağı olarak duruyor (`vitrin`, `kadraj`, `parca`); her biri `cover` + `project`.
- **Yön kararı (2026-12-17): A + B karma.** Proje gönderileri `vitrin`, carousel kapakları ve reklamlar `kadraj`.
  `parca` elendi; dosyası karşılaştırma kaydı olarak duruyor.
- Bekleyen: karma yönde `points`, `statement`, `offer`, `cta` şablonları; site-v2 renk/font tokenları;
  video (reel) şablonu eski `render-ai-entegrasyon-ad.cjs` hattından taşınacak.
