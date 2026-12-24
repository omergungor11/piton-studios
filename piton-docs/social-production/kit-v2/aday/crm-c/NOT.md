# crm-c · Tek program · gerçek FurCRM ekranları (2026-12-21)

Reddedilen crm-a'nın yerine. Düzen onaylı proje satırıyla aynı (`satir-02/proje-uclu.html`): solda yazı, ortada telefon, sağda laptop. Cam kart, ışık, çizilmiş arayüz yok.

- **Ekranlar gerçek:** `cek.mjs` FurCRM canlı demosundan (fur-crm.vercel.app, demo verisi) çeker. Telefon ve laptop: Veresiye Defteri, açık taksit planı. Ekrandaki firma ve kişi adları ürünün demo verisi.
- `ekran/m-veresiye-telefon.png`: mobil çekimin üstüne 120 px boşluk eklenmiş hâli (başlık çentiğin altında kalmasın).
- Masaüstü 1100×748 çekildi (1440 yerine): yazı gönderide okunsun diye.
- Zemin: FurCRM'in menü kahvesi ailesi. Cihazlar: mevcut mockups-design katmanları (Royalty Free).
- Render: `node kapak/render.mjs "../aday/crm-c/satir.html"` → `kapak/out/satir-crm-c.png`, kopyası `satir.png`.

## Metinler (Ömer A seçeneğini seçti, 2026-12-21: odak borç değil, toplam ödeme)
Tek program · Müşteri ve ödeme takibi · "Ahmet Bey ne aldı, ne ödedi? / Defteri aramayın." · "Müşteriyi açarsınız; aldığı, ödediği ve kalanı karşınızda. Taksitle sattıysanız planı da orada." · Toplam alışveriş ve ödenen tutar · Taksit planı, ödenenler işaretli · Teklif, sipariş ve fatura tek listede · alt yazılar: "Taksit planı cebinizde. Ödenen işaretli." / "Ne aldı, ne ödedi, ne kaldı. Tek ekranda."
Ekranlar: iki cihazda da Veresiye Defteri, bir kayıt açık (taksit planı: toplam, ödenen, kalan).

## Açık
- Son metin ve ekranlar Ömer'e gösterildi, onay bekliyor. Onaylanırsa: ızgaraya alma (grup-satir, iç kareler), ekranlarda video, diğer üç konu aynı kalıpla.
- Ekranda "Demo Veri Modu Aktif" rozeti görünüyor (gizlenmedi).
- "Ahmet Bey" başlıkta örnek isim; ekrandaki demo müşteri Zeynep & Emre Kaya.
