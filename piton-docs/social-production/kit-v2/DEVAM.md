# Sosyal kit v2 · devam notu (2026-12-20)

Yeni oturum buradan devam eder. Branch `site-v2`, son commit için `git log`, **push yok** (onaysız yapılmaz).

## Şu anki durum

Profil ızgarası 24 satır (her satır 3 kare, 1080×1350). Aşağıdaki tablo ESKİ numaralarla; satır 04'e Online satış, 21'e FurCRM girdi, güncel sıra dosyanın sonunda ve `satirlar.html` `ORDER`'da. Önizleme: `kapak/blok.html` (ızgara), `kapak/ic.html` (kapak + iç kareler).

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
node kapak/render.mjs "satirlar.html?z=blok"   # → kapak/out/grup-satir-00..23.png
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

## Yeni konu satırı adayları (2026-12-21, onay bekliyor, ızgaraya EKLENMEDİ)
Dört konu için ajanlarla üç tur çalışıldı (8 aday → Ömer 4'ünü seçti → geliştirme → metin + görsel inceleme → düzeltme). Hepsi `aday/` altında, commit'siz.
- Seçilen ve son hâli hazır: `aday/crm-a` (Tek program; MacBook + iPhone ürün ekranı), `aday/yazilim-b` (Özel yazılım; sağ kare video `out/satir-1080x1350.mp4`),
  `aday/bulut-a` (Bulut; iki cihaz + yedek ekranı), `aday/otomasyon-a` (Fatura; orta kare video `out/kare-1080x1350.mp4`).
  Her klasörde `satir.html` (kaynak), `satir.png` (3240×1350), `satir-v1/-v2.png` (önceki turlar), `NOT.md` (metinler, kaynaklar, doğrulanmayanlar).
- Bakılacak sayfa: `aday/son.html` (dört satırın son hâli, videolar oynar). İlk tur adaylarının tamamı: `aday/karsilastir.html`. Ortak kurallar: `aday/BRIEF.md`.
- Seçilmeyen ama beğenilen: tipografi adayları `aday/yazilim-a`, `aday/otomasyon-b` (Ömer: "başka bir yerde tekrar kullanabiliriz"). Fotoğraflı adaylar `aday/crm-b`, `aday/bulut-b` (Unsplash/Pexels, kaynaklar NOT.md'de).
- Bulut satırında logo yok: Google ve Vercel marka kuralları pazarlama görselinde izinsiz logo kullandırmıyor; AWS sitedeki hizmet metinlerinde kullanılan sağlayıcı olarak geçmiyor. Düz yazı: "Kayıtlar Google Cloud gibi büyük altyapılarda durur." Karar Ömer'de.
- Açık: dört satırın dördü mü girecek üçü mü; ızgaradaki yerleri; satırlar `kapak/satirlar.html` şablonunda değil kendi HTML'lerinde, ızgaraya alırken `grup-satir-NN.png` üretimi ve iç kareler (ic-kareler.html) ayrıca kurulacak; videolu karelere blok.html'deki kenar maskesi. Otomasyon faturasında KDV %20 (KKTC oranı değil, örnek).
- Render: ajanlar `kapak/render.mjs "../aday/<ad>/satir.html"` kullandı; `kapak/out/`ta `crm-a*`, `bulut-a*`, `bulut-b*`, `satir-yazilim-b.png` gibi aday çıktıları var (ızgaranın parçası değil).

### 2026-12-21 güncelleme: dört aday satır REDDEDİLDİ
Ömer üç turdan sonra: "tasarımlar hâlâ yetersiz, çok yapay duruyor". Sorun olarak dördünü de işaretledi: uydurma (HTML ile çizilmiş) ekranlar, cam kartlar/ışıklar, düzen ve tipografi, fikir de zayıf.
Seçtiği yön: **profesyonel hazır malzeme** (ticari lisanslı 3B görsel, fotoğraf, sahne mockup'ı; ücretli ise önce sor). `aday/` altındaki satırlar ızgaraya girmeyecek, arşiv olarak duruyor.
Sıradaki: malzeme araştırması (`aday/malzeme-arastirma.md`), Ömer'e seçtir, TEK satırı ana oturumda yayına hazır kur, onaydan sonra çoğalt. Ajanlara tasarım ürettirip parlatma yolu denendi, işe yaramadı.
Malzeme araştırması (sonnet ajan, 2026-12-21) zayıf kaldı: `aday/malzeme-arastirma.md`, önizlemeler `aday/malzeme/`. Doğrulanan ücretsizler: mockups-design.com (koyu iPhone/MacBook sahneleri), Pexels/Unsplash fotoğraf, 3dicons (CC0, oyuncak görünümlü, uygun değil), Poly Haven (doku/HDRI).
Asıl gereken iki kategori okunamadı (siteler otomatik okumayı 403 ile engelledi): koyu/ciddi 3B nesne setleri (IconScout, Envato Elements) ve profesyonel arayüz kitleri (Figma Community). Fiyat ve lisansları doğrulanmadı.
Sıradaki: bu iki kategoriye tarayıcıyla (Chrome) bakıp lisansı kaynağından okumak; ücretli abonelik (~bir ay) için Ömer'in bütçe onayı gerekiyor. Sonra tek satır ana oturumda kurulacak.
**Tarayıcı doğrulaması yapıldı (2026-12-21, ikinci oturum):** ayrıntı `aday/malzeme-arastirma.md` sonunda. Envato Elements lisansı sosyal medyada ticari kullanıma izin veriyor (öğe başına tek proje kaydı, iş abonelik sürerken bitmeli); koyu sahne mockup'ları ve arayüz kitleri güçlü, 3B render zayıf. IconScout oyuncak görünümlü, Figma Community ücretsiz lisansı türev işi yasaklıyor: ikisi de önerilmiyor.
Ömer'in kararı (2026-12-21): **ücretsiz yol** (mockups-design + Pexels + ekranda kendi gerçek ürünlerimiz), ilk satır **Tek program (CRM)**. Kuruldu: `aday/crm-c/` (gerçek FurCRM ekranları, onaylı proje satırı düzeni; ayrıntı `aday/crm-c/NOT.md`). Onay bekliyor; onaydan sonra ızgaraya alınır ve diğer üç konu aynı kalıpla kurulur.

## FurCRM satırı ızgarada (2026-12-21, Ömer onayladı)
- **"Tek program" satırı** eklendiğinde 20. satırdı (Randevu ile Eski site arasında); Online satış girince 21 oldu.
- Proje satırı kalıbında bir konu satırı: `satir-02/proje-uclu.html` `P` dizisinde `fur-crm` girdisi (`ts` başlık boyutu, `alt` iki görsel karenin alt yazısı: yeni isteğe bağlı alanlar). `satirlar.html` `ORDER`'da `p:fur-crm`, zemin `30 72% 42%`.
- Ekranlar çizim değil: FurCRM canlı demosu (fur-crm.vercel.app), Veresiye Defteri'nde açık taksit planı. `ekran/fur-crm.webp`, `ekran/fur-crm-m.webp`; yeniden çekim `node ekran/fur-crm-cek.mjs` (webp için `cwebp`; bu makinedeki ffmpeg webp yazamıyor).
- Metin (Ömer A seçeneğini seçti; odak borç değil toplam ödeme): "Ahmet Bey ne aldı, ne ödedi? / Defteri aramayın."
- Video: `hareket/senaryo/fur-crm.mjs` (menüden veresiye defterine girer, kaydı açar, planı gezer; kayıt ekleyen/silen düğmeye basmaz). `site-kayit.mjs` iki yeni senaryo seçeneği okur: `masaustu = [g, y]` (pencere; ekran yayını alttan 88 px kırptığı için 1100×836 → 1100×748) ve `gpu = false`. Mobil kayıtta sayfa 0,9 ölçekli olduğundan fare koordinatı da 0,9 ile çarpılır.
- `gonderi-fur-crm-mobil|masaustu.mp4` üretildi, `blok.html`'e eklendi. Grail satırı kaydığı için videoları yeniden render edildi.
- **Kalıp kararı:** yeni konu satırları = proje satırı düzeni + kendi canlı ürünümüzden gerçek ekran + (isteğe bağlı) gezinme videosu. Envato/IconScout alınmadı (ücretsiz yol).

### FurCRM satırının iç kareleri (2026-12-21, Ömer'in kararı)
Ajanların kurduğu Fatura ve İşinize göre satırları ayrı satır OLMADI (Ömer: "ikisi de FurCRM ile alakalı; içerikleri FurCRM'in iç sayfalarına ekleyelim, tasarım ve içerik güzeldi"). Artık satır 20'nin iç kareleri:
- **Yalnız ilk gönderi (yazı) kaydırmalı, tüm içerik orada** (Ömer, 2026-12-21: "3 gönderi de kaydırmalı olmasın; ilk postta konuyla ilgili her şey olsun, 10 sayfaya kadar yer var"). Sıra: kapak → Fatura (yazı, telefon, laptop) → İşinize göre (yazı, telefon, laptop) = 7 kare. İki mockup gönderisi tek kare (video). Bu kural diğer satırlar için de geçerli sayılmalı: içerik ilk gönderide toplanır.
- Üretim: `sh kapak/ic-fur-crm.sh` → `kapak/out/ic-fc-1-{2..7}.png`; önizleme `kapak/ic.html` ("Tek program satırı"). Kaynak satırlar ve ekranlar `aday/fatura-c`, `aday/yazilim-c` (repoda; ekranları `cek.mjs` yeniden çeker).
- Bilinenler: Fatura telefonunda üst düğme sırası sağdan kesik (ürünün mobil düzeni). "Siparişe Dönüştür" düğmesine basılmadı. "Hazır programlar koltuğu bilmez" genel iddia.
- **Yeni konu satırları için FurCRM kullanılmayacak, başka bir şey tasarlanacak** (Ömer). Kalıp (proje düzeni + gerçek ekran) beğenildi; malzeme başka ürün ya da başka fikir olmalı. Bulut satırı da açık (fotoğraf gerekirse Pexels indirmesi için sor).

### Kit dışı not
Ömer (2026-12-21): "hizmetler sayfası da elden geçirilmeli, anasayfayla benzer olma durumu var." site-v2 işi; sosyal kit bitince ele alınacak, henüz bakılmadı.

### Online satış satırı ızgarada (2026-12-21, Ömer onayladı)
- **Satır 04 = "Online satış"** (Vaka 03 ile Stüdyo 05 arasında; sonraki bütün satırlar bir kaydı). Izgara 24 satır (00–23). Güncel proje/video satırları: Karga 02, Online satış 04, Horizonte 11, Ambalaj Cini 14, Futurist 17, Jefferson 19, FurCRM 21, Grail 23 (`hareket/proje-kare.html` `SATIR`).
- Araya satır eklemek videoları bozmaz: video dosya adında satır numarası yok ve zemin yalnız hemen alttaki satırda değişir (o da konu satırıysa yeniden render gerekmez). Dokunulan yerler: `proje-uclu.html` `P`, `satirlar.html` `ORDER`+`BG`, `proje-kare.html` `SATIR`, `ic.html` satır numaraları, `blok.html` (iki liste; numaralar elle değil betikle yeniden üretildi).
- `P` girdisi `satis`, zemin mağazanın açık mavisi `197 80% 48%` (Ömer: "mağaza rengi açık mavi"). Ekranlar `ekran/satis.webp`, `ekran/satis-m.webp`.
- **Ekranlar yerel sürümden**: ambalajcini.com bakım modunda ("Yakında açılıyoruz"; Vercel'de `MAINTENANCE_MODE=1`). Yerel mağaza: `cd Work-Restored/ambalajcini/websitesi && MAINTENANCE_MODE= pnpm exec next dev -p 3210` (canlı veritabanını OKUR; yalnız sayfa aç, /odeme, form, giriş, /admin yok; misafir sepeti tarayıcıda durur), sonra `node aday/satis-c/cek.mjs`. Mağaza açılınca, yayından önce ekranları yeniden çek (kargo/iade rakamları değişebilir).
- İç kareler: yalnız ilk gönderi kaydırmalı (kapak + 6 kare): `sh kapak/ic-satis.sh` → `kapak/out/ic-st-1-{2..7}.png`. Tuval 2 "Müşteri aradığını nasıl bulacak? / Kendi bulsun.", tuval 3 "Kargo ne zaman gelir, ne kadar tutar? / Sayfada yazıyor." (`aday/satis-c/satir-2.html`, `satir-3.html`).
- Bu satırda **video yok** (durağan ekran). İstenirse: yerel mağazayı aç, `hareket/senaryo/satis.mjs` yaz (url localhost:3210, `masaustu = [1100, 836]`), FurCRM'deki adımlar.
- Metinlerde "canlı/yayında" yok; ödeme adımı denenmedi. Vaka satırındaki FurCRM laptop ekranı artık `ekran/fur-crm.webp`'ten (veresiye planı) geliyor.
- Yan bilgi: Piton sitesinde Ambalaj Cini'nin canlı linki (`src/lib/data.ts` → `url`) şu an bakım sayfasına gidiyor.

## SIRADAKİ İŞ (2026-12-21 kararı, temiz oturumda başlanacak)
Ömer altı satır daha istiyor. Kalıp onaylı: proje satırı düzeni + canlı/yerel ürünümüzden GERÇEK ekran + içerik ilk gönderide (kapak + en çok 9 kare), mockup gönderileri tek kare. Örnekler: `aday/satis-c/` (üç tuval) ve FurCRM satırı. Ajanlara verilen brief'in çalışan hâli bu oturumda kullanıldı: sınırlar = yalnız kendi `aday/<ad>-c/` klasörüne yaz, git yok, indirme yok, form/ödeme/giriş yok, render'ı aç ve bak, uydurma iddia yok, zemin komşu satırlardan farklı.
1. **Mobil** (Ömer'in fikri): zeminde akan telefon ekranı şeritleri (mobil "proje duvarı"), bir gönderide ÜÇLÜ telefon mockup'ı, bir gönderide videolu tek telefon. Gerçek mobil uygulamamız YOK (Ömer doğruladı) → ekranlar işlerimizin telefondaki site görünümü; başlık dürüst olmalı: "Uygulama mı lazım, telefonda iyi açılan site mi?" İç karelerde fark anlatılır. Yeni düzen öğesi (üçlü telefon, akan zemin) → önce tek tuval Ömer'e gösterilir.
2. **Restoran menüsü**: 3 Monkeys Bozüyük (https://3monkeysbozuyuk.vercel.app/). Önce sitenin gerçekten yayında ve dolu olduğunu doğrula.
3. **Bulut / yedek**: gerçek ekranla anlatılamıyor; fotoğraf (Pexels, adaylar `aday/malzeme-arastirma.md` B bölümü) ya da farklı düzen. Fotoğraf indirmeden önce Ömer'e dosyayı ve kaynağı söyleyip sor. Logo kullanma (Google/Vercel marka kuralları).
4–5. **Yapay zekâ üzerine iki satır** (Ömer ekledi, konu ayrıntısı verilmedi): başlamadan önce hangi iki açı olduğunu sor/öner (ör. müşteriye cevap veren asistan, tekrar eden işi yapan otomasyon). Mevcut Vaka ve WhatsApp satırlarıyla çakışmasın. Gerçek malzeme: Gel Gez Gör otomasyonu (Vaka satırında var), sitedeki AI hizmet metinleri; uydurma arayüz ve başka markanın logosu/arayüzü (ChatGPT vb.) YOK.
6. **Bir proje satırı daha** (hangisi belirtilmedi): adaylar ızgarada olmayan canlı işler (Velair 3B deneyim, Apekon, Cinetic, Favori, Daily Food, Kabizzu…); gerçek yüz/başka marka logosu taşıyanlar hariç. Ömer'e seçtir.
Yerleşim kuralı: iki proje-görünümlü satır yan yana gelmez; araya satır eklemek videoları bozmaz (bkz. Online satış notu).
Ayrıca bekleyenler: eski konu satırlarını "içerik ilk gönderide" kuralına çevirmek; Online satış satırına video; hizmetler sayfası (site-v2, "anasayfayla benzer").

## 2026-12-21, üçüncü oturum: altı satırın ilk üçü aday olarak kuruldu (ızgaraya EKLENMEDİ)
Ömer'in kararları (AskUserQuestion): Mobil tuvalinin yönü tutuyor ama telefonlarda **konsept işler** olsun; altıncı satırın projesi **Favori**; yapay zekâ için dört açının dördünü de işaretledi (otomasyon, sitedeki asistan, yapay zekâ aramasında görünmek, nerede işe yaramaz): iki satır mı dört satır mı, netleştirilecek.
- **Mobil** `aday/mobil-c/satir.html` (+ `satir.png`): zeminde eğik telefon ekranı duvarı (26 iş, `W` dizisi; gerçek yüz/başka marka logosu taşıyanlar yok), ortada üçlü telefon (Apekon, Kabizzu, 31 for 31), sağda tek telefon (Velair; video olacak). Ekranlar sitenin `previews/mobile` görselleri, render sunucusu üzerinden (`/satir-02/assets/ekran/<slug>-m.webp`), dosya doğrudan açılınca görünmez. Başlık "Uygulama mı lazım, telefonda iyi açılan site mi?". Eksik: iç kareler (site ile uygulama farkı), Velair telefon videosu, ızgaraya alma.
- **Restoran menüsü** `aday/menu-c/` (`cek.mjs` canlı siteden çeker; telefon görseline üstten 150 px `#111` boşluk): telefon = menü listesi, laptop = ana ekran, zemin vişne `342 70% 36%`. Başlık "Menünüz telefonda okunuyor mu? Okunsun." Sitede fiyat yok ("güncel fiyatlar için şubeyle iletişime geçin"), metinde fiyat iddiası yok. **Açık:** `data.ts`'te 3 Monkey `client: "Piton"` (konsept gibi kayıtlı) ama sitede gerçek telefon ve adres var; müşteri mi konsept mi, etikete göre Ömer'e sor.
- **Favori** `satir-02/proje-uclu.html` `P` dizisine girdi (render: `kapak/out/proje-favori.png`), `ORDER`'a eklenmedi. **Açık:** ekranlarda referansın markası "TIGRIS" ve "A Loro Labs study" bandı görünüyor (başka marka kuralı); ayrıca masaüstü ekran yanlardan kırpık (1440×980 yeniden çekim gerek). Ömer'e sor: böyle mi, başka kare mi, başka proje mi.
- Kalan: Bulut (fotoğraf için onay), yapay zekâ satırları, üç adayın iç kareleri ve ızgaraya yerleşimi.

### Aynı oturum, devam: üç satır IZGARADA (27 satır, 00–26)
- Ömer: Menü satırı tutuyor, **3 Monkey müşteri işi** (etiketsiz). Favori yerine **Kabizzu** (Favori ekranlarında referans markası TIGRIS görünüyordu; duvarlardan da çıkarıldı). Yapay zekâ: **iki satır, dört açı iç karelerde** (satır 1: tekrar eden iş + nerede işe yaramaz; satır 2: sitedeki asistan + yapay zekâ aramasında görünmek). Bulut: **Pexels fotoğrafıyla**, indirmeden önce dosya ve kaynak gösterilecek.
- Yeni sıra (`satirlar.html` `ORDER`): Mobil 08 (Arama ile Fiyat arası), Menü 14 (WhatsApp ile Reklam arası), Kabizzu 18 (Harita ile Hız arası). Eski numaralar: 8–12 → +1, 13–15 → +2, 16–23 → +3. Proje/video satırları: Karga 02, Online satış 04, Mobil 08, Horizonte 12, Menü 14, Ambalaj Cini 16, Kabizzu 18, Futurist 20, Jefferson 22, FurCRM 24, Grail 26. Artık yan yana iki konu satırı kalmadı; yeni satır eklemek için yer açılması gerekir.
- `proje-uclu.html` `P`: `menu` (ekranlar `ekran/menu.webp`, `ekran/menu-m.webp`), `kabizzu` (sitenin önizleme görselleri; laptop ekranı yanlardan hafif kırpık), `mobil` (yeni alan `tel: [sol, orta, sağ, tek]` → dört telefon; şu an Apekon, Karga, 31 for 31, Velair). Mobil zemini `BG` türü `mduvar` (telefon ekranı duvarı, `MW` dizisi; alt yazı bandında koyulaşma `.gm::after`).
- `ic.html` ve `blok.html` numaraları betikle kaydırıldı; `proje-kare.html` `SATIR` güncel. Eski videolar yeniden render edilmedi (üstlerindeki satır değişmedi).
- **Eksik:** üç yeni satırın iç kareleri (ic.html'de girdileri yok), videoları (Mobil'de Velair telefonu, Menü, Kabizzu; senaryo dosyaları yok), Bulut satırı, iki yapay zekâ satırı.
- **Çakışma uyarısı (yapay zekâ satırları kurulmadan önce):** Vaka satırı zaten "Her gün aynı işi tekrar tekrar mı yapıyorsunuz?" + Gel Gez Gör otomasyonunu, Arama satırı "Müşteriniz artık yapay zekâya da soruyor / Yapay zekâ sizi öneriyor mu? / Siteniz yapay zekâya hazır mı?" konusunu işliyor; Karar satırında da "Uygulama şart mı, site yeter mi?" gönderisi var (Mobil ile aynı soru). Yeni satırlar bu gönderileri tekrar etmemeli: ya açı kaydırılır ya eski gönderi değişir. Ömer'e sor.

### Aynı oturum, son: Bulut satırı ızgarada (28 satır, 00–27), proje duvarında Halas Exchange → Kabizzu
- **Bulut / yedek = satır 27** (en sonda, Grail'in altında). Ömer'in seçtiği fotoğraf: Brett Sayles, pexels.com/photo/4508751 (Pexels lisansı), `aday/bulut-c/foto/pexels-4508751.jpg` (3840×2560, repoda). Yatay çevrildi, üç kareye yayılan panorama; cihaz yok. `P` girdisi `bulut` (`tel: []` = cihazsız), `BG` türü `foto` (`.gf`). Aday kaynağı `aday/bulut-c/satir.html`. Başlık "Bilgisayar bozulursa kayıtlar gider mi? Gitmesin."
- Doğrulanacak cümleler: "Yedeği kendiliğinden alınır", "Kayıtlar korunan bir merkezde durur", "Kayıtlar böyle bir yerde durur" (temsilî fotoğraf). Fotoğraftaki ekran ve arabada küçük üretici logoları olabilir (ters çevrili, okunmuyor).
- `satir-02/galeri.html`: ilk sırada Halas Exchange yerine Kabizzu (Ömer istedi). Duvarda Favori (TIGRIS) hâlâ iki yerde; soruldu, cevap bekleniyor. `galeri-video.html` (kullanılmıyor) eski hâlde.
- **Yapay zekâ satırları (başlanmadı):** Ömer asistan için "bir örnek yaratabiliriz" dedi → gerçek ekran için çalışan bir asistan örneği kurulacak (ayrı küçük iş: nerede barınacak, hangi işletme verisiyle, API maliyeti; başlamadan Ömer'e plan sor). "Yapay zekâ nerede işe yaramaz" satırı yazı ağırlıklı olabilir. Vaka ve Arama satırlarıyla çakışma notu yukarıda.
- Sıradaki: iki yapay zekâ satırı; Mobil, Menü, Bulut satırlarının iç kareleri (içerik ilk gönderide); yeni satırların videoları; Kabizzu laptop ekranının 1440×980 yeniden çekimi.

### Üç yapay zekâ satırı (2026-12-21, fotoğraf onayı bekliyor)
Ömer: Bulut satırı gibi Pexels fotoğrafı + senaryo ile **üç satır daha**; konu yapay zekâ danışmanlığı, RAG, firmaya özel model. (Önceki "iki satır + asistan örneği" planının yerine geçti.) Senaryolar onaylı, fotoğraflar Ömer'e gösterildi, **indirme onayı bekleniyor**:
1. Danışmanlık: "Yapay zekâ işinize yarar mı? Önce bakalım." · pexels.com/photo/5721013 (ahşap masada laptop ve defter, yüz yok).
2. Firmanızı bilen yapay zekâ: "Yapay zekâ sizin dosyalarınızı bilmiyor. Öğretelim." · pexels.com/photo/11176866 (askılı dosya sıraları).
3. Size özel çalışan model: "Bilgileriniz dışarı çıkmasın mı? Model sizde çalışsın." · pexels.com/photo/33475244 (arşiv çekmeceleri önünde bilgisayar kasası).
Kurulum Bulut ile aynı: `P` girdisi `tel: []`, `BG` türü `foto`, fotoğraf `aday/<ad>-c/foto/`; ızgara sonuna eklenir (fotoğraflı satırlar art arda gelmesin diye aralarına yer açmak gerekebilir). Pexels arama sayfaları curl ile 403 veriyor; Chrome ile açılıyor. İndirme adresi kalıbı: `images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&cs=tinysrgb&w=3840`. Metinler sitedeki AI Danışmanlık ve AI Entegrasyonu hizmet metinlerine dayanmalı; "model sizde çalışır" iddiasını Ömer'le doğrula (sitede yerel model hizmeti yazmıyor).

### Üç yapay zekâ satırı ızgarada (2026-12-21; 31 satır, 00–30)
Ömer ilk adaylardan yalnız laptoplu fotoğrafı beğendi; diğer ikisi için "sunucu içindeki bilgisayar" ve "küçük ölçekli sunucu kasası" istedi (Google Drive arayüzü önerisi başka marka arayüzü olduğu için kullanılmadı). Satırlar Bulut kalıbında, ızgaranın sonunda:
- **28 Danışmanlık** `danisma` · pexels 5721013 (yatay çevrili) · "Yapay zekâ işinize yarar mı? Önce bakalım."
- **29 Firma bilgisi (RAG)** `rag` · pexels 37605911 · "Yapay zekâ sizin dosyalarınızı bilmiyor. Öğretelim."
- **30 Özel model** `model` · pexels 17489150 (Ömer seçti; disk yuvaları yakın plan) · "Bilgileriniz dışarı çıkmasın mı? Model sizde çalışsın."
`BG` "foto" girdisi artık `[tür, adres, çevirme (1/-1), dikey konum, parlaklık]`. Fotoğraflar `aday/<ad>-c/foto/` (repoda, Pexels lisansı).
Açık: dört fotoğraflı satır art arda (27–30); araya konu/proje satırı girecek şekilde yeniden sıralamak gerekebilir. Doğrulanacak cümleler: "Model sizin sunucunuza kurulur", "Veri dışarıya gönderilmez", "Sunucu sizin ofisinizde", "Sorarsınız, kaynağıyla cevaplar", "Maliyeti ve getirisi hesaplanır". Sunucu kasalarında üretici logosu küçük ama görünüyor olabilir. İç kareler yok.

### Fotoğraflı satırlar ızgaraya dağıtıldı (2026-12-21, Ömer istedi)
Dört fotoğraflı satır sondan alınıp bir proje satırının hemen altına yerleştirildi (üstündeki projenin rengi fotoğrafa taşıyor): **Danışmanlık 07** (Alp Sigorta altı), **Bulut 14** (Horizonte altı), **Firma bilgisi 21** (Kabizzu altı), **Özel model 28** (FurCRM altı). Güncel sıra `satirlar.html` `ORDER`'da; proje/video satırları: Karga 02, Online satış 04, Mobil 09, Horizonte 13, Menü 16, Ambalaj Cini 18, Kabizzu 20, Futurist 23, Jefferson 25, FurCRM 27, Grail 30. `ORDER` ve `BG` artık tek satır JSON biçiminde (betikle yeniden yazıldı). `ic.html`, `blok.html`, `proje-kare.html` `SATIR` kaydırıldı.
Zemin geçişi: fotoğraf 3240 px genişlikte çizilir, satırın altında kendi devamı görünür ve ~350 px içinde alttaki satıra erir (`.gf i` maskesi); alt yazı bandındaki koyuluk da sınırı aşıp erir. Ömer geçişlerin ayarlanmasını istedi; bu ilk ayar, bakışı bekleniyor.
- Mobil satırı üst geçişi (Ömer işaretledi): Arama'nın bulanık duvarı telefon duvarının ÜSTÜNE biniyordu. Artık `mduvar` satırında üstteki satırın taşması altta çizilir, telefon duvarı ilk 400 px'te saydamdan başlayıp belirir (`layer` içinde FADE değişimi, `.gm { background: none }`). Tüm ızgara yeniden render edildi, genel bakışta başka dikiş görülmedi.
- Ömer: "9. ve 10. satırların arka planları düzenlenmeli" (Arama 08 ve Mobil 09 diye yorumlandı). Arama'nın zemini bulanık duvardan stüdyo ışığına (`["isik", "58%"]`) çevrildi; duvar üstüne duvar binmiyor. Telefon duvarının alttaki Fiyat satırına taşması kısaltıldı (1700 px'te biter). Ömer'in bakışı bekleniyor.

## Hizmetlerimiz serisi (2026-12-21, Ömer'in fikri)
Ömer: "hizmetlerimiz için 6 satır, homojen entegre". Kararlar (AskUserQuestion): **6 satır × 3 kare = 18 hizmet, her kare tek hizmet ve tek başına bir gönderi**; malzeme karışık (gerçek ekran + Pexels + üretilmiş grafik/şema), kısa açıklamalı; düzen **A · Vitrin** (büyük cihaz alttan taşar, üstte ad + iki cümle + "Ekranda: …"). B Kadraj ve C Künye denemeleri `aday/hizmet-c/hizmet-B.png`, `hizmet-C.png`; karşılaştırma `aday/hizmet-c/karsilastir.html`.
- Kaynak `aday/hizmet-c/satir.html` (`R` dizisi: satır başına `id`, zemin tonu `h`, üç hizmet `S`; `kind` mac/tel). Render: `node kapak/render.mjs "../aday/hizmet-c/satir.html"` → `kapak/out/hizmet-<id>.png`. `?seffaf=1` zeminsiz (ızgara için).
- Seri imzası: kareleri boydan boya kesen ince çizgi (y 150) + sağ üstte kırmızı noktalı "Hizmetlerimiz". Logo yalnız sol karede.
- Onaylı plan (malzeme: G gerçek ekran, P Pexels, Ş şema): 1 Site: Web tasarım G Sammy's · Web uygulaması G Nexos · Telefona kurulan site G Radyo Juke — **hazır**. 2 Satış: E-ticaret G Ambalaj Cini · Mobil uygulama P elde telefon · WhatsApp ve sohbet asistanı Ş. 3 Yönetim: Müşteri ve stok programı G FurCRM · Özel yazılım G Gel Gez Gör · Otomasyon Ş önce/sonra. 4 Yapay zekâ: entegrasyon P · danışmanlık P · eğitim P. 5 Büyüme: Google reklamları Ş · Instagram/Facebook reklamları Ş · arama ve yapay zekâda görünmek Ş. 6 Altyapı: bulut P · veri ve raporlama Ş · bakım ve destek P.
- ~~Izgaraya henüz alınmadı.~~ Alındı (2026-12-21, aşağıda "Izgaraya alındı"). Altı satır bitince tek seferde eklenecek (her eklemede `ic.html`, `blok.html`, `proje-kare.html` `SATIR` numaraları kayıyor). Plan: yaklaşık her 6 satırda bir; konu satırları proje satırlarıyla dönüşümlü olduğundan hizmet satırı bir proje satırına komşu olacak (Karar → Site → Karga bağlam denemesinde sorun görünmedi). `satirlar.html`'e `h:<id>` ORDER türü + `hizmet` BG türü eklenmeli (görsel `kapak/out/hizmet-<id>.png` seffaf render, 3240×1350 doğrudan; proje satırları gibi ölçek/ofset yok).
- Doğrulanacak: Radyo Juke gerçekten telefona kurulabiliyor mu (kare "Telefona kurulan site", ekranda Radyo Juke); Nexos ekranı vitrin sayfası, panel değil ("Web uygulaması" karesi). Yeni grafik/şema kareleri için A düzeninde cihaz yerine ne geleceği (fotoğraf alttan taşan, şema aynı alanda) 2. satırda belirlenecek.

### Hizmetlerimiz, ajan incelemesi sonrası (2026-12-21)
İki sonnet ajan raporu: `/private/tmp/claude-501/s/083123864207/scratchpad/ajan-gorsel/RAPOR.md`, `.../ajan-icerik/RAPOR.md` (scratchpad, kalıcı değil; özet burada).
- Radyo Juke telefona kurulamıyor (manifest/service worker yok) ve ekranında gerçek yüz var → çıkarıldı. Nexos kurulabiliyor (manifest standalone + sw.js, ajan doğruladı) → "Telefona kurulan site" = Nexos mobil (`ekran/nexos-pwa-m.webp`, üstte 120 px koyu boşluk, çentik için).
- Nexos'un açık yüzü vitrin, panel şifreli → "Web uygulaması" = FurCRM sipariş/fatura listesi (`ekran/fur-crm-teklif.webp`, kaynak `ekran/fur-crm-kaynak/d-teklif-siparis-fatura.png`). Ömer: FurCRM iki karede, farklı ekranla (3. satırdaki müşteri/stok karesinde başka ekran).
- Web tasarım: Sammy's ekranında yüklenmemiş kutu, canlı adres bulunamadı. **EKH Yapı'yı Ömer reddetti.** Seçilen: **BT Elevator**.
- Gel Gez Gör önizlemesi kullanılamaz (başka firmanın afişi, yüz) → 3. satırda "Size özel program" Nexos harita/ilan ekranı.
- Eğitim hizmeti yapay zekâ eğitimi değil (yazılım, tasarım, dijital pazarlama) → "Ekibinize eğitim". Mobil uygulamada yayınlanmış örnek yok: "yapıyoruz" dili. Harita ayrı hizmet değil.
- Uygulanan: laptop 9.4 px / left 70 / top 610, telefon 5.2 px / left 268 / top 590, "Ekranda" 30 px. Ad sınırı ~23 karakter (100 px): kısa adlar (Online satış, WhatsApp'ta cevap, Sitenize bakıyoruz, Rakamlarınız tek raporda). Satır tonu satırdan satıra değişir (öneri: 222, 200, 250, 270, 175, 235), sayaç yok.
- Fotoğraf karesi tarifi (öneri): y 560→1350 tam genişlik, üstte ~220 px erime, tümüne aynı işlem (saturate .55, brightness .62, satır tonunda hafif renk). Şema: 3–4 düğüm, çizgi 2 px, etiket ≥30 px, vurgu yalnız sonuç düğümünde; WhatsApp için yeşil/balon kuyruğu/çift tik yok.
- Ömer (aynı gün): üstteki "Hizmetlerimiz" etiketi ve boydan boya çizgi **kaldırıldı**; her karede adın üstünde **sitenin hizmet ikonu** (84 px, çizgi 1.2; `aday/hizmet-c/ikonlar.js`, `src/components/service-icons.tsx`'ten üretildi, 19 ikon; `S[].ik` = hizmet slug'ı). Metin bloğu top 160, laptop 656, telefon 636.
- **İkon (son karar, 2026-12-21):** sitenin çizgi ikonları ve Phosphor düz stilleri (iki ton, renkli simge karesi, kalın) Ömer'ce "çok kötü" bulundu. Seçilen: **kendi 3B ikonumuz, beyaz seramik, başlığın YANINDA**. Üretim: `aday/hizmet-c/ikon-3b.html` (Phosphor bold şekli `ikonlar-ph.js` → three.js ExtrudeGeometry + RoomEnvironment koyu stüdyo; three r184 dosyaları `aday/hizmet-c/vendor/`, MIT). 18 hizmetin seramik ikonu hazır: `aday/hizmet-c/ik3/ik3-seramik-<slug>.png` (yeniden: `node kapak/render.mjs "../aday/hizmet-c/ikon-3b.html?m=seramik"`, sonra `kapak/out/ik3-seramik-*.png` → `ik3/`). Başlık 88 px (ikonla birlikte ~23 karakter sınırı). `satir.html` varsayılanı `?ikon=seramik`; eski denemeler `ikon-A/B/C.png`, `ikon-3b-krom/renk.png`.
- Web tasarım karesi masaüstü + mobil birlikte (`kind: "ikisi"`; telefon 2.7 px, laptopun sağ önünde). BT Elevator mobil ekranı üstten 60 px siyah boşlukla `ekran/bt-elevator-m.webp`.
- **İkon ve zemin, son (2026-12-21):** beyaz seramik ikon da yenilendi; Ömer üç yeni 3B yönden (seramik karo, pirinç, siyah karo) **seramik karo**yu seçti: beyaz yuvarlak karo + grafit ikon (`ikon-3b.html?m=karo` → `ik3/ik3-karo-<slug>.png`, 18 hizmet hazır). Site satırının zemini **canlı kırmızı** `2 82% 50%` (Ömer seçti; önce turuncu, sonra kırmızı tonları, `kirmizi-tonlar.jpg` 3. ton). Izgarada Karga (kırmızı) ve FurCRM (turuncu-kahve) satırlarına komşu koyma. Diğer hizmet satırlarının tonu ayrı ayrı seçilecek; deneme için `satir.html?z=<ad>` (`Z` haritası).
- **Yeni MacBook (2026-12-21):** Ömer MockupHive M8763'ü getirdi; hizmet satırlarında `.macbook.m2` (uzay grisi), `satir.html?mac=eski` eskisi. Lisans yazılı doğrulanmadı, ayrıntı `satir-02/MOCKUP.md`; yayından önce kapanmalı.

### Hizmet satırları 2–6 (2026-12-21, kaynak `aday/hizmet-c/satir.html`, çıktılar `aday/hizmet-c/hizmet-<id>.png`)
- Site satırı zemini **canlı kırmızı** `2 82% 50%`. Ömer **2 Satış (mor 272)** ve **3 Yönetim (zümrüt 158)** satırlarını onayladı.
- Grafik dili: **B · yazıyla anlatım** (`kind:"metin"`, satırlar `L`), ama WhatsApp karesinde Ömer **WhatsApp arayüzü** istedi: `kind:"wa"`, iPhone içinde HTML sohbet (bizim çizimimiz, WhatsApp logosu yok, "Örnek konuşma"). iPhone'a HTML ekran: `tel(F, html)` (`.iphone > .scr`, 393×852 iç tuval ölçeklenir).
- Mobil uygulama: Ömer'in fikri, fotoğraf yerine **telefon yelpazesi + yalnız logo** (`kind:"yelpaze"`). Beş telefon denendi, logolar üst üste biniyordu → üç telefon: Ambalaj Cini, Nexos, FurCRM (logolar `aday/hizmet-c/logo/`, FurCRM ikonu Lucide "layers" ile yeniden çizildi). Alp Sigorta ve 3 Monkey logoları yedekte.
- Size özel program ve Otomasyon: grafik (yazı). Gel Gez Gör kullanılamadı (başka firmanın afişi + yüz).
- Fotoğraflar (`aday/hizmet-c/foto/`, Pexels lisansı, Ömer seçti): danışmanlık 12351698, entegrasyon 5926370, eğitim 8102680, bulut 2881229. **Bakım karesi boş:** Ömer "cpu görseli" istedi, hangisi olduğu sorulacak.
- 4 Yapay zekâ (altın 40), 5 Büyüme (pembe 328, üçü de yazı kare), 6 Altyapı (camgöbeği 186): **Ömer onayladı.** Bakım için Pexels işlemci (CPU) fotoğrafı aranıyor.
- Uzun başlıklar otomatik küçülür (884 px). Sıradaki: bakım fotoğrafı, 4–6 onayı, sonra 6 satırı ızgaraya alma (`h:` ORDER türü, `hizmet` BG, `?seffaf=1`).
- **Zemin satır boyu (Ömer düzeltti, 2026-12-21):** her karede ayrı ışık lekesi vardı, üç kare üç ayrı gönderi gibi duruyordu. Artık `.bg` ızgaradaki "proje" renk zemininin aynısı (iki büyük elips, 3240 px'e yayılır), `--x1/--x2` satır sırasına göre aynalanır. Önizleme `aday/hizmet-c/hizmet-6-satir.jpg`. Izgaraya alırken BG türü `["proje", <id>, <h>]` yeterli olabilir.
- **Mobil uygulama yelpazesi (Ömer düzeltti):** müşteri logoları kaldırıldı ("kendi markalarımızı değil, sitedeki p ikonu gibi"), sonra "birbirinden farklı tipte olsunlar". Şimdi üç örnek uygulama işareti, üç tip: dalga (incelen çizgi, Kangal p dili, `tp()` kalınlık profili, lacivert), gün doğumu (dolu geometrik, krem + kiremit), iki halka (eşit çizgi, kesişim dolu, siyah + açık yeşil). Metin "Ekranlarda: örnek uygulama ikonları". `aday/hizmet-c/logo/` artık kullanılmıyor.
- `tel(F, html, cls, st, bg)`: ekran zemini parametreyle verilir. Önceki string değiştirme ölçeği düşürüyordu (ekran 393×852 ölçeksiz kalıyor, içerik sağ alta kayıyordu).
- **Bakım karesi:** Pexels 2105927 (işlemci iğne yüzü, Ömer seçti), `foto/pexels-2105927.jpg`. **Altı satırın 18 karesi tamam**; sıradaki iş ızgaraya alma.
- **Altyapı satırı grafiğe döndü (Ömer, beğendi: "fena olmadı"):** fotoğraflar kaldırıldı; üç kare `kind:"graf"` (kutular + seramik karo ikonlar, cam/parlama yok): Bulut ve yedek (bilgisayar/telefon/site → Yedek, haftanın günleri), Tek rapor (Satış/Stok/Reklam → çubuk grafik, rakamsız), Bakım (bu ayın bakımı listesi). Ek ikonlar `ikonlar-ph.js` sonunda `x-<phosphor adı>`, render `ikon-3b.html?m=karo&ik=x-…`. Pexels 2881229 ve 2105927 artık kullanılmıyor (`foto/` içinde duruyor).
- Ömer'in isteğiyle alan ajanı (sonnet, sanat yönetmeni + metin editörü) 18 kareyi denetliyor; rapor gelince düzeltmeler.
- **Denetim sonrası (2026-12-21):** alan ajanının raporundan Ömer metin düzeltmelerinin dördünü onayladı (iddialar yumuşatıldı, eğitim/reklam dili, Android cümlesi, tüm açıklamalar "siz"li fiilli cümle) → uygulandı, hepsi iki satıra sığıyor. Görselden yalnız yazı karelerini seçti ve "özel kutu anlatım grafiği" istedi: **Size özel program** (`g:"ozel"`, mobilya atölyesi adımları → program) ve **Otomasyon** (`g:"oto"`, Sipariş geldi → kayıt/fatura/mesaj) artık grafik. Bilerek bırakılanlar: iki halka işareti (Mastercard'a benzerlik riski), Yedek gün harfleri, Nexos İngilizce ekran, eğitim fotoğrafındaki program arayüzü, WhatsApp yeşili. Büyüme satırı yazı kare olarak kaldı.
- **Ömer (2026-12-21):** "zaten iç sayfaları olacağı için detaylıca anlatabiliriz metin tarafında" → kapak kare kısa kalır (başlık + iki satır); hizmetin ayrıntılı anlatımı her gönderinin iç sayfalarına (kaydırmalı karuseller, `kapak/ic.html` deseni) gider. Sıradaki iş: ızgaraya alma + 18 hizmet için iç sayfa metin planı.

### Hizmet satırları ızgarada (2026-12-21)
- Izgara 30 → **36 satır**. Hizmet satırları her 6. sırada: 6 Site, 12 Satış, 18 Yönetim, 24 Büyüme, 30 Yapay zekâ, 36 Altyapı (en alt). Büyüme ile Yapay zekânın yeri değişti, çünkü YZ'nin altın tonu Kabizzu'nun zeytin tonuna komşu düşüyordu.
- `satirlar.html`: ORDER'da `h:<id>`, BG'de `["proje", "h-<id>", <ton>]`. Görsel `kapak/out/hizmet-<id>.png`, zeminsiz render: `node kapak/render.mjs "../aday/hizmet-c/satir.html?seffaf=1"` (zeminli kopyalar `aday/hizmet-c/hizmet-<id>.png`'de). Hizmet satırına scrim konmaz.
- Eski satır no → yeni: `yeni = eski + (eski-1)//5`. `blok.html`, `ic.html` ve `proje-kare.html` `SATIR` buna göre güncellendi (karga 2, satis 4, horizonte 15, ambalaj-cini 21, futurist 27, jefferson 29, fur-crm 32, grail 35). Videolu proje satırlarının üstündeki satır değişmediği için video yeniden render gerekmedi.
- Sıradaki: 18 hizmetin iç sayfa metin planı (`ic.html`'e hizmet satırları henüz eklenmedi; iç kare yok).
- **Zemin geçişi düzeltildi (Ömer fark etti):** hizmet satırlarında `scrim` yoktu, diğer her satırda var → zemin satır sınırında birden açılıp kararıyordu (ör. 96 → 46). `h:` satırına `.scrim` eklendi. Yapay zekâ satırındaki fotoğrafların alt kenarı da zemine eriyor (`.ph` maskesi `#000 72%, transparent 100%`). Yeni bir satır türü eklerken sınırın iki yanındaki pikselleri ölç (DEVAM'daki ölçüm: satırın son 20 px'i ile alttakinin ilk 20 px'i).
- **Büyüme satırı yeniden (Ömer: "kendimize özgü tasarımlar ve anlatımlarla"):** üç yön denendi (`aday/hizmet-c/buyume-yon.js`, `satir.html?by=A|B|C`, karşılaştırma `buyume-karsilastir.html`): A Akış (kutu dili), B Şema, C Zaman. **Ömer B · Şema'yı seçti:** Google = yakındaki arayanlar haritası (halkalar, vurgulu noktalar dükkâna bağlanır), Sosyal = daralan hedef halkaları (Herkes → Girne → 25–45 yaş → Kahve seven → Kampanyanız), Aramada = sıralama merdiveni (1. sıra "Sizin adınız", diğerleri isimsiz çubuk). Eski yazı kare `hizmet-buyume-eski-metin.png`. Yeni karo ikonlar: x-phone, x-map-pin, x-magnifying-glass, x-users-three, x-clock, x-sparkle, x-crown, x-target (`ph-ekle.mjs` unpkg'den çekti; unpkg sonradan zaman aşımına düştü, x-coffee eklenemedi → "Kahve seven" için x-sparkle).
- **Yeni MacBook her yerde (Ömer, 2026-12-21):** `.macbook.m2` konu karelerinde (`kapaklar.html` k013/k053/k063: 9.4 → 10.1 px, left 70 → 35, top 150 → 145; k053 8.5 → 9.1, 52 → 21, 196 → 191) ve Online satış iç karelerinde (`satis-c/satir-2.html`, `satir-3.html`: 9.8 → 10.5, 2210 → 2174, 300 → 295). `satis-c/satir.html` kullanılmadığından eski MacBook'la kaldı.
- **Yapay zekâ satırı grafiğe döndü (Ömer: "benzer güzel bir tasarım"):** fotoğraflar yerine B · Şema dili (`aday/hizmet-c/yz-yon.js`, `g: Y-d/Y-p/Y-e`): Danışmanlık = işler matrisi (zaman alıyor × her gün tekrar ediyor; sağ üst "Yapay zekâya uygun"), Programınıza yapay zekâ = "Programınız" kayıt satırlarından beslenen modül ("Kendi kayıtlarınızdan cevap verir"), Eğitim = dört adımda Biz/Siz çubukları. Foto alanları `S`'te duruyor (eski hâl).
- **Hizmet satırı zeminleri (Ömer: "arkaplanlar hep aynı, sadece renkler farklı"):** iki seçenek (`kapak/zemin-karsilastir.html`, `satirlar.html?z=blok&hz=1|2` → `grup-satir-NN-hzX.png`); **Ömer 1'i seçti: ızgaranın zemin aileleri** (`HZBG[1]`, artık varsayılan): Site duvar (10°), Satış telefon şeritleri (`["mduvar", 300]`: maske 300 px aşağıdan başlar, üstteki yazı temiz kalsın), Yönetim stüdyo ışığı 62%, Büyüme küre bütün, Yapay zekâ küre şekil (x 2760, r 720, ölçek .64: grafiklerin arkasına düşmesin diye sağ alta küçültüldü), Altyapı duvar (−10°). Seçenek 2 (hizmete özgü doku: ızgara/halka/nokta/ağ) `HZBG[2]` + `doku` katmanı olarak duruyor.
- Hizmet satırını zeminli render edince (`satir.html` `?seffaf=1` olmadan) `kapak/out/hizmet-*.png` zeminli olur ve ızgara bozulur: zeminli render'dan sonra kopyaları `aday/hizmet-c/`'ye al, ardından `?seffaf=1` ile yeniden render et.
- **Küre düzeltmesi (Ömer: "arkaplanı tam oturtamamışız"):** küre alt satıra yarı taşıyor; Büyüme'deki küre ortadaki halka grafiğinin arkasına giriyor ve alttaki fotoğraflı RAG satırını örtüyordu, Yapay zekâ'daki küre Eğitim çubuklarına ve Randevu kartlarına biniyordu, Site ve Satış satırları küre zeminli konu satırlarının (05, 03) hemen altındaydı. Kural: **hizmet satırında ve hemen üstündeki satırda küre olmaz.** Büyüme → stüdyo ışığı 38%, Yapay zekâ → duvar 12°; Site ↔ Alp Sigorta ve Satış ↔ Nexos yer değiştirdi. Hizmet satırları artık 7, 13, 18, 24, 30, 36 (Alp Sigorta 6, Nexos 12; ikisinde video yok, `SATIR`/`ic.html` değişmedi).
- **Platform logoları ve etiketler (Ömer istedi, 2026-12-21):** logolar seramik karo (`ik3/ik3-karo-x-*.png`), başlık metninin altında bir sıra + adları (`S[].lg = [[anahtarlar], "ad metni"]`, sınıf `.plg`): Mobil uygulama App Store + Google Play (Phosphor `app-store-logo`, `google-play-logo`), Google reklamları Google Ads, Sosyal medya reklamı Meta, Facebook, Instagram, TikTok, YouTube (Phosphor `*-logo`), Aramada görünmek Search Console, Tag Manager, Analytics (Simple Icons, `x-si-*`, `si-ekle.mjs` jsdelivr'dan; 24'lük path 256'ya ölçeklendi). Size özel program: program türü hapları (`S[].ch`, sınıf `.prg`: CRM, ERP, SaaS, PaaS, B2B portal, Yönetim paneli, Rezervasyon, Stok ve üretim). Telefona kurulan site: başlık yanında `PWA` etiketi (`S[].pill`). Aramada görünmek merdiveni 20 px aşağı (y0 670). Dikkat: `.ch` sınıfı WhatsApp sohbetinde kullanılıyor, çakışınca sohbet boşalmıştı; yeni sınıf adı seçerken `grep` et.
- Marka notu: logolar platformu tanıtmak için, değiştirilmeden (yalnız tek renk karo) kullanıldı. Apple/Google mağaza rozeti ("…'dan indirin") KULLANILMADI, yalnız simge; yayınlanmış uygulamamız olmadığından "indir" demek yanıltıcı olurdu.
- **blok.html'de iç kareler (Ömer istedi):** "Aralıksız görünüm" kolonunda her satırın altında o satırın üç gönderisi: kapak (ızgara render'ından kesilir) + iç kareler, küçük kutucuk; tıklayınca büyür, ← → aynı gönderide gezer, Esc kapatır. Veri tek yerde: `kapak/ic-veri.js` (`window.IC`, eskiden `ic.html` içindeki `S` dizisi; `ic.html` de buradan okur). Yeni iç kare eklerken yalnız `ic-veri.js`'e satır yaz; satır numaraları ızgaradaki sırayla (`grup-satir-NN`) eşleşmeli. Şu an 15 konu satırında iç kare var (135 kutu); proje ve hizmet satırlarında yok. blok.html'in iki ızgara listesi (satır 25–26) elle/betikle üretilmiş; altına eklenen `<style>` + `<script>` bloğunu yeniden üretimde koru.

## Fotoğraflı satırların 2. ve 3. gönderisi (2026-12-21, dördüncü oturum)
Ömer: Danışmanlık satırında "diğer 2 post boş duruyor" (yalnız fotoğraf parçası + alt yazı). Dört fotoğraflı satırın dördünde aynıydı. Üç yön denendi (`aday/foto-ic/karsilastir.html`: A Şema, B Söz, C Nesne); **Ömer A · Şema'yı seçti**.
- Kaynak `satir-02/foto-sema.js` (`window.FOTO_SEMA[slug] = [kare2, kare3]`, 1080×1440 tuval). `proje-uclu.html` slug burada varsa `alt` yerine şemayı çizer. Renk yok (fotoğraf zemin), vurgu beyaz, seramik karo ikonlar.
- Danışmanlık: Dinleriz/Hesaplarız/Yazarız · Evet/Hayır çatalı ("Hayır çıkarsa söyleriz, kurmayız"). Bulut: tek bilgisayar ↔ merkez şeridi · Dükkânda/Evde/Yolda. RAG: üç belge → firmanızın yapay zekâsı · soru → cevap → kaynak (örnekler "Örnek:" etiketli). Özel model: "Ofisiniz" kesik çerçevesi · genel servis ↔ size özel model şeridi.
- Fotoğrafı koyulaştıran katman ızgarada, fotoğraf katmanının içinde: `satirlar.html` `.gf b` (x 760'tan sonra, fotoğrafla aynı maske). Kare başına koyulaştırma kare aralarında açık şerit bırakıyordu; satırın içinde kalan katman (`.fdim`, ilk deneme) alttaki satıra taşan fotoğraf devamını koyulaştırmadığı için sınırda sert çizgi bırakıyordu (Ömer fark etti). Ölçüm sonrası: dört satırın alt sınırında fark ≤ 1,6 gri seviye.
- Yeni karo ikon `x-x-circle` (Phosphor x-circle bold, `ikonlar-ph.js` sonuna eklendi, `ik3/ik3-karo-x-x-circle.png`).
- Doğrulanacak cümleler (eskilere ek): "Hayır çıkarsa söyleriz, kurmayız", "Genel yapay zekâ servisi: firma dışındaki sunucuya gider", "Sizin yazdığınız kurala göre".

## Yeni konu satırı adayları (2026-12-21, Ömer seçti, kurulmadı)
Beyin fırtınasından Ömer 1, 2 ve 4'ü seçti:
1. **Çok dil:** "Rus müşteri sitenizi okuyabiliyor mu?" Malzeme Nexos (tr/en/ru/de/fa; adresler de çevrili, Farsça sağdan sola). `data.ts`'te Nexos'un canlı adresi yok → yerelden çekim (`Work-Restored/Nexos Investment/nexos`, Supabase; yalnız sayfa aç). Öneri: üçlü telefonda aynı ilan üç dilde, sağda Farsça ekran.
2. **Sahiplik:** "Siteyi yapan kayboldu, şifreler kimde?" B · Şema (alan adı, hosting, kod, e-posta: kimin adına). **Açık soru Ömer'de:** teslimde alan adı/hosting/kod müşteri adına mı, bazıları Piton'da mı kalıyor? Cevaba göre mesaj değişir.
4. **"Yapay zekâ site yapıyor, size ne gerek var?":** yazı + şema; başka markanın arayüzü yok; mevcut YZ satırlarından (işletmede kullanım) ayrı, konu site yapımı.
Sıra önerisi: önce çok dil (tek satır kur, onayla, sonra diğerleri). Seçilmeyenler: teklif formu, sektör serisi, SSS satırı, blog satırı, marka satırı.

## Beş yeni satır ızgarada (2026-12-21, dördüncü oturum; 41 satır, 00–41)
Ömer: "başla, bunları da bitirelim, daha revizeler gerekecek" + "kendi markamız için 1–2 satır, logo kiti, homojen aralara".
- **04 Marka · İşaret** `h:marka-isaret` · **15 Sahiplik** `p:sahip` · **20 Yapay zekâ ve site** `p:yzsite` · **34 Çok dil** `p:dil` · **38 Marka · Kit** `h:marka-kit`.
- Videolu satırların hemen üstüne satır girmedi, videolar yeniden render edilmedi. `ic-veri.js`, `proje-kare.html` `SATIR` ve `blok.html` iki liste betikle yeniden numaralandı (karga 2, satis 5, horizonte 17, ambalaj-cini 24, futurist 30, jefferson 32, fur-crm 36, grail 40).
- **Çok dil:** Nexos canlıda (`www.nexosinvestment.com`, `data.ts`'te `url` yok). Telefonlarda ana sayfa giriş bölümü (en, ru önde, de; tek telefonda fa, sağdan sola). İlan başlıkları her dilde Türkçe kalmış (ilan içeriği çevrilmemiş), bu yüzden ilan sayfası kullanılmadı ve metinde "her şey o dilde" denmedi. hreflang beş dil için HTTP `link` başlığında var. Çekim `aday/dil-c/cek-ana.mjs` (dil başına `locale` + `NEXT_LOCALE` çerezi; çerez bildirimi ve alttaki sabit düğmeler tıklanmadan gizlenir). Ekranlar `ekran/nexos-dil-<dil>-m.webp` (üstte 150 px #111). Ham çekimler `aday/dil-c/ekran/` (36 MB, repoya alınmadı). **Dikkat:** Nexos ızgarada proje satırı olarak da var (12); "aynı ürün iki satır olmaz" kuralına takılıyor mu, Ömer'e sor.
- **Sahiplik / Yapay zekâ ve site:** cihazsız konu satırları, 2. ve 3. kare `foto-sema.js` (`sahip`, `yzsite`; yeni yardımcılar `kolon`, `dortlu`), zemin `proje` rengi (232 / 250). Sahiplik Piton'un teslim politikasına dayanmıyor (müşterinin kontrol listesi), Ömer'in cevabı gelince istenirse Piton cümlesi eklenir.
- **Marka satırları:** kaynak `aday/marka-c/satir.html` (`?seffaf=1` → `kapak/out/hizmet-marka-*.png`, ızgarada `h:` türü, `HZBG`'de `isik`). Malzeme logo paketinden (`piton-docs/logo/final/`, kopyaları `aday/marka-c/gorsel/`). 3B görseller `piton-docs/logo/final/sosyal-3b.html` + `aday/marka-c/uc-b.mjs` (viewer.js ile aynı krom malzeme, saydam zemin). İşaret: hikâye · 3B krom · boyutlar (kapak/profil/uygulama gözlü, sekme küçük boy). Kit: renk + Outfit/Inter · yedek Kangal 3B · profil, telefon ikonu, sekme, açık zeminde yatay kilit.
- Doğrulanacak cümleler: "Yapay zekâ işi hızlandırır, biz de kullanırız", "Yayına sizin onayınızla çıkar", "Site kapanır" (alan adı yenilenmezse), "Başka biri devralır".

## Yayın (2026-12-21 başladı)
- Paket: `python3 aday/yayin/paket.py [başlangıç]` → `kapak/out/yayin/` (gitignore; 126 gönderi, `takvim.json`), pano `python3 aday/yayin/takvim.py` → `kapak/out/yayin/takvim.html`. Önce `kapak/out/ic.json` (komut paket.py başında).
- Sıra: en alttaki satırdan yukarı (41 → 00), satırda sağ → orta → sol, günde 2 satır (12:00, 19:00), kareler 5 dk arayla. Ömer kararları: eski gönderiler kalır, yalnız sabitleme kaldırılır (Ömer telefondan); tempo günde 2 satır; Meta'da zamanla (Instagram + Facebook).
- Açıklamalar `aday/yayin/aciklamalar.json` (sonnet ajanı yazdı, doğrulanmamış cümleler hariç tutuldu; 41-3'teki "Bu ayın bakımı…" cümlesi çıkarıldı). Cümle kararları sayfası `aday/yayin/cumleler.html` (23 cümle + 2 açıklama + 3 ek karar). Ömer'in kararları gelince kareler ve zayıf açıklamalar (özellikle 37 Özel model) yeniden yazılacak.
- Videolar: kayıt sitenin yükleme ekranıyla başlıyordu, Meta planlayıcısı kapak seçtirmiyor → paket.py videonun başına ızgaradaki kareyi 1 sn koyup 0,5 sn geçişle bağlıyor. Instagram'da video gönderiler Reels olarak çıkıyor.
- **Meta'ya girilenler:** 22 Aralık 6 gönderi (001–006: satır 41 Altyapı 12:00/05/10, satır 40 Grail 19:00/05/10), 12 kayıt takvimde doğrulandı. 007–126 de girildi (her biri planlandıktan sonra sayfada "planlandı" kontrolüyle, videolar takvimde saatle). **126/126 planlandı (22.12.2026–11.01.2027).** **Profil ve kapak (2026-12-21):** FB + IG profil fotoğrafı `logo/final/png/instagram-profil-1080.png` (Kangal p), FB kapağı A · Duvar (`aday/profil/kapak.html` → `kapak/out/fb-kapak-a.png`, 1640×624, içerik ortadaki 1100 px’te). Business Suite’ten kapak yükleme hata verdi, facebook.com’da Sayfa profiline geçilerek yüklendi; IG profili instagram.com’da hesap değiştirilerek (pitonstudios) yüklendi. Ay görünümünde 22 Ara–11 Oca her gün 6 gönderi. 25 Ara 15:00 ve 28 Ara 18:00’deki yıldızlı IG kutucukları gönderi değil, Meta’nın önerilen saat yer tutucusu. **Sıradaki:** cümle kararları gelince ilgili kare/açıklamalar düzeltilip Meta’daki planlı gönderiler güncellenecek. Videoda Planla’dan sonra composer kapanıp takvime döner; video takvime ~30 sn sonra düşer, takvimi yenileyip saatle doğrula. Pencere boyu değişince koordinat kayar: Planla ve Fotoğraf/video ekle butonlarına JS ile metinden bas (__B). Videoda Planla işlenme bitene kadar pasif: video sonrası Planla’dan önce ek bekleme koy. Yöntem: composer'da file input kancası + `file_upload`, tarih alanına klavyeyle `gg.aa.yyyy` + Enter Tab. Yükleme sınırı tek çağrıda 10,4 MB: 034 videosu crf 22 ile yeniden kodlandı (6,6 MB).
- **Marka satırları yazısız yenilendi (2026-12-22):** Ömer "metinler çok saçma, gerekirse hiçbir şey yazma" dedi. Satır 38 (23 Aralık 19:00/05/10) ve satır 04 (9 Ocak 19:00/05/10) Meta'da IG + FB olarak değiştirildi (12 kayıt, listede doğrulandı); saatler ve etiketler aynı. Kaynak: 38 → `aday/marka-d/` (seçilen A · Yazısız), 04 → `aday/marka-e/` (sade · krom · köşeli). Yüklenen kareler `yukle/*.jpg`, PNG'ler `node aday/marka-d/render.mjs` / `marka-e/render.mjs` ile yeniden üretilir. **Dikkat:** ızgara ve `paket.py` hâlâ eski `hizmet-marka-*.png` katmanlarını kullanıyor; paket yeniden üretilirse bu iki satırda eski görseller çıkar.
- Planlı gönderiyi düzenleme: takvim yalnız Facebook kayıtlarını gösterir, Instagram için İçerik → Planlananlar'da metinle ara; "..." → Gönderiyi yönet → Gönderiyi Düzenle. IG ve FB ayrı ayrı düzenlenir.
- Meta tekniği: composer `business.facebook.com/latest/composer/?asset_id=107191422260312`; dosya seçici yerine sayfada `HTMLInputElement.prototype.click` kancası (file input'u DOM'a bırakır) + file_upload. Tarih seçici: takvimde gün tıklanır, saat/dakika spinbutton'larına yazılır. Planla sonrası öne çıkarma penceresinde "Belki daha sonra".

## Reklam kiti (2026-12-31 başladı)

Yeni iş: reklam postları ve videoları. Durum, kararlar ve üretim komutları `aday/reklam-01/NOT.md`.
