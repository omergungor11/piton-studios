# Projeler sayfasının Google puanı (TASK-152)

**Tarih:** 2026-12-25 · **Durum:** canlıda (2026-12-25, 78c4e18)

Google mobil puanı 74–85 arasında oynuyordu; Hizmetler 95–100.

## Sebepler ve çözümler

- **Galeri görselleri geç isteniyordu** (`inner/project-gallery.tsx`): `src` motor çalışınca veriliyordu, Google bu görseli
  LCP sayıyor. Artık her sıranın ilk 2 karesinin görseli HTML'de (`EAGER`); gerisi eskisi gibi sırayla.
- **Yerleşim kayması:** kareler ilk anda üst üste duruyor, motor çalışınca dağılıyordu. Aynı karede başka bir yerleşim değişikliği
  olursa (kök yazı boyunun 15 → 16 px olması, başlığın bölünmesi) Chrome bütün dağılmayı kayma sayıyor. Kareler artık CSS'te
  baştan yerinde (`--slot`), `hv2-active` da ilk boyamadan önce ekleniyor (`chrome.tsx` → `LoadingScreen`).
- **React #418, sayfanın baştan çizilmesi:** `<head>`'deki betiğin metni `'use client'` dosyasından geliyordu. O dosya geç inerse
  React `<head>`'i iki kez okuyup yerini kaybediyor (react/react#37551). Metin `motion/reveal-boot.ts`'e taşındı. Kural:
  `<head>` içinde `'use client'` modülünden gelen hiçbir değer kullanılmaz. React'teki düzeltme 2026-12-18'de birleşti, Next
  16.5.3'te yok.

## Ölçüm (eski/yeni, yerel üretim derlemesi)

| | Önce | Sonra |
|---|---|---|
| LCP, 1,6 Mbps + 150 ms, 2× CPU, ortanca | 3,10 sn | 1,09 sn |
| 0,1 üstü kayma | 2/12 açılış | 0/20 |
| #418 (Projeler + anasayfa) | 6/40 açılış | 0/40 |

Galeri görünüşü, üzerine gelme ve sürükleme aynı; kaydırma 60 fps. Projeler'de perde 4G'de ~0,15 sn geç açılıyor (görseller önce iniyor).
Yerel Lighthouse puanı bu sayfada çok oynak (aynı sürüm 22–54), karar için kullanılmadı; puan yayından sonra Google'dan ölçülür.

## Canlı doğrulama (2026-12-25)

- Google mobil puanı, Projeler: 97 / 99 / 99 / 97 / 98 (önce 74–85); ana içerik 1,6–2,2 sn (önce 3,5–4,4).
- Anasayfa 93 / 93 / 93, Hizmetler 98, Fiyatlar 95.
- #418: Projeler 0/15, anasayfa 0/15. Kaydırma 60 fps, konsol hatası yok.
- Perde 4,5–4,7 sn ölçüldü; önceki günle bağlantı koşulları farklı olduğu için karşılaştırılmadı.
