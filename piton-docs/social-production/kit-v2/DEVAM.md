# Sosyal kit v2 · devam notu (2026-12-20)

Yeni oturum buradan devam eder. Branch `site-v2`, son commit için `git log`, **push yok** (onaysız yapılmaz).

## Şu anki durum

Profil ızgarası 22 satır (her satır 3 kare, 1080×1350). Önizleme: `kapak/blok.html` (ızgara), `kapak/ic.html` (kapak + iç kareler).

| # | Satır | Tür | Durum |
|---|---|---|---|
| 00 | Proje duvarı (galeri) | net ekranlar, logosuz, yazısız | onaylı |
| 01 | Karar | konu | onaylı |
| 02 | Karga (2026-12-20: Radyo Juke'un yerine, Ömer kırmızı satır istedi; zemin `12 92% 50%`) | proje | onay bekliyor |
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

## Proje videoları (2026-12-20, Ömer'in fikri)

İstenen: **ızgaradaki proje gönderisinin aynısı, yalnız telefon ve laptop ekranında video** ("düz fotoğraf olmasın, sadece mockupta video olacak"). Yazı, zemin, cihazın yeri değişmez; cihaza ayrıca hareket verilmez.
İlk denemede ayrı bir düzen kurup başlık ve yazı eklemiştim (`hareket/proje.html`); kaydın kendisi beğenildi ama düzen istenen değildi. O dosya kullanılmıyor.

Hazır olanlar (her biri ~17 sn, 1080×1350, sessiz), `hareket/out/`: `gonderi-karga-mobil.mp4`, `gonderi-karga-masaustu.mp4`, `gonderi-horizonte-mobil.mp4`, `gonderi-horizonte-masaustu.mp4`, `gonderi-futurist-mobil.mp4`, `gonderi-futurist-masaustu.mp4`. Ömer'in bu sürüme bakışı bekleniyor.

Nasıl üretilir (kit-v2 içinden, `<ad>` = proje slug'ı):
```
node hareket/site-kayit.mjs <ad>            # masaüstü gezisi → hareket/out/kayit-<ad>.mp4
node hareket/site-kayit.mjs <ad> --mobil    # mobil gezisi   → hareket/out/kayit-<ad>-m.mp4
ffmpeg -y -i hareket/out/kayit-<ad>.mp4   -vf fps=30 -q:v 3 hareket/out/kare-<ad>/%04d.jpg      # çıkan kare sayısı = n
ffmpeg -y -i hareket/out/kayit-<ad>-m.mp4 -vf fps=30 -q:v 2 hareket/out/kare-<ad>-m/%04d.jpg
node sahne-video.mjs "hareket/proje-kare.html?ad=<ad>&k=m&n=<n>" --w 1080 --h 1350   # telefon karesi
node sahne-video.mjs "hareket/proje-kare.html?ad=<ad>&k=d&n=<n>" --w 1080 --h 1350   # laptop karesi
```
Çıktı adı adresle birlikte gelir (`proje-kare.html?ad=…-1080x1350.mp4`); `gonderi-<ad>-mobil|masaustu.mp4` diye yeniden adlandır.

- `proje-kare.html` zemini `kapak/out/grup-satir-NN.png` içinden keser (satır numarası dosyadaki `SATIR` haritasında); önce ızgara render'ı güncel olmalı. Yeni proje eklerken haritaya satırını yaz.
- Senaryo her site için ayrı: `hareket/senaryo/<ad>.mjs` (fareyi gezdir, tıkla, kaydır; çerez bildirimini gizle). Kaydırma mesafesi sayfa boyuna göre ayarlanır.
- Kayıt GPU açık Chrome'la alınır; GPU'suz kayıtta WebGL siteler 20 kat yavaş kalıyor ve efektler bozuluyor.
- MacBook ekran kutusu 16:10'dan dik (≈1,47): masaüstü kayıt 1440×980. **Kapaklardaki durağan ekranlar 1440×810 olduğu için yanlardan kırpılıyor** (Horizonte'deki kesik başlık); düzeltmek için ekranların 1440×980 yeniden çekilmesi gerek.
- Mobil kayıt 500×1081 pencerede, sayfa 0,9 ölçekle çizilip 450×972'ye kırpılır (ekran yayını başsız pencerede ~994 px'ten yüksek kare vermiyor; telefon öykünmesi kareyi bozuyor).

**Yeni satırlar (2026-12-21, onay bekliyor).** Izgaranın sonu: Futurist (16) → Instagram (17, `ROWS` no 12) → Jefferson (18, mor `262 70% 46%`) → Randevu (19, no 13) → Eski site (20, no 14) → Grail (21, lila `285 70% 62%`, markası kurgusal Offpath). Ömer art arda portfolyo satırı istemiyor: iki proje satırının arasına en az bir, tercihen iki konu satırı girer. Yeni satır eklerken dokunulan yerler: `kapaklar.html` (iki görsel) + `satirlar.html` (`ROWS`, `ORDER`, `BG`) + `ic-kareler.html` + `ic.html` + `blok.html` + `hareket/proje-kare.html` içindeki `SATIR` haritası (proje satır numaraları kayar; üst satırın zemini alta taştığı için o projelerin videoları yeniden render edilir). İki sonnet ajanı inceledi (metin + görsel), bulgular uygulandı: Instagram tablosu adil hâle getirildi (Instagram'ın da güçlü olduğu satır var), Randevu orta karesi WhatsApp satırını tekrar etmesin diye çakışma derdine çevrildi, "yenilemek" yerine "güncellemek / baştan yapmak" ayrımı, küçük etiketler 26 px'e çıkarıldı. Uygulanmayan bulgu: yeni görsellerin tek başına sürümlerinde (`-s1`) zemin düz siyah, eski satırlarda bulanık proje duvarı var; bakılmadı. Açık soru: Jefferson ekranlarında gerçek bir sporcunun yüzü ve adı var; Ömer'e soruldu, cevap bekleniyor.

Videolar `kapak/blok.html` önizlemesine yerleştirildi (2026-12-21, Ömer onayladı): Karga, Horizonte, Futurist, Jefferson ve Grail satırlarında telefon ve laptop karesi sayfada oynar. Video dosyaları repoda değil; yoksa o kareler durağan görünür.

Sıradaki: diğer proje satırları (Alp Sigorta, Nexos, Ambalaj Cini), sol yazı karesinin durağan kalıp kalmayacağı, ses ve konu kapaklarına hareket (Ömer "her yerde motion kullanabiliriz" dedi).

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
node kapak/render.mjs "satirlar.html?z=blok"   # → kapak/out/grup-satir-00..21.png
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
