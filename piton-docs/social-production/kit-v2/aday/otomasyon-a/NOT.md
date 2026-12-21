# otomasyon-a · Fatura (hareket) · ikinci tur (v2)
**Fikir:** Gelen kâğıt faturayı program okur (firma, tarih, tutar), deftere satır olarak yazar; insan yalnız "Kontrol edin" satırına bakıp onaylar. Gün sonu özeti kendiliğinden hazırlanır, onay insanda.
Görsel dil: yalnız fatura gerçek kâğıt (doku, kıvrım, delik, kaşe); defter ve özet koyu cam arayüz, "kâğıttan ekrana" geçiş görsel olarak da okunur. Orta kare 9,6 sn video döngüsü.

## Metinler
- Kare 1 (kapak): etiket "Fatura"; "Fatura girişi hâlâ elle mi?" (2 satır); "Faturayı okuyup deftere program yazabilir. Kaydırın, nasıl yazdığını görün."; "Kaydırın →"
- Kare 2: "Fatura gelir, defter kendi dolar." Fatura: Karaçam Hırdavat Tic. Ltd. Şti. (kurgusal) → Sayın Yeşilbahçe Pansiyon (kurgusal), No 2026/000418, 18.12.2026; Duvar boyası 15 litre 2 adet 2.500,00; Zımpara seti 4 adet 740,00; Fırça takımı 3 adet 360,00; KDV %20 720,00; Genel toplam 4.320,00 ₺ (3.600 + 720). Defter: Yıldız Kırtasiye 860,00 / Anadolu Elektrik 2.150,00 (Tamam), Karaçam Hırdavat 4.320,00 (Kontrol edin). Tarama etiketleri: Firma, Tarih, Tutar.
- Kare 3: "Gün sonu özeti hazır, onay sizde." "7.330,00 ₺" (860 + 2.150 + 4.320), "Bugün gelen 3 faturanın toplamı", "18 Aralık 2026", üç satırlık döküm, "Kontrol edin: tutar diğerlerinden yüksek, bir göz atın.", "Onayla", "Son söz sizde. Siz bakıp onaylayınca kayıt kesinleşir."

## Dosyalar
satir.html/css/js (tek kaynak), satir.png, satir-v1.png (önceki), kare.html (orta kare 1080×1350), out/kare-1080x1350.mp4 (9,6 sn, 30 fps; kare boş başlar ve biter), out/kare-1080x1350-v1.mp4 (önceki), render.mjs. satir.png = videonun 6,6 sn anı.

## Kaynak/lisans
Dış malzeme yok: fotoğraf, ikon, logo yok. Yazı tipleri kitten (Outfit, Inter). Kâğıt dokusu SVG gürültü filtresi, kaşe ve imleç SVG. Tüm firma adları kurgusal.

## Doğrulama
tr.json servicesList `automation` ve `ai-integration` ajansın bu işi sunduğunu karşılıyor. Doğrulayamadığım: "kâğıt faturadan okuma" ayrı bir hizmet kalemi olarak yazılı değil, ai-integration kapsamında örnek. Hız/yüzde/hata oranı iddiası yok.

## Zayıf yerler
- Video, durağan kareyle zemin olarak aynı kodla çiziliyor; H.264 sıkıştırması yüzünden kenarda ±8 seviyeye kadar fark olabilir.
- Tarama anında "Tarih" etiketi tablo başlığının üstüne kısa süre biniyor.
- Fatura kareden taşıyor (yakın plan, üst kısım kırpık); bilinçli.
- Sağ kare statik (video değil).

## Üçüncü tur (v3)
Önceki: satir-v2.png, out/kare-1080x1350-v2.mp4. Uçan etiketler opak kopya, sırayla (Tarih, Firma, Tutar); uçuşta defter ve kâğıt gövdesi kısılır, bittikten sonra tam koyuluğa döner; kâğıttaki firma/tarih/tutar hiç solmaz. Kâğıt aşağı alındı, kaşe kâğıdın içinde. Kapağa lamba ışığı + silik defter çizgisi. satir.png = videonun 6,6 sn anı.
Düzeltilmedi: 'Örnek' öneki (firmalar kurgusal, NOT'ta yazılı); KDV oranı KKTC için doğrulanmadı.
