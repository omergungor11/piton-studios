# Piton işareti: Kangal

Üstten görünen, sarılmış bir piton. Kuyruk ortada saklı, gövde dışa açıldıkça dolgunlaşır, baş kangaldan
ayrılıp sağ üste bakar. Seçim: 2026-12-17 (logo arayışı 3. tur, `../index.html?tur=3`).

İşaret tek bir merkez çizgisi ve kalınlık profilinden üretilir. Düz SVG ve 3B gövde aynı kaynaktan çıkar,
biçim değişikliği yalnızca `kangal.js` / `../marks3.js` içinde yapılır.

## Çizimler

| Çizim | Dosya | Ne zaman |
|---|---|---|
| Ana | `svg/piton-kangal*.svg` | 64 px ve üstü. Gözlü. |
| Küçük boy | `svg/piton-kangal-kucuk*.svg`, `svg/favicon.svg` | 48 px ve altı: favicon, sekme, bildirim. Daha az tur, kalın gövde, iri baş, gözsüz. |
| Pullu | `svg/piton-kangal-pullu*.svg` | Büyük yüzeyler (400 px ve üstü): kapak, sahne, sosyal kapak. Pullar sitenin üçgen ağı. |
| Kangal p (yedek) | `svg/piton-kangal-p*.svg` | Ara sıra: "p" harfinin öne çıkması gereken yerler, özel tasarımlar. Ana işaretin yerine geçmez. |
| Yazı | `svg/piton-yazi.svg` | Sitedeki yazı logosunun vektörü (Outfit 700, harf konumları site-v2 başlığıyla aynı). |
| Yatay kilit | `svg/piton-yatay*.svg` | İşaret + yazı. İşaret yüksekliği yazının tam yüksekliğine eşit. |

Her SVG üç renkte: ek yok = `currentColor` (CSS ile renklenir), `-beyaz` = #f4f2ee, `-siyah` = #000.

## Raster ve 3B

- `favicon.ico` (16, 32, 48), `png/favicon-*.png`: siyah yuvarlak kare zeminde küçük boy çizim.
- `png/apple-touch-icon.png` (180), `png/icon-192.png`, `png/icon-512.png`, `png/icon-maskable-512.png` (güvenli alan içinde).
- `png/instagram-profil-1080.png`, `png/instagram-profil-pullu-1080.png`: profil yuvarlağına göre boşluklu.
- `png/piton-yatay-*.png`: 2400 px yatay kilit, koyu ve açık zemin.
- `3b/piton-kangal.glb` (krom tüp), `3b/piton-kangal-pullu.glb` (sitenin ağ dili: düz yüzler + tel kafes),
  `3b/piton-kangal-p.glb`. Ölçü: 2 birim genişlik, merkez orijinde.

## Kurallar

- **Renk:** koyu zeminde #f4f2ee, açık zeminde #000. Kırmızı (#c4202f) işaretin içine girmez; yanında nokta olarak kalır.
- **Boşluk:** işaretin çevresinde en az başın genişliği kadar boş alan (yaklaşık işaret genişliğinin %15'i).
- **Ortalama:** baş sağa taştığı için kare alanlarda optik merkez kullanılır (sınır kutusu merkezi ile kangal merkezinin ortası). Hazır ikonlar böyle üretildi.
- **Yapılmaz:** döndürmek, aynalamak (yılan sola bakmaz), esnetmek, kontur/gölge/degrade eklemek, gözü küçük boyda geri koymak.
- **3B:** krom hâl ürün ve kapak anları için; pullu ağ hâli sitenin küresiyle aynı sahnede.

## Siteye bağlama (öneri)

```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

Site-v2'nin 3B işareti (`brandMark.ts`) ve başlık logosu diğer oturumda geliştiriliyor; değişim orada yapılacak.

## Yeniden üretme

```sh
sh ../vendor.sh                                   # three.js (repoya girmez)
python3 -m http.server 4519 --bind 127.0.0.1      # logo/ içinde
node final/export.mjs && python3 final/ico.py     # logo/ içinden
PYTHONPATH=<brotli> python3 final/wordmark.py     # yalnız yazı değişirse (fontTools + brotli)
```
