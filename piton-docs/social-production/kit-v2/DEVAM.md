# Sosyal kit v2 · devam notu (2026-12-20)

Yeni oturum buradan devam eder. Branch `site-v2`, son commit için `git log`, **push yok** (onaysız yapılmaz).

## Şu anki durum

Profil ızgarası 17 satır (her satır 3 kare, 1080×1350). Önizleme: `kapak/blok.html` (ızgara), `kapak/ic.html` (kapak + iç kareler).

| # | Satır | Tür | Durum |
|---|---|---|---|
| 00 | Proje duvarı (galeri) | net ekranlar, logosuz, yazısız | onaylı |
| 01 | Karar | konu | onaylı |
| 02 | Radyo Juke | proje | onaylı |
| 03 | Vaka | konu | onaylı |
| 04 | Stüdyo (şapkalı figür) | konu | onaylı |
| 05 | Alp Sigorta | proje | onaylı |
| 06 | Arama | konu | onaylı |
| 07 | Fiyat | konu | onaylı |
| 08 | Nexos | proje | onaylı |
| 09 | Müşteri yolu | konu | onaylı |
| 10 | Horizonte (konsept) | proje | gözden geçirildi, onay bekliyor |
| 11 | WhatsApp | konu | gözden geçirildi, onay bekliyor |
| 12 | Reklam | konu | gözden geçirildi, onay bekliyor |
| 13 | Ambalaj Cini | proje | gözden geçirildi, onay bekliyor |
| 14 | Harita | konu | gözden geçirildi, onay bekliyor |
| 15 | Hız | konu | gözden geçirildi, onay bekliyor |
| 16 | Futurist (konsept) | proje | gözden geçirildi, onay bekliyor |

İç kareler: 30 konu gönderisi × 2 kare = 60 kare, tek dosyadan (`kapak/ic-kareler.html`). İlk 18 gönderinin dili ikinci yazımda kabul gördü ("bunlar güzel oldu"); yeni 12 gönderi aynı kalıpta ama henüz bakılmadı.

## Gözden geçirme (2026-12-20, ikinci oturum)

İki sonnet ajanı (içerik, tasarım) satır 10–16'yı inceledi; bulgular ana oturumda uygulandı. Ömer'in kararları (AskUserQuestion): Reklam satırının yeni yönü tutuyor, devam; Reklam görselinde Alp Sigorta adı ve ekranı kalsın; Hız satırının sağ karesi dil yerine hız olsun.

Yapılanlar:
- **Reklam (09-2, 09-3):** baştan çizildi. Gerçek ekranla üç adım (reklam kartı, Alp Sigorta sitesi, "Telefon çaldı") ve açık renkli fiş (bütçe + yönetim ücreti).
- **Harita (10-2, 10-3):** açık renkli harita + işletme kartı; `.k043` kopyası yerine kendi profil kartı (`.k103 .prof`).
- **Hız (11-2, 11-3):** gerçek iPhone mockup'ları; 11-3 artık `11-3-dene` ("Kendi sitenizi şimdi deneyin"). Dil konusu satırdan çıktı, ileride ayrı satır olabilir.
- **WhatsApp (08-2):** balon yazısı büyüdü.
- **Zemin:** Ambalaj Cini `205 80% 42%` (site mavisi), Horizonte `196 60% 40%`.
- **Metin:** 12 gönderinin iç kareleri ve kapak alt yazıları; kaynaksız "çoğu zaman" ifadeleri, kapağı tekrar eden listeler ve soyut kapanış başlıkları değişti. Proje satırlarında konsept olduğu cümlede yazıyor.

Bu sürüm Ömer'e gösterildi ama satır satır onayı henüz gelmedi (yalnız Reklam yönü onaylı).

Açık kalanlar:
- Horizonte telefon ekranı (hero yok, yalnız "Villas / Residences") ve laptopta kırpık başlık: yeni ekran çekimi gerek (`ekran/horizonte[-m].webp`).
- `.k083` hazır cevaplar hâlâ `.k043` kutu listesi kalıbında.
- Kapanış kareleri hâlâ tek kalıp (başlık + cümle + küre + iletişim); metinler ayrıştı, düzen aynı.
- Story sürümleri (`*-story.png`) yeni görsellerle kontrol edilmedi.

