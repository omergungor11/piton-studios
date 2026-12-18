# Sahne dili · satır 03–06 ortak brief (2026-12-18 gece üretimi)

Önce `satir-01-v2/BRIEF.md`'yi oku: "Değişmez kurallar" (1–8) ve "Teknik" bölümü burada da AYNEN geçerli.
Kalite çıtası: `satir-01-v2/out/1-sorun-s2.png`, `3-kanit-s2.png`, `2-yontem-s2.png`. Önce bunlara Read ile bak.
Bu brief yalnız farkları yazar.

## Dosya düzeni
- Kendi klasörün: `kit-v2/satir-NN/`. YALNIZ oraya yaz. Başka hiçbir dosyayı değiştirme. **git komutu çalıştırma.** Paket kurma. Sunucu başlatma/durdurma.
- Gönderi: `satir-NN/posts/<n>-<ad>.html` + `.json` (caption + alt). Yapı `satir-01-v2/posts/_ornek.html` ile aynı; yollar:
  `../../satir-01-v2/base.css`, `../../satir-01-v2/assets/...` (logo `piton-yatay-beyaz.svg`, küre kareleri), `../../sahne-assets/...`.
- Müşteri ekranları: `/Users/arlec/Work-Restored/piton-studios/public/assets/previews/desktop/<slug>.webp` (1440 px) ve `mobile/<slug>.webp`.
  Gerekeni `satir-NN/assets/` içine KOPYALA ve oradan bağla. Kural 3 geçerli (büyütme/döndürme/bulanıklaştırma yok, sade çerçeve).
- Render + denetim (kit-v2 içinden): `node sahne-render.mjs satir-NN/posts/<ad>.html` → `satir-NN/out/<data-id>.png`. "Temiz." görmeden bitirme.
- `data-id` öneki `<n>-<ad>-` (s1, s2, s3, story). Foot: `.no` = satır numarası (03/04/05/06), yanında satır adı.

## Sahne görselleri (2160×2700, sitenin kendi WebGL'i; en fazla 2× büyütülür)
- `satir-01-v2/assets/`: `dokulen-feed`, `sekil-feed`, `butun-feed`, `eksik-feed` (+ `-story` sürümleri) · `yonler-v2/assets/img/sahne-kutle.jpg`
- `sahne-assets/`: `isaret-feed.jpg` (krom kangal "p", altta tel küre ufku), `ufuk-isaret-feed.jpg` (ufka konmuş "p"),
  `figur-feed.jpg` (Gölge: şapkalı figür, üçgenlere dağılıyor; karede küçük, sol-alt ortada), `serit-feed.jpg` (yalnız ışık şeritleri, sakin zemin).
- Bunların story sürümü YOK: story'de feed karesini `object-fit: cover` ya da doğal boyutta + siyah zemin/maske ile yerleştir.
- Sana atanan sahne kapaklarda kullanılır; satırın üç kapağı profilde yan yana durunca birbirinin kopyası olmamalı (kadraj, ölçek, konum değişsin).

## İçerik kuralları
- Kaynak dışı bilgi YOK. Sayı, müşteri, sonuç, yüzde uydurma. Kaynakta rakam yoksa rakam yazma. Kaynak dosyaları satır tanımında.
- Marka adı "Piton" (Studios yok). İletişim: `hi@pitonstudios.com`, `pitonstudios.com`.
- İmza kareleri (her gönderinin s2'si) **grafik** olmalı: SVG ile çizilmiş şema, çizelge, bant grafiği, akış, karşılaştırma. Düz madde listesi imza karesi değildir.
  SVG çizgileri 1.5 px, `--ink-2`/`--hair`; dolgu çok az; kırmızı en fazla tek nokta. Teknik çizim hissi, kalabalık değil.
- Emoji, ikon seti, stok görsel, gradyan düğme, kart gölgesi, BÜYÜK HARF etiket yok. Bu "şablon" görünümüdür.
- ₺ işareti Inter'de var, kullanılabilir. Binlik ayırıcı nokta (35.000 ₺).

## Gözle denetim (zorunlu)
Her PNG'yi Read ile aç. En az 2 düzeltme turu. Sor: hizalar aynı x'te mi (98 px), boşluk dengeli mi, metin nesneye değiyor mu,
üç kapak yan yana farklı mı, kare sitenin içinden çıkmış gibi mi. Bitince rapor: dosya listesi, kullandığın kaynak cümleleri, emin olmadığın yerler.

- İşaret (kangal p, beyaz SVG): `sahne-assets/isaret-beyaz.svg`. `satir-01-v2/assets/mark-white.svg` ESKİ işarettir, kullanma.
- `sahne-assets/serit-feed.jpg` içinde silik bir site yazısı pişmiş (orta-sağ, üst üçte bir): o bölgeyi kadraj dışında bırak ya da karart.
