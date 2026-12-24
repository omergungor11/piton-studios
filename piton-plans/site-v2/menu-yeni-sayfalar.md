# Menüye üç yeni sayfa (2026-12-23)

Sıra Ömer onaylı, her biri ayrı yayınlanır.

1. **Sektörler (TASK-140): yapıldı.** Yön B1, bağlantı şeması. Taslak: `sektorler-yonleri/b2-ag.html#v1`. Zemin koyu: taslaktaki beyaz zemini Ömer "çok patlıyor" diye geri çevirdi.
2. **Konseptler / Lab (TASK-138).** Konsept projelerin sergisi. Menüde Projeler'in alt öğesi; Projeler'den ve footer'dan da ulaşılır. Yön C seçildi: site sayfanın içindeki pencerede canlı çalışır, yanında denenecek tek şey yazar (`konseptler-yonleri/c-dene.html`).
3. **Ücretsiz site kontrolü (TASK-139).** Menüde. İki aşama birlikte: kendi hızlı kontrolümüz (HTTPS, başlık, açıklama, WhatsApp/telefon linki) hemen, Google PageSpeed puanları ardından gelir. Kota dolarsa sayfa kendi kontrolüyle çalışmaya devam eder.
   - Yön A · Tarama seçildi (`kontrol-yonleri/a-tarama.html`). Örnek site düğmesi olmaz; ziyaretçi kendi adresini yazar.
   - Ekran görüntüsü: Lighthouse masaüstü ölçümünün `fullPageScreenshot` alanı 1350 px genişlikte (lokalde denendi), telefon ölçümününki 412 px. Animasyonla gelen görseller karede eksik kalabiliyor. Lokal ölçümler 27–38 sn sürdü.
   - Anahtarsız PageSpeed isteği 429 döndü (günlük sınır 0): Google API anahtarı gerekir, Ömer açar. Anahtarlı kotanın ücretsiz sınırı doğrulanmadı.
   - Ziyaretçinin verdiği adres sunucudan çekilir: iç ağ adresleri engellenmeli (SSRF), hız sınırı olmalı.
   - Gizlilik metni (3 dil) ve `LEGAL.updated` birlikte güncellenir. Telefon menüsü 9 satıra çıkar.

## Sektör eklerken

- `sectors.ts` + `slugs.ts` + 3 dilde `sectorItems.<slug>` (`short` = şemadaki kısa ad).
- `inner/sector-map.css` içindeki 19 sayısı sektör sayısıdır: satır yüksekliği ondan hesaplanır, şema tek ekrana sığar.
- Şemadaki görsel `public/v2/images/river/<proje>.webp`; `previews.desktop` olmayan proje görünmez, yerine kırmızı kart çıkar.
- `content:check` sektörleri denetlemez.
