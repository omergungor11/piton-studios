# reklam-01 · ilk reklam (2026-12-31 başladı)

Hedef (varsayım): yerel işletme sahibi WhatsApp'tan yazsın. Mevcut 126 gönderi 11 Ocak'ta biter, ona dokunulmaz.

- `yonler.html` birinci tur (repo kökünden HTTP ile). Ömer: B en iyisi; A'nın görseli değişsin, hizmetler anlatılsın; C'ye mockup girsin.
- `tur-2.html` ikinci tur. Ömer üç yönü de beğendi: varyasyonlarını üret, ayrıntı ekle, son hâline getir. B açılışı için alevli burger videosunu seçti.
- `tur-3.html` üçüncü tur: B restoran videosu + 11 varyasyon × 2 boy (B 4 sektör, A 4 meslek, C 3 paket). **Eleme ve onay bekliyor.**
- `tur-4.html` dördüncü tur: Ömer hamburger videosunu çok beğendi, aynı kalıpta 2–3 içerik daha istedi. Emlak (Nexos), sigorta (Alp Sigorta), mobilya (Kabizzu) için üçer açılış adayı. Seçilenler: akşam havuzu (19086476), ıslak yolda trafik (35584072, marka tabelası 10. sn'den sonra girer, 3. sn'den kesildi), el işçiliği (5972923).
- `tur-5.html` beşinci tur: dört bitmiş video × 2 boy. Telefona durum çubuğu (saat, çekim, wifi, pil) eklendi: `reklam.html` → `DU`, `ortak.css` → `.durum`; site 59 pt aşağıdan başlar.
  Ömer dört videoyu beğendi, yalnız metinlerin düzeltilmesini istedi. Metin kalıbı: kısa durum cümlesi, tek soru (videolar arasında tekrar etmez), "… sitesini biz yaptık / Bu örnek siteyi biz tasarladık. Sizinkini de yapalım.", "WhatsApp'tan yazın" + numara, "10.000 TL'den başlayan fiyatlarla".
- `tur-6.html` altıncı tur: Ömer dört videoya beş yeni sektör ekletti, toplam 9: kuyumcu (Favori), kahveci (Coffi), film (Cinetic), gıda (Daily Food), danışmanlık (Evolve). Seçilen açılışlar: taşlar ve altın (8516633, beyaz zemin karartıldı), kavurma kazanı (17645750), kırmızı set (41431284, 1080×1620 olduğu için dik boyda büyütülür), süt sıçraması (30285241), masada görüşme (5637934, 6,3. sn). Arka plan kareleri aynı videolardan: `foto/kare-<id>.jpg`. Dokuzu birlikte `tur-7.html`. Bunlar başka stüdyoların tasarımını örnek alan konseptler: metin "biz kodladık", "tasarladık" değil. Ekranda gerçek marka görünenler: Coffi (Delta Cafés logosu ve paketleri), Daily Food (Dairy Food Bulgaria), Cinetic (Cinetic Creatives ve filmleri); ücretli reklamdan önce Ömer karar verecek. Favori (ORSA) ve Evolve (Tandrel) kurgusal adlı.
- **Arka plan durmaz** (Ömer, 31 Aralık): telefon gelince arkadaki çekim donmaz, aynı çekim yaklaşık yarı hızda akmaya devam eder. `birlestir.py`: `YAVAS` hız, `KOYU` yan yazı için karartma, `YAKLAS` sonu durulan çekimde yavaş yaklaşma. `k`/`w` katmanları saydam zeminli. Dokuz video iki boyda böyle üretildi; durağan kareler `foto/kare-<id>.jpg` kullanır.
- `tur-8.html` sekizinci tur: Ömer metinleri daha doğal istedi ("durum + soru" kalıbı dokuz videoda tekrar ediyordu). Üç konuşma tarzından **"müşteri konuşuyor"** seçildi: ilk söz açılışta, ikincisi telefonla gelir (`V` içinde `|` ile ayrılır, ikisi de tırnakta). Yan yazı: "… biz yaptık / tasarladık / kodladık. Size de yapalım mı?", fiyat "… TL'den başlıyor". Dokuz video iki boyda bu metinle üretildi; yukarıdaki eski metin kalıbı geçersiz. Elenen iki tarzın kareleri `out/ses/`.
- `tur-9.html` dokuzuncu tur (1 Ocak): Ömer dokuz videoyu beğendi, iki tane daha istedi: **Ambalaj Cini** (internetten satış) ve **Karga** (fotoğrafçı). Üçer açılış adayı; koli adayları elendi. Karga gezisi çekildi (`kare/karga`, "Vogue Italia" ve "Numéro" yazıları ekrana girmeyecek şekilde). Ambalaj gezisi seçimden sonra yerel mağazadan çekilecek (yol: `DEVAM.md` "Ekranlar yerel sürümden"); reklam, mağaza açılmadan yayınlanmaz. Metin telefonun üstünde en çok 3 satır: ikinci söz tek satıra sığmalı.
- `tur-10.html` onuncu tur: **Karga bitti** (açılış: turuncu ışıkta kumaş, 10507616; iki boy). Ambalaj Cini'de Ömer koli yerine "sızdırmaz kap, streç film" istedi; gerçek katalogda (1 Ocak, 6 ürün: 2 folyo, pişirme kâğıdı, eldiven, kâğıt havlu, tuvalet kâğıdı) ikisi de yok, koli de yok. Koddaki seed verisi katalog değildir. Adaylar: folyoya sarılan yemek (4253720, telefonda folyo ürünü açılır) ve kaplara dökülen sos (11797448, söz "Paket siparişi çoğaldı."). Seçilen: **folyo** (4253720); video iki boyda bitti, on bir video birlikte `tur-7.html`. Telefon gezisi çekildi: `kare/amb-ana` + `kare/amb-urun`. Ürün eklenirse gezi yeniden çekilir.
- `tur-11.html` on birinci tur: Ömer bir site daha istedi (toplam 12). **VELAIR** önerildi, telefon gezisi çekildi (`kare/velair`); açılış adayları gece uçak penceresi (18824881), jet kabini (6700090, telefon gelince yüz yazının arkasında kalıyor), motor (16403223). Seçilen: **motor**; ilk söz ("Sabah Londra'da olmalıyım") reddedildi: VELAIR jet satar, söz yolcunun değil alıcının ağzından olmalı ("Bir jet almayı düşünüyoruz." → "İçini görebilir miyiz?", ardından kabin açılır); video iki boyda bitti, on iki video birlikte `tur-7.html`. 3B site olduğu için bant fiyatı yazılmaz.
- **Yayın planı (1 Ocak):** `takvim.html` (kaynak `paylasim.json`): 12 video, 12 Ocak – 6 Şubat, salı/perşembe/cumartesi 19:00, her hafta bir ızgara sırası. Metinler işletme sahibine seslenir: onun müşterisinin yaşadığı an → ne kazanır → fiyat → WhatsApp'tan ne göndereceği. Etiket: 2 sektör + #webtasarım + 2 şehir (istanbul, ankara, eskişehir, bilecik, girne dönüşümlü); #Kıbrıs/#KKTC yok, metinde bölge adı yok (Ömer). **Ömer'in metin ve tarih onayı bekliyor; Meta'ya hiçbiri girilmedi.** Sıra: hazır beş video önce, izin bekleyenler sonra.
- `reklam.html?ad=<anahtar>&h=1350|1920` tek kaynak (metinler `V` nesnesinde), ölçüler `ortak.css`.

