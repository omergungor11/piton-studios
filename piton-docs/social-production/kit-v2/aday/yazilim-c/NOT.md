# yazilim-c · Özel yazılım (hazır program işinize uymuyorsa) · gerçek FurCRM ekranları (2026-12-21)

Kalıp crm-c ile aynı (3240×1350: yazı, iPhone, MacBook). Zemin koyu çivit (crm-c kahvesinden ayrışsın). Cam kart, parlama, çizilmiş arayüz yok.

## Ekranlar (fur-crm.vercel.app, demo verisi, giriş yok; `cek.mjs`)
- Telefon: "Üretim Takip Paneli" (Üretimde sipariş SIP-2026-0003, Chester Kadife Üçlü Koltuk, öngörülen teslim, sorumlu usta, üretim notu "Kumaş rengi özel fırtına grisi olacak, çift dikiş işlenecek."). `ekran/m-uretim.png`; `ekran/m-uretim-telefon.png` = üstüne 120 px (2x: 240 px) boşluk eklenmiş, 2162 px'e kırpılmış hâli: `ffmpeg -i m-uretim.png -vf "pad=1000:2402:0:240:color=0xF5F2ED,crop=1000:2162:0:0" m-uretim-telefon.png`.
- Laptop: "Ürünler & Varyantlar" (Ürün ve Stok Yönetimi: kumaş, iskelet/ahşap, ayak tipi, ölçü; kritik stok uyarısı). `ekran/d-urunler.png`.
- Bakılıp seçilmeyenler: Bayiler (bayi iskonto/limit/cari), Prim & Performans (kaydırıcılı prim hedefi). Bayiler ve Prim da mobilyaya/işe özgü, sonraki konu için olabilir.

## Metinler
Sağ üst: İşinize göre · Üst yazı: FurCRM: mobilyacılar için yazdığımız program
Başlık: "Kumaşı, ayağı, ölçüsü nereye yazılacak? / Sizin işinize göre."
Özet: "Hazır programlar koltuğu bilmez. Bu program mobilyacı için yazıldı: kumaşı, ayak tipi, ölçüsü ve atölyedeki sipariş kendi yerinde."
Maddeler: Kumaş, ayak tipi, ölçü kendi alanında · Atölyede siparişin ustası ve teslim tarihi · Stok azalınca uyarı
Alt yazılar: "Atölyedeki sipariş. Usta ve teslim tarihi yanında." / "Kumaşı, ayağı, ölçüsü. Stok da yanında."

## Doğrulanmadı
- "Hazır programlar koltuğu bilmez": genel iddia, tüm hazır programlar için doğrulanmadı (yalnız bu ekranlarda bu alanlar var).
- "Stok azalınca uyarı": ekranda "Kritik stok uyarısı! (Minimum: 4)" görünüyor; otomatik bildirim gönderip göndermediği doğrulanmadı (uyarı kartı olarak yazıldı).
- Ekranda "Demo Veri Modu Aktif" rozeti ve demo ürün/kişi adları var (gizlenmedi).
- Madde simgeleri crm-c'den kalma (kişi/takvim/belge); anlamla birebir örtüşmüyor, istenirse değiştirilir.