## Dosyalar

- `kapak/satirlar.html` · ızgara. `ROWS` (konu satırı metinleri), blok modunda `ORDER` + `BG` (satır sırası ve zemin türü), `layer()` zemin taşması.
- `kapak/kapaklar.html` · kapak görselleri (`.post[data-id]` içindeki `.vis`); satirlar bunları `data-id` ile çeker.
- `kapak/ic-kareler.html` · iç kareler; içerik `POSTS` dizisinde, üç kalıp: `L` liste, `T` iki seçenek, `S` kapanış.
- `satir-02/proje-uclu.html` · proje satırları (`P` dizisi); `?seffaf=1` zeminsiz.
- `satir-02/galeri.html` · proje duvarı; `?h=1350` ızgara sürümü, `?h=ek` alttaki satıra taşan devam.

Render sırası (kit-v2 içinden):
```
node satir-02/proje-uclu-render.mjs
node kapak/render.mjs "../satir-02/proje-uclu.html?seffaf=1"
node kapak/render.mjs "../satir-02/galeri.html?h=1350"
node kapak/render.mjs "../satir-02/galeri.html?h=ek"   # sonra: ffmpeg -i kapak/out/galeri-uzun.png -vf crop=3240:450:0:1350 kapak/out/galeri-ek.png
node kapak/render.mjs                    # kapaklar
node kapak/render.mjs satirlar.html
node kapak/render.mjs "satirlar.html?z=blok"   # → kapak/out/grup-satir-01..16.png
node kapak/render.mjs ic-kareler.html          # → kapak/out/ic-<id>-2|3.png
```
`kapak/out/` gitignore'da; çıktılar yalnız bu makinede.

## Kurallar (bu oturumda netleşenler)

- **Dil:** esnafla konuşur gibi. Teknik terim yok (Next.js, WordPress, Shopify, PWA, native, GEO, SEO, entegrasyon). Slogan gibi soyut başlık yok. Soru cümlesi, gündelik kelime, somut örnek.
- **Kapak düzeni:** sayaç ve alt bilgi yok; logo yalnız sol karede; görsel karelerde alt yazı cam kutuda; proje mockup'larında "Mobil/Masaüstü" etiketi yok.
- **Zemin:** satır türüne göre; erime tam satır sınırında başlar; satırlar taşan öğeyle bağlanır.
- **Kullanılmayanlar:** Aydın Transfer; Kıbrıs Lefkoşa Taksi proje satırı; gerçek yüz ya da başka marka logosu taşıyan konseptler (Jefferson, Coffi, Blue, Maurice); yarım kalmış (dağılan) logo görseli; başka markanın arayüzü/logosu (ChatGPT, Google).
- **Konsept işler** "Konsept çalışma" etiketiyle gider; galeri duvarında etiket yok, gönderi açıklamasında belirtilecek.
- **Uydurma yok:** rakam, müşteri, sonuç. Fiyatlar sitedeki fiyat sayfasından.
- Kit `src/`'ye dokunmaz. Commit'te Claude attribution yok. `git add -A` yok; `next-env.d.ts` bizim değil.

## Ömer'in doğrulaması bekleyen cümleler

- "Birkaç günde açılır." (hazır site)
- "Bir saat ayırın, ücreti yok."
- "Her hafta gelinen yeri görürsünüz." / "Siz beğenmeden yapımına başlamayız."
- "FurCRM … deneyip görebilirsiniz."
- "Büyük işlerde ortaklarımızla çalışıyoruz."
- "Piton'da yönetim ücreti aylık 10.000 ₺."
- "Yeni site şart olmayabilir. Bazen fotoğrafları küçültmek, gereksizleri atmak yetiyor."
- Reklam kartındaki örnek metin: "Alp Sigorta · Bilecik / Kasko, trafik ve konut sigortası."

## Açık kalan diğer işler

- Story'ler ve reel açılışları eski sürümde.
- Sitedeki "Teklifi veren, tasarlayan ve kodu yazan aynı kişi." cümlesi (kit dışı, dokunulmadı).
- `satir-02/uclu.html` içinde Aydın Transfer duruyor (kullanılmayan eski deneme).
- Eski iç kare dosyaları (`satir-0X/posts/*.html`) artık kullanılmıyor; silinmedi.