İki sonnet agent'ı inceledi (metin, tasarım); uygulananlar: 10.000 TL yalnız hazır temalı site için yazılır, randevu/program anlatan karelerde fiyat yok; `ı` (U+0131) latin aralığına eklendi; Alp Sigorta ekranı "Teklif alın" sayfası oldu (anasayfada başka marka adı ve portre vardı).
Bilinen: `aday/` altındaki eski ızgara satırlarının font tanımında `U+0131` yok, "ı" yedek yazı tipinden geliyor; 11 Ocak'a kadarki planlı gönderilerin bir kısmında bu küçük fark var.

Üretim (kit-v2 içinden, `T` = geçici klasör):
```
python3 -m http.server 4178 --bind 127.0.0.1
node aday/reklam-01/ekran-cek.mjs <ana|menu|nexos-villa|alp-kasko|alp-teklif|kabizzu-ana>  # telefon ekranı kareleri, 2x, sanal saat
node aday/reklam-01/render.mjs http://127.0.0.1:4178 aday/reklam-01/out b-restoran,…     # görseller, iki boy
node aday/reklam-01/katman.mjs http://127.0.0.1:4178 T b-emlak                          # video katmanları, reklam başına ayrı T
python3 aday/reklam-01/birlestir.py emlak 1350 T & python3 aday/reklam-01/birlestir.py emlak 1920 T  # video; sayfayı kare kare çekmekten çok daha hızlı
```

Pexels (repoda değil, ticari kullanım serbest). İndirildi: `foto/pexels-34973505.jpg` (w=2400), `foto/pexels-5974396.jpg` (w=2400), `foto/pexels-video-35636124.mp4` (videos.pexels.com/video-files/35636124/15102399_1080_1920_30fps.mp4).
İndirme onayı bekleyen, taslakta canlı yüklenen: emlak 31751017, sigorta 1697096, mağaza 7019212, fırın 9621723, oto 8985664, kuaför 7697712.

**3 Monkey ve Kabizzu konsept çalışmamızdır, müşteri işi değil:** reklamda "… için yaptık" yazılmaz, "Bu örnek siteyi biz tasarladık" yazılır. Nexos, Alp Sigorta ve Ambalaj Cini gerçek müşteri.

Yayından önce: 3 Monkey, Nexos, Alp Sigorta ve Ambalaj Cini'den reklamda kullanım onayı; ambalajcini.com bakım modundan çıkmalı (2026-12-31'de "Yakında açılıyoruz"). Fiyatlar `tr.json` → `pricingPage` ile aynı olmalı.
