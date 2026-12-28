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

   **Durum (2026-12-23): canlıda** (`9ff8759`). Beklerken kalem site planı çizer (`inner/blueprint.ts`), görüntü gelince plan siteye dönüşür.
   - Canlı ölçüm süreleri: sade site 5–10 sn; 3 Monkeys'te puanlar 13–77 sn, masaüstü görüntüsü 35–145 sn, bir denemede 170 sn'de de gelmedi. Süre aynı sitede bile çok değişiyor.
   - Önizleme adresi Vercel girişi istiyor, lokalde anahtar yok: gerçek Google yanıtı yalnız canlıda denenebildi.

   Açık konular (Ömer "şimdilik gerek yok" dedi, sormadan yapma):
   - Masaüstü görüntüsü geç kalırsa hazır olan telefon görüntüsüne erken geçmek; yedek görünümde boş telefon ekranlarını gizlemek.

   Araştırılmadı:
   - pitonstudios.com 170 sn'de ölçülemiyordu; çözüldü (TASK-148, `webgl-yazilim-render.md`).
   - React #418 uyarısı bazı canlı açılışlarda çıkıyor, sayfa çalışıyor.

## Sektör eklerken

- `sectors.ts` + `slugs.ts` + 3 dilde `sectorItems.<slug>` (`short` = şemadaki kısa ad).
- `inner/sector-map.css` içindeki 19 sayısı sektör sayısıdır: satır yüksekliği ondan hesaplanır, şema tek ekrana sığar.
- Şemadaki görsel `public/v2/images/river/<proje>.webp`; `previews.desktop` olmayan proje görünmez, yerine kırmızı kart çıkar.
- `content:check` sektörleri denetlemez.
