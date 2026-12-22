# satis-c · Online satış · Ambalaj Cini mağazası (2026-12-21)

Üç tuval (3240×1350), fatura-c kalıbı: `satir.html` (kapak), `satir-2.html`, `satir-3.html`. Zemin koyu deniz yeşili (mavi proje satırı ve FurCRM kahvesi dışında).

## Kaynak (önemli)
Canlı adres (www.ambalajcini.com) şu an yalnız "Yakında açılıyoruz" gösteriyor. Ekranlar mağazanın YEREL sürümünden (http://localhost:3210, 2026-12-21, bakım modu kapalı, gerçek ürün verisi) `cek.mjs` ile çekildi. Yalnız sayfa açıldı, sepete bir ürün (Green Kutulu Alüminyum Folyo 45 cm × 50 m) eklendi; /odeme, giriş, form açılmadı. Metinlerde "canlı / yayında" denmiyor. Telefon görsellerine üstten 120 px boşluk: `ffmpeg -i m-X.png -vf "pad=iw:ih+120:0:120:color=#f7fbfc" m-X-telefon.png`.

## Ekranlar
1. Kapak: telefon = ürün sayfası (`m-urun-telefon`: fiyat ₺445,00, Stokta, %13 indirim, adet, Sepete Ekle); laptop = Sepetim (`d-sepet`: ürün, Sipariş Özeti ₺445,00, Ödemeye Geç).
2. Bulma: telefon = "folyo" arama sonuçları, 2 sonuç (`m-ara-telefon`); laptop = Kağıt Ürünleri kategorisi, sıralama düğmeleri (`d-kategori`).
3. Güven: telefon = ürün sayfasında Hızlı Kargo / 14 Gün İade / Kurumsal Fatura kutusu (`m-urun-alt-telefon`); laptop = Kargo ve Teslimat sayfası, Kısa özet (`d-kargo`).

## Metinler
Etiket (sağ üst): Online satış
1) Tür: Online satış, Ambalaj Cini mağazası · "Dükkânı kapattınız, / sipariş durdu mu? / Durmasın." · "Müşteri akşam evinden ürüne bakar, fiyatı görür, sepete atar. Dükkânın açılmasını beklemez." · Fiyat ve stok durumu ürün sayfasında · Adedi seçin, sepete ekleyin · Sepette toplam tutar hemen görünür · Alt: "Ürün sayfasında fiyat, stok ve Sepete Ekle." / "Sepette adet ve toplam tek ekranda."
2) Tür: Online satış, aradığını bulmak · "Müşteri aradığını / nasıl bulacak? / Kendi bulsun." · "Aradığı ürünün adını yazar. Karşısına fotoğraflı, fiyatlı bir liste çıkar." · Ürün adını yazın, sonuçlar gelsin · İndirimli ürün üstünde yazıyor · Fiyata ya da isme göre sıralayın · Alt: "Ürün adını yazar, sonuç gelir." / "Fiyata göre sıralayabilir."
3) Tür: Online satış, kargo ve iade · "Kargo ne zaman gelir, / ne kadar tutar? / Sayfada yazıyor." · "Teslim süresi, kargo ücreti, iade: müşterinin aklındaki sorular sayfalarda yazıyor." · Teslim süresi ve kargo ücreti açık yazılı · İade bilgisi ürün sayfasında · Firma bilgisiyle faturalı alışveriş · Alt: "Ürün sayfasında kargo ve iade." / "Teslim süresi ve kargo ücreti."

## Doğrulanmadı / dikkat
- Sepete Ekle ve sepet dışındaki akış (Ödemeye Geç, ödeme, sipariş oluşması) denenmedi; metin "sipariş alıyor" demiyor, yalnız ekranda görüneni söylüyor.
- "Müşteri akşam evinden..." örnek sahne; sitede yazan bir iddia değil.
- Kargo (₺149,90, 1-3 iş günü, ₺1.500 üzeri ücretsiz, DHL) ve 14 gün iade sitedeki mevcut metin; mağaza açılmadan değişebilir. Tuvalde rakam metin olarak geçmiyor, yalnız ekranda görünüyor.
- Ekranlarda "Güvenli sipariş", PayTR/Visa logoları, "vadeli alışveriş" ifadeleri var; metinde kullanılmadı. Telefon ekranlarındaki "Kağıt Pipet" yer tutucusu ve ürün adları gerçek katalog verisi.
- Mağaza açılış aşamasında: ürün verisi, fiyatlar ve stok açılışta değişebilir; yayından önce ekranlar yeniden çekilmeli (`node aday/satis-c/cek.mjs`).
