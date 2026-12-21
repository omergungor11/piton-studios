# fatura-c · Fatura · gerçek FurCRM ekranları (2026-12-21)

crm-c ile aynı kalıp (3240×1350; solda yazı, ortada iPhone, sağda MacBook). Zemin koyu yeşil (crm-c kahve). Ekranlar `cek.mjs` ile fur-crm.vercel.app demosundan çekildi; yalnız gezildi, hiçbir kaydet/sil/ekle düğmesine basılmadı.

## Ekranlar
- Telefon: `ekran/m-teklif-telefon.png` = "Teklif, Sipariş & Fatura" listesinde TEK-2026-0004 (Murat Öztürk) "Detaylar / Yazdır" ile açık; üstte Siparişe Dönüştür (Üretime Geç), Doğrudan Fatura Kes, Reddedildi İşaretle, Yazdır / PDF Kaydet. `m-teklif.png` ham çekim; telefon için üstüne 120 px boşluk eklendi: `ffmpeg -y -i ekran/m-teklif.png -vf "pad=iw:ih+120:0:120:color=#f5f2ec" ekran/m-teklif-telefon.png`.
- Laptop: `ekran/d-fatura.png` = FAT-2026-0001 satış faturası (alıcı, ürün satırı, KDV %20, ara toplam, hesaplanan KDV, genel toplam ₺136.800,00).
- Ekrandaki firma/kişi adları ve tutarlar demo verisi; "Demo Veri Modu" rozeti laptop kadrajında görünmüyor.

## Metinler
Sağ üst: Fatura · Tür satırı: Teklif, sipariş, fatura
Başlık: "Teklif mi verdiniz, / fatura mı kestiniz? / Aynı yerde."
Özet: "Teklifi hazırlarsınız. Müşteri onaylarsa siparişe çevirir, isterseniz doğrudan fatura kesersiniz."
Maddeler: Teklif, sipariş ve fatura tek listede · Teklifte siparişe çevir, faturayı kes · Yazdır ya da PDF olarak kaydet
Alt yazılar: "Müşteri onayladı mı? Siparişe çevirin." / "KDV ve genel toplam belgenin altında."

## Doğrulanmadı
- Siparişe Dönüştür / Doğrudan Fatura Kes düğmelerine basılmadı (veri değiştirir); teklifteki ürün ve fiyatların siparişe/faturaya otomatik geçtiği doğrulanmadı, metinde iddia edilmedi. Düğmelerin etiketi ekranda görünüyor.
- Tevkifat/KDV desteği sayfa alt başlığında yazıyor; tevkifatlı bir belge denenmedi, metinde yok.
- Faturadaki KDV %20 demo örneği (KKTC oranı değil); "Tahsilat Tamamlandı (Faturayı Kapat)" düğmesi laptop ekranında kadraj dışı.
- Yazdır / PDF çıktısının görünümü denenmedi (yalnız düğme var).
- Telefonda "Yazdır / PDF Kaydet" düğmesi sağda kesik (ürünün kendi mobil düzeni).
