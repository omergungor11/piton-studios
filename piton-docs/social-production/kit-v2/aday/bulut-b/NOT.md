# bulut-b — Fotoğraf + arayüz (konu: yedek / bulut)

**Fikir.** Bütün kayıt dükkândaki tek bilgisayarda (tek kopya); çözüm: kayıtlar internette güvenli bir yerde durur, günlük otomatik yedek alınır, kepenk inikken de telefondan açılır. "Bulut" kelimesi hiç kullanılmadı; satır etiketi "Yedek".

## Metinler
- Kare 1 (kapak): etiket "Yedek" · "Tüm kayıtlar tek bilgisayarda mı?" · "Bozulursa ya da çalınırsa hepsi gider. Kaydırın, kayıtlarınızı nasıl güvene alacağınızı görün." · "Kaydırın"
- Kare 2: kart "Bu bilgisayarda — Müşteri defteri 1.284 · Stok listesi 3.920 · Cari hesaplar 212 · Kopya sayısı: 1" · başlık "Tek makine, tek kopya."
- Kare 3: chip "Evdesiniz / Her yerden açılır" · telefon ekranı (Dükkân kapalı, Bugünün özeti, Bugünkü satış 18.450 ₺, Veresiye defteri 12 kişi, Azalan stok 4 ürün, Yarınki sipariş 3, Alınacak ödeme 7.200 ₺, sekmeler Satış/Müşteri/Stok) · chip "Günlük otomatik yedek" · başlık "Kepenk inik, kayıtlar telefonda."
- Ekrandaki bütün sayı ve adlar örnektir, gerçek firma/müşteri yok.

## Fotoğraflar (ticari kullanım serbest, atıf gerekmez; lisansı kaynağından okundu)
- `foto/pc.jpg` (kare 2): Ansel Lee, Pexels. https://www.pexels.com/photo/vintage-computer-on-wooden-desk-17269117/ — Pexels License (https://www.pexels.com/license/: ticari kullanım serbest, atıf şart değil; kimse onaylıyormuş gibi gösterilmez). Görünür marka logosu yok; kitaptaki "Accounting" genel kelime. 2400 px.
- `foto/kepenk.jpg` (kare 3): DiePhotoPotato, Pexels. https://www.pexels.com/photo/light-reflection-on-a-rolling-shutter-door-10499011/ — aynı Pexels License. Sol kenarda uzak, tanınmaz bir siluet var (yüz yok); plaka/logo yok. 2400 px.
- Tonlama: CSS ile karartma, kenarlarda zemine erime; piksel dosyalara dokunulmadı.
- Cihaz: kitin iPhone 16 mockup'ı (satir-02/cihaz.css); ekran içeriği `ekran.html` → `ekran.png` (kendi çizimim, marka yok).

## Doğrulama (tr.json servicesList)
- Dayanak: `cloud-ecosystem` (Google Cloud/Vercel üzerinde altyapı kurulumu, izleme, dokümantasyon, devir) ve `maintenance-support` ("Yedekleme": barındırma sağlayıcılarının günlük otomatik yedeği üzerine kurulu). "Günlük otomatik yedek" bundan geliyor.
- Doğrulanamayan / dikkat: (1) Ajans esnaf için "dükkân bilgisayarını buluta taşıma" diye paketlenmiş bir hizmet yazmıyor; satır bu hizmeti web uygulaması/özel yazılım + barındırma + yedek bileşimi olarak anlatıyor. (2) "Her yerden açılır / telefonda" web uygulaması ve PWA hizmetinden çıkarım, bu kayıt tipi için ayrı bir vaka yok. (3) Şifreleme, "çalınmaz" gibi güvence yazılmadı.

## Zayıf yerler
- Kare 2 fotoğrafı bilinçli karanlık/sıcak; Instagram'ın küçük önizlemesinde bilgisayar ile kitap yeterince ayrışmayabilir.
- Kare 3'te kepenk fotoğrafı Almanya'da çekilmiş; yerel his vermiyor (Kıbrıs/İstanbul alternatifleri aday listesindeydi ama daha az net).
- Telefon ekranı yazıları ölçek nedeniyle bitmiş kare üzerinde ~28 px; sınırda.
- Kapağın alt-sol yarısı boş (mevcut satırlarla aynı düzen).
