// Gönderilerin iç kareleri: ic.html (liste) ve blok.html (ızgaranın altında kutucuklar) ikisi de buradan okur.
// Biçim: [ızgaradaki satır no, satır adı, iç kare klasörü, [dosya adı, yeni kapak başlığı, uyuşmazlık notu]]
// Dosya: out/ic-<dosya adı>-<2..n+1>.png; kapak ızgara render'ından (out/grup-satir-NN.png) kesilir.
window.IC = [
    ["01", "Karar", "satir-07", [["07-1", "Hazır site mi, size özel site mi?", ""], ["07-2", "Kiralık mağaza mı, kendi mağazanız mı?", ""], ["07-3", "Uygulama şart mı, site yeter mi?", ""]]],
    ["03", "Vaka", "satir-06", [["06-1", "Her gün aynı işi tekrar tekrar mı yapıyorsunuz?", ""], ["06-2", "Gel Gez Gör, ilandan paylaşıma otomatik.", ""], ["06-3", "FurCRM, müşteri ve cari tek ekranda.", ""]]],
    // Online satış: yalnız ilk gönderi kaydırmalı (kapak/ic-satis.sh), mockup gönderileri tek kare
    ["04", "Online satış", "", [["st-1", "Dükkânı kapattınız, sipariş durdu mu?", "Tüm içerik bu gönderide: kapak + 6 kare", 6], ["st-2", "Ürün sayfasında fiyat, stok ve Sepete Ekle.", "Tek kare, kaydırma yok", 0], ["st-3", "Sepette adet ve toplam tek ekranda.", "Tek kare, kaydırma yok", 0]]],
    ["05", "Stüdyo", "satir-05", [["05-1", "Teklifi veren de, tasarlayan da aynı kişi.", ""], ["05-2", "Altı adımda fikirden yayına.", ""], ["05-4", "Karşınızda tek muhatap.", ""]]],
    ["09", "Arama", "satir-04", [["04-1", "Müşteriniz artık yapay zekâya da soruyor.", ""], ["04-2", "Yapay zekâ sizi öneriyor mu?", ""], ["04-3", "Siteniz yapay zekâya hazır mı?", ""]]],
    ["11", "Fiyat", "satir-03", [["03-1", "Bir site ne kadar tutar?", ""], ["03-2", "Fiyatı ne belirler?", ""], ["03-3", "Yayından sonra: aylık hizmetler.", ""]]],
    ["14", "Müşteri yolu", "satir-01-v2", [["01-1", "Ziyaretçi geliyor, telefon çalmıyor.", ""], ["01-2", "Önce müşterinin yolu, sonra tasarım.", ""], ["01-3", "Sipariş, ödeme ve kargo tek yolda.", ""]]],
    ["17", "WhatsApp", "", [["08-1", "Müşteri gece yazdı, cevap sabaha kaldı.", ""], ["08-2", "Siz uyurken müşteriye cevap gidiyor.", ""], ["08-3", "Aynı soruya yüz kere cevap yazmayın.", ""]]],
    ["20", "Reklam", "", [["09-1", "Reklam veriyorum ama arayan yok.", ""], ["09-2", "Reklam getirir, site ikna eder.", ""], ["09-3", "Reklama verdiğiniz para kime gidiyor?", ""]]],
    ["22", "Harita", "", [["10-1", "Yakınınızda arayan sizi buluyor mu?", ""], ["10-2", "Haritada görünüyor musunuz?", ""], ["10-3", "Haritadaki bilgileriniz eksiksiz mi?", ""]]],
    ["26", "Hız", "", [["11-1", "Siteniz telefonda kaç saniyede açılıyor?", ""], ["11-2", "Site geç açılırsa müşteri bekler mi?", ""], ["11-3", "Kendi sitenizi şimdi deneyin.", ""]]],
    ["28", "Instagram", "", [["12-1", "Instagram'ım var, site de lazım mı?", ""], ["12-2", "Profildeki bağlantı nereye gidiyor?", ""], ["12-3", "Instagram tanıtır, site işi bağlar.", ""]]],
    ["31", "Randevu", "", [["13-1", "Randevu defteri hâlâ kâğıtta mı?", ""], ["13-2", "Aynı saate iki kişi yazılmaz.", ""], ["13-3", "Randevuyu kim hatırlatıyor?", ""]]],
    // Tek program (FurCRM): yalnız ilk gönderi kaydırmalı, tüm içerik orada (kapak/ic-fur-crm.sh); mockup gönderileri tek kare. Dördüncü alan = iç kare sayısı (yoksa 2)
    ["32", "Tek program", "", [["fc-1", "Ahmet Bey ne aldı, ne ödedi?", "Tüm içerik bu gönderide: kapak + 6 kare", 6], ["fc-2", "Taksit planı cebinizde.", "Tek kare (video), kaydırma yok", 0], ["fc-3", "Ne aldı, ne ödedi, ne kaldı.", "Tek kare (video), kaydırma yok", 0]]],
    ["34", "Eski site", "", [["14-1", "Siteniz güncel mi, yoksa eskidi mi?", ""], ["14-2", "Eskidiğini ne ele verir?", ""], ["14-3", "Güncellemek mi, baştan mı?", ""]]],
  ];
