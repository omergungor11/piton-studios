# Sosyal kit v2 · devam notu (2026-12-20)

Yeni oturum buradan devam eder. Branch `site-v2`, son commit `0a888bb`, **push yok** (onaysız yapılmaz).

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
| 10 | Horizonte (konsept) | proje | **yeni, gözden geçirilecek** |
| 11 | WhatsApp | konu | **yeni, gözden geçirilecek** |
| 12 | Reklam | konu | **yeni, gözden geçirilecek** |
| 13 | Ambalaj Cini | proje | **yeni, gözden geçirilecek** |
| 14 | Harita | konu | **yeni, gözden geçirilecek** |
| 15 | Hız | konu | **yeni, gözden geçirilecek** |
| 16 | Futurist (konsept) | proje | **yeni, gözden geçirilecek** |

İç kareler: 30 konu gönderisi × 2 kare = 60 kare, tek dosyadan (`kapak/ic-kareler.html`). İlk 18 gönderinin dili ikinci yazımda kabul gördü ("bunlar güzel oldu"); yeni 12 gönderi aynı kalıpta ama henüz bakılmadı.

## Sıradaki iş (Ömer'in isteği)

> "yeni postlar içerik ve tasarım olarak geride kaldı, alanla ilgili ajanları çalıştır bir üstünden geçsinler, bana html olarak fikrimi sorabilirsin"

Kapsam: satır 10–16 ve onların iç kareleri (08-x, 09-x, 10-x, 11-x). Onaylı satırlara (00–09) dokunma.

Önerilen akış:
1. İki bağımsız inceleme ajanı (model: **sonnet**; fable yok), yalnız okuma + rapor, dosya yazmaz, git çalıştırmaz:
   - **İçerik:** yeni 4 konu satırının kapak ve iç kare metinleri. Ölçüt aşağıdaki dil kuralları; onaylı satırlar (özellikle Karar, Fiyat, Müşteri yolu) seviye çıtası. Uydurma iddia avı.
   - **Tasarım:** yeni 8 kapak görseli (`kapaklar.html` içinde `.k082 .k083 .k092 .k093 .k102 .k103 .k112 .k113`) ve 3 proje satırı. Onaylı görsellerle (01-2, 03-x, 04-2 sohbet, 07-x) kıyas: doluluk, ölçek, gerçekçilik, boşluk. Render çıktıları `kapak/out/grup-satir-10..16.png`.
2. Bulguları ana oturumda uygula, render et, kendi gözünle kontrol et.
3. Karar gereken yerlerde (ör. bir görselin iki alternatifi) statik HTML karşılaştırma sayfası üret, `open` ile aç, AskUserQuestion ile seçtir.

Bilinen eksikler (ajan bulmadan önce de belli):
- Yeni konu görselleri karenin üst yarısında toplanıyor; alt yazıyla arada boşluk var (WhatsApp sohbeti, hazır cevaplar, reklam kartı).
- Görseller onaylı olanlara göre küçük ve "iskelet" ağırlıklı; gerçek ekran/cihaz yok.
- Ambalaj Cini zemin rengi kraft tonu (`28 85% 44%`) benim seçimim, onay yok.
- Kapanış kareleri hepsi aynı kalıp (başlık + cümle + küre + iletişim); 30 kez tekrar ediyor.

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
- "Bizde yönetim ücreti aylık 10.000 ₺."
- "Bizim sitemiz üç dilde."

## Açık kalan diğer işler

- Story'ler ve reel açılışları eski sürümde.
- Sitedeki "Teklifi veren, tasarlayan ve kodu yazan aynı kişi." cümlesi (kit dışı, dokunulmadı).
- `satir-02/uclu.html` içinde Aydın Transfer duruyor (kullanılmayan eski deneme).
- Eski iç kare dosyaları (`satir-0X/posts/*.html`) artık kullanılmıyor; silinmedi.
