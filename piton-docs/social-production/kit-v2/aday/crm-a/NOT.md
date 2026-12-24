# crm-a · v3 · Tek program (CRM / ERP) · gerçekçi ürün ekranları

**Fikir:** Tek bir örnek mobilya toptancısının programı iki cihazda, HTML/CSS ile kurulmuş arayüzle gösterilir: bilgisayarda "bugün" ekranı, telefonda tek müşterinin borcu. Odak "üç defter yerine tek program"; vaka anlatımı yok. (v1: satir-v1.png, v2: satir-v2.png)

## Metinler
- Kapak: etiket "Tek program" · "Müşteri, stok ve cari / ayrı defterlerde mi?" · "Cari, yani alacak-verecek hesabı. Hepsi tek programda dursa, bir müşterinin borcuna tek bakışta ulaşırsınız." · Kaydırın
- Orta: "Üç defter yerine tek program." · ekran: Tahsil edilecek ₺186.400 (12 müşteriden), Bugünkü sipariş 14, satırlar Doğu Bayi / Güneş Bayi / Ayşe K. · kartlar: Bugün tahsil edilen ₺42.750 (5 ödeme kasaya girdi), Azalan stok 7 ürün (Bitmeden uyarı verir)
- Sağ: "Borcu ne kadar? Cepten bakın." · telefon: Örnek Dekor Ltd. (yalnız bu karede ve "Bugün aranacak" kartında), güncel borç ₺18.450, hareketler 04 Ara / 27 Kas / 13 Kas / 02 Kas (hepsi hafta içi) · kartlar: Vadesi geçen ₺63.200 (3 müşteriden), Bugün aranacak, Vadesi gelmedi ₺123.200 (9 müşteri)
- Tutarlar: 186.400 = 63.200 + 123.200; 63.200 = 18.450 + 21.300 + 23.450; 18.450 = 33.450 − 15.000; 12 müşteri = 3 + 9. Hepsi uydurma örnek veri.

## Malzeme / lisans
- Cihaz çerçeveleri: kit `satir-02/cihaz.css` (mockups-design.com MD942 iPhone 16, MD254 MacBook Pro, Royalty Free). Ekranlar HTML, fotoğraf yok. Yazı tipleri Outfit, Inter.

## Doğrulanamayan
- Bu ekranların FurCRM'de birebir olduğu iddia edilmiyor; ekranlar tasarım örneği. "Bitmeden önce görünür" FurCRM kritik stok eşiğine dayanır (tr.json works.fur-crm). Yedek satırı çıkarıldı.

## Zayıf yerler
- Kapak dokusu çizgili defter + sıcak ışık; onaylı kapaklardaki bulanık ekran dokusu kadar yoğun değil.
- Laptop %86'ya küçüldü, ekran içeriği buna göre yeniden sıkıştırıldı (yazı ≥26 px korunarak).
- Mp4 yok (hareket görevi değil).
