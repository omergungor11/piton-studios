# Açılış ekranı süresi (TASK-151)

**Tarih:** 2026-12-24 · **Durum:** canlıda (2026-12-24, 13597ad)

## Sorun

Ziyaretçinin beklediği şey perdenin (siyah yükleme ekranı) açılması. Lighthouse bunu göstermez: LCP olarak telefonda
kapalı menüdeki "Site kontrolü" linkini sayar. Sayaç dosyalar inerken 000'da duruyor, 0 → 100 saymaya iş bittikten sonra
başlıyordu; perde her şey hazırken ~2,4 sn daha kapalı kalıyordu.

## Yapılan

- **Sayaç erken başlar** (`runtime/intro/counter.ts`): `runtime-host` motor inerken başlatır, `loader.ts` kaldığı sayıdan
  devralır. En kısa süre (1 sn) sayacın başladığı andan sayılır. Bu dosya ana pakettedir, three/gsap import etme.
- **three.js** `import * as` ile bütün olarak veriliyordu (`gl/scene.ts`); yalnız kullanılan iki sınıf veriliyor (~40 KB gzip).
- **Yansıma haritası** 1000×500 → 500×250, 178 → 79 KB. Büyütülünce en büyük fark 0,7/255.
- **`/v2/*` dosyaları** tarayıcıda 1 gün saklanır. Aynı adla değişen dosya en geç bir günde yenilenir.

## Ölçüm (eski/yeni dönüşümlü, yerel üretim derlemesi, telefon görünümü, 4× CPU, 3 tur ortancası)

| | Önce | Sonra |
|---|---|---|
| 4G (9 Mbps, 85 ms) | 4,04 sn | 3,22 sn |
| Yavaş ağ (1,6 Mbps, 150 ms) | 7,92 sn | 7,13 sn |
| Perdeden önce inen | 1.226 KB | 1.088 KB |

Kaydırma üç turda da 60 fps, 34 ms üstü kare yok (M5 GPU ile; gerçek telefonda ölçülmedi).

## Denendi, alınmadı

- **3B dosyaları önden yüklemek:** 4G'de fark yok, yavaş ağda daha geç.
- **Küre görsellerini ertelemek:** 4G'de fark yok, küre boş açılır.
- **Haritayı DWAB ile sıkıştırmak:** 61 KB ama çözmesi 70 yerine 753 ms (M5'te), telefonda donma demek.
- **Kapalı menüyü ilk boyamadan gizlemek:** LCP gerçek başlığa geçer (perdeyle gelir), PageSpeed puanı düşebilir.

## Canlı doğrulama (2026-12-24)

- Perde, anasayfa, 4G ve 4× CPU: 5,0 / 3,4 / 4,0 sn (yayından önce ~4,4–4,7). İlk tur yayından hemen sonraydı.
- Kaydırma: anasayfa üç turda, Projeler bir turda 60 fps, 34 ms üstü kare yok. Konsol hatası yok (telefon, masaüstü, iç geçiş, GPU'suz).
- Google mobil puanı: anasayfa 84 / 93 / 92 (önce 89 / 93 / 89), Hizmetler 95–100 (önce 100), Fiyatlar 87 (85), gizlilik 78 (74).
- Projeler 76 / 74 / 83 / 85 (önce tek ölçüm: 84). Ölçümler oynak; önceki tek ölçümle düşüş olup olmadığı söylenemez.
- Gerçek telefonda kare hızı ölçülmedi.
