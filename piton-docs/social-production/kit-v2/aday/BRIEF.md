# Aday satır brief'i (2026-12-21)

Piton, KKTC ve Türkiye'de yerel işletmelere site, özel yazılım, CRM/ERP, bulut ve yapay zekâ işleri yapan bir dijital ajans.
Instagram profil ızgarası satır satır kuruluyor: her satır 3 gönderi (her biri 1080×1350), yan yana 3240×1350 tek parça okunur.
Sen bu ızgara için **tek bir yeni konu satırının tek bir tasarım adayını** üreteceksin. Aynı konuya başka bir ajan başka bir görsel dille bakıyor;
Ömer (ajans sahibi) ikisini yan yana görüp seçecek. Amaç çeşitlilik: mevcut satırlara benzeyen bir şey üretirsen aday elenir.

## Çıktı
- Yalnız kendi klasörüne yaz: `kit-v2/aday/<görev-adın>/`. Başka hiçbir dosyayı değiştirme. **Git komutu çalıştırma.** Paket kurma. Başkasının process'ini öldürme.
- `satir.html`: 3240×1350'lik tek sahne; içinde üç kare (0–1080, 1080–2160, 2160–3240). Her kare tek başına da bir Instagram gönderisi olarak anlamlı olmalı.
- `satir.png`: sahnenin 3240×1350 render'ı. Render'ı kendin al (aşağıda nasıl).
- Hareket görevinde ek olarak ilgili karenin 1080×1350 mp4'ü (aşağıda nasıl).
- `NOT.md`: kısa. Satırın fikri (2 cümle), üç karedeki bütün metinler, kullandığın her dış malzemenin kaynağı ve lisansı, doğrulayamadığın iddialar, kendi gördüğün zayıf yerler.

