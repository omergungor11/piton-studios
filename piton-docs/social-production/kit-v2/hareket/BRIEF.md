# Hareket · Sahne dilinde reel/story videoları

Durağan bir satırın karelerini **hareket tasarımıyla** videoya çevirirsin. Zoom + fade video DEĞİLDİR (bu daha önce "dandik" diye reddedildi).
Referans uygulama: `hareket/kayip-noktasi.html` (satır 01). Önce onu ve `hareket/motor.js`'i oku; aynı yapıyı kur.

## Teknik sözleşme
- Tek HTML: `hareket/<ad>.html`. `../satir-01-v2/base.css` bağlanır, sahne `.post` (story'de `.post.story`) öğesidir.
- `?h=1920` (reel/story) ve `?h=1350` (feed) ikisi de çalışır. `window.DUR` (sn) ve `window.frame(t)` sunar.
- **Gerçek saat yok**: CSS animation/transition, setTimeout, requestAnimationFrame, GSAP ticker KULLANMA. Her stil `frame(t)` içinde t'den hesaplanır;
  `frame(3)` iki kez çağrılınca aynı kareyi vermeli, geri sarma da çalışmalı.
- `motor.js` yardımcıları: `p, out, inOut, back, lerp, lines+reveal` (satır maskesiyle alttan gelen başlık), `fill` (griden beyaza kelime kelime dolma: sitenin imzası),
  `prep+draw` (SVG çizgi çizimi), `rise`, `pop`, `triangles` (sitenin üçgenli sayfa geçişi). motor.js'i DEĞİŞTİRME; eksik yardımcıyı kendi HTML'inde yaz.
- Deneme: `node sahne-video.mjs hareket/<ad>.html --h 1920 --shot 1,3,5.5,...` → `hareket/out/<ad>-1920-t<sn>.png`. Her sahnenin ortasını ve geçiş anlarını Read ile gör.
- Video: `node sahne-video.mjs hareket/<ad>.html --h 1920 --acilis ../../logo/anim/cikti/acilis-story-1080x1920.mp4`
  ve `--h 1350 --acilis ../../logo/anim/cikti/acilis-feed-1080x1350.mp4`. Son 0,7 sn siyaha iner (`#fade`), logo açılışı arkasından eklenir.
- Bitince: `ffmpeg -i <mp4> -vf "select='not(mod(n\,24))',scale=216:-1,tile=13x2" -frames:v 1 hareket/out/<ad>-tablo.jpg` ile temas tablosu üret ve bak.
  `out/` içindeki deneme PNG'lerini sil, mp4 + tablo kalsın.

## Hareket dili
- Süre 12–16 sn (logo hariç), 3 sahne: kanca (kapak cümlesi) → imza grafiği (asıl içerik, en uzun) → kapanış cümlesi.
- İlk 1 sn'de ekranda okunur bir şey olmalı. Her bilgi öğesi ekranda en az 1,2 sn okunur kalır.
- Grafik **çizilerek** kurulur: eksen/çizgi çizilir, sonra düğüm/nokta belirir, sonra etiketi gelir; öğeler sırayla, 0,25–1,2 sn arayla. Hepsi birden belirmez.
  Bant/çubuk grafiğinde çubuk soldan uzar, değer sonunda belirir. Akışta ışık noktası yol boyunca ilerleyebilir.
- Sahne görseli (küre vb.) hiç durmaz: sahne boyunca çok yavaş yaklaşma (ölçek +%5–8) ya da kayma.
- Sahne geçişi `triangles` ile (kapan → değiş → açıl, toplam ~1,2 sn). Çapraz geçiş (crossfade) yok.
- Giriş easeOut (`out`), konum değişimi `inOut`. Zıplama/yaylanma yok; yalnız noktada hafif `back`.
- Story'de 1080×1350 kompozisyonu dikeyde ortala (referanstaki `.frame` + `--oy`); metin üst 270 px ve alt 400 px içine girmez.
- Durağan karedeki metinler ve kurallar aynen korunur (uydurma yok, kırmızı tek nokta, en küçük font 20 px).

## Sınırlar
Yalnız `hareket/<ad>.html` ve `hareket/out/` içine yaz. Satır klasörlerini, motor.js'i, base.css'i değiştirme (satırın `assets/` görsellerine `../satir-NN/assets/...` ile bağlan).
git komutu çalıştırma, paket kurma, sunucu başlatma, arkanda süreç bırakma.