## Satırın yapısı (mevcut düzen, uy)
- **Sol kare = kapak:** sol üstte piton yazı işareti, altında kırmızı noktalı küçük konu etiketi, büyük iki satırlık soru (ikinci yarısı soluk), bir-iki cümlelik alt yazı, sol altta "Kaydırın →".
- **Orta ve sağ kare = görsel:** üstte görsel, altta tek satırlık başlık kutusu (ilk yarı beyaz, ikinci yarı soluk; en çok ~30 karakter).
- Bunun birebir nasıl kurulduğunu oku: `kapak/satirlar.html` (ROWS ve şablon), `kapak/kapaklar.html` (stiller, `.post`, `.vis`, `.panel`, `.copy`, `.t-h1`, renk değişkenleri, fontlar: Outfit başlık, Inter gövde).
  Kendi dosyanda bu stilleri kopyalayarak kullan (kapaklar.html'i değiştirme). Kapak karesinin yazı düzeni mevcut satırlarla aynı kalsın; yaratıcılık görselde ve fikirde.
- Onaylı satırlara bak (kalite çıtası ve dil): `kapak/out/grup-satir-12.png` (Reklam), `-14` (Harita), `-15` (Hız), `-17` (Instagram), `-13` ve `-21` (proje satırları, cihaz mockup'lı).
- Cihaz mockup'ları hazır: `satir-02/cihaz.css` (`.iphone > img`, `.macbook .lid > img`; boyut `font-size` ile ölçeklenir). Kendi çizdiğin cihaz çerçevesi kullanma.
- Zemin koyu (#060607 civarı) ve satıra özgü bir ışık/renk taşır. Vurgu rengi kırmızı `#c4202f`, idareli.

## İçerik kuralları (ihlal eden aday elenir)
- Okur esnaf ve yerel işletme sahibi: berber, mobilyacı, emlakçı, toptancı, klinik. **Teknik terim yok** (API, entegrasyon, SaaS, dashboard, cloud-native, modül, otomasyon akışı vb.). "Program", "ekran", "defter", "yedek" gibi kelimelerle konuş. Doğal Türkçe, doğru Türkçe karakterler.
- **Uydurma yok:** uydurma müşteri, müşteri sözü, yüzde, "3 kat hızlı", "%40 tasarruf" gibi rakamlar yasak. Arayüz içindeki örnek veriler (ürün adı, tutar, tarih) örnek olduğu belli, sıradan değerler olsun; gerçek firma adı yazma.
- Ajansın gerçekten sunduğu şeyi söyle. Doğrula: `/Users/arlec/Work-Restored/piton-studios/src/messages/tr.json` → `servicesList` (erp-crm, custom-software, cloud, automation, ai-integration vb.) ve `works` (gerçek iş örnekleri: `fur-crm`, `gel-gez-gor`, `nexos-investment`, `ambalaj-cini`). `src/lib/data.ts` da var. Büyük dosyalar: python/jq ile ilgili anahtarı çek, tamamını okuma.
- **Başka markanın logosu ya da tanınır arayüzü yok** (Excel, WhatsApp, Google Drive, iCloud, ChatGPT vb. çizilmez). Kelime olarak geçmesi gerekiyorsa en fazla düz yazıyla.
- Kapak sorusu okuyanın kendi derdini söylemeli ("Müşteri, stok ve cari hâlâ ayrı defterlerde mi?" gibi); ajansı övmez.
- Mevcut satırlar zaten şunları anlattı, tekrar etme: müşteri yolu, site fiyatı, yapay zekâ araması, stüdyo, vaka (Gel Gez Gör, FurCRM), hazır site/özel site, WhatsApp otomatik cevap, reklam, harita, hız, Instagram, randevu, eski site.

## Kalite çıtası
Ömer hızlı ve kaba işi reddediyor ("çok amatör"). Yayına hazır tek bir satır bekleniyor: hizalar temiz, boşluklar dengeli, tipografi hiyerarşisi net, görselde gerçek ayrıntı.
- **"Koyu panel + madde listesi" kalıbını kullanma**; ızgarada ondan fazlasıyla var. Sana verilen görsel dili sonuna kadar götür.
- Görsel kareyi doldur: görsel alanın (yaklaşık y 120–1100) büyük kısmı kullanılmalı, öğeler asılı ve küçük kalmamalı.
- Küçük yazı en az 26 px (telefonda okunmalı). Kareden taşan, kesilen, üst üste binen yazı olmamalı.
- **Kendi render'ına bak ve en az iki tur düzelt.** PNG'yi Read ile aç (gerekirse `ffmpeg -i satir.png -vf scale=1800:-1 kucuk.jpg` ile küçült, ayrıntı için `crop`). Onaylı satırlarla yan yana koyup karşılaştır. İlk çıkan hâli teslim etme.
- Emin olmadığın yerde güvenli olanı değil, daha iddialı olanı seç; ama okunabilirliği ve kuralları bozma.

## Render nasıl alınır
- `kapak/render.mjs` kitin render betiği: kendi küçük sunucusunu açar (`/satir-02/…`, `/assets/ekran/<slug>.webp`, `/ekran/…` gibi yolları bağlar) ve `data-id` taşıyan öğeleri PNG'ye çeker. Önce onu oku; dosyan onunla çalışıyorsa onu kullan
  (`node kapak/render.mjs "../aday/<görev>/satir.html"`; çıktı `kapak/out/` altına düşer, kendi klasörüne **kopyala**, `kapak/out/`taki başka dosyalara dokunma).
- Uymuyorsa kendi klasörüne küçük bir Playwright betiği yaz: `import { chromium } from "<kit>/node_modules/playwright-core/index.mjs"`, `chromium.launch({ channel: "chrome" })`.
- Proje ekran görüntüleri: `/Users/arlec/Work-Restored/piton-studios/public/assets/previews/desktop|mobile/<slug>.webp` ve `kit-v2/ekran/`.
- Hareket: `sahne-video.mjs` bir sayfayı kare kare videoya çevirir; sayfa `window.DUR` (saniye) ve `window.frame(t)` (t saniyedeki hâli çizen, async olabilen fonksiyon) sunar. CSS animasyonu/zamanlayıcı kullanma, her şeyi `t`'den hesapla. Örnek: `hareket/proje-kare.html`. Kullanım: `node sahne-video.mjs "aday/<görev>/kare.html" --w 1080 --h 1350` (çıktı adı ve yeri için betiği oku; `--shot 3` yalnız o saniyenin PNG'sini verir, önce onunla dene). Döngü 6–10 sn, sonu başına bağlanmalı.
- Fotoğraf: yalnız ticari kullanıma açık, atıf gerektirmeyen kaynak (Unsplash ya da Pexels lisansı). Lisans sayfasını kaynağından oku, dosyanın sayfa adresini ve lisansını `NOT.md`'ye yaz. Tanınır yüz, marka logosu, plaka içeren fotoğraf seçme. Dosyayı kendi klasörüne indir (`curl`), 2400 px'i geçmesin. Yapay zekâ ile görsel üretme.

## Rapor
Son mesajında kısa yaz: satırın fikri, üç karenin başlıkları, dosya yolları, kendi gördüğün zayıf yerler, doğrulayamadıkların. Render'a kaç tur baktığını ve neyi düzelttiğini söyle. Çalışmayan ya da yarım kalan bir şey varsa açıkça yaz.

## İkinci tur (2026-12-21): seçilen adayı geliştirme
Ömer ilk tur adaylarını gördü ve dört satır seçti: `crm-a`, `yazilim-b`, `bulut-a`, `otomasyon-a`. İkinci tur ajanı mevcut klasörü devralır.
- Önce klasördeki `satir.html`, `NOT.md` ve `satir.png`'yi incele. Başlamadan `satir.png`'yi `satir-v1.png` olarak kopyala (video varsa onu da `-v1` ekiyle); Ömer önce/sonra karşılaştıracak.
- Sıfırdan başlamak serbest ama fikir ve metnin özü korunur; amaç işçiliği yükseltmek: tipografi, boşluk, derinlik, ayrıntı, okunurluk. Bitince v1 ile yan yana koy; v2 açıkça daha iyi değilse devam et.
- Diğer üç seçili satırın `satir.png`'sine de bak: dört satır ızgarada art arda değil ama aynı profilde duracak; birbirinin kopyası gibi görünmesinler, aynı örnek işletme/ad tekrar etmesin.
- Video `sahne-video.mjs` ile yeniden üretilir (renk etiketi düzeltildi). Video karesinin zemini, satir.png'deki aynı karenin zeminiyle piksel piksel aynı olmalı; ızgarada sınırda çizgi çıkmasın.
- Yukarıdaki bütün kurallar geçerli. Raporda v1'e göre neyi değiştirdiğini maddeler hâlinde yaz.

## Üçüncü tur (2026-12-21): inceleme bulgularını uygulama
İki inceleme raporu var: `/private/tmp/claude-501/s/482084994432/scratchpad/inceleme2-metin.md` ve `.../inceleme2-gorsel.md`. İkisini de oku, kendi satırınla ilgili bölümleri ve sondaki ortak listeleri uygula.
- Başlamadan `satir.png`'yi `satir-v2.png` olarak kopyala (video varsa `-v2` ekiyle). `-v1` dosyalarına dokunma.
- Yüksek ve orta önemli her bulguyu ya düzelt ya da raporda neden düzeltmediğini yaz. "Öneri" diye işaretlenenler senin takdirinde. Raporun önerdiği metin kötüyse daha iyisini yaz; esnaf dili ve uydurma yok kuralları geçerli.
- Bu tur yeniden tasarım değil, temizlik: onaylanan yönü, fikri ve kompozisyonun ana hatlarını değiştirme.
- Bitmiş karede cihaz ekranı içi dahil 26 px altı okunacak yazı kalmasın (dekoratif mikro ayrıntı hariç).
- Kapak karesinin alt yarısı onaylı satırlara göre boş ve dokusuz bulundu: onaylı kapaklara bak (`kapak/out/grup-satir-12.png`, `-15`, `-17` sol kareleri) ve zemine satıra özgü, sakin bir ışık/doku ver; yazı düzenine dokunma, yeni öğe ekleme.
- Render'a tekrar bak (kare kare kesip tam boy), videoda saniyede 2 kare çıkarıp hepsine bak. Raporda her bulgu için "düzeltildi / düzeltilmedi (neden)" listesi ver.
