# Piton işareti: Kangal p

Bir piton "p" çiziyor: kuyruk sapın dibinde incelir, gövde yukarı çıkıp göbeği saat yönünde çizer, sapın
yanından içeri kıvrılır; baş göbeğin ortasında dinlenir. Seçim: 2026-12-17 (logo arayışı 3. tur, `../index.html?tur=3`).
**Yedek işaret: Kangal** (üstten görünen sarılmış piton), ara sıra kullanılır; ana işaretin yerine geçmez.

İşaret tek bir merkez çizgisi ve kalınlık profilinden üretilir. Düz SVG ve 3B gövde aynı kaynaktan çıkar,
biçim değişikliği yalnızca `kangal.js` / `../marks3.js` içinde yapılır.

## Çizimler

| Çizim | Dosya | Ne zaman |
|---|---|---|
| Ana | `svg/piton-kangal-p*.svg` | 64 px ve üstü. Gözlü. |
| Küçük boy | `svg/piton-kangal-p-kucuk*.svg`, `svg/favicon.svg` | 48 px ve altı: favicon, sekme, bildirim. Kalın gövde, kısa küt kuyruk, gözsüz. |
| Pullu | `svg/piton-kangal-p-pullu*.svg` | Büyük yüzeyler (400 px ve üstü): kapak, sahne. Pullar sitenin üçgen ağı. |
| Yedek: Kangal | `svg/piton-kangal.svg`, `-kucuk`, `-pullu` | Ara sıra: rozet, desen, özel tasarımlar. |
| Yazı | `svg/piton-yazi.svg` | Sitedeki yazı logosunun vektörü (Outfit 700, harf konumları site-v2 başlığıyla aynı). |
| Yatay kilit | `svg/piton-yatay*.svg` | İşaret + yazı. İşaret yüksekliği yazının tam yüksekliğine eşit. Yazının içinde "p" yerine kangal p kullanmak denendi (`yazi-dene.html`), tercih edilmedi: işaret ayrı, yazı "piton" olarak kalır. |

Her SVG üç renkte: ek yok = `currentColor` (CSS ile renklenir), `-beyaz` = #f4f2ee, `-siyah` = #000.

## Raster ve 3B

- `favicon.ico` (16, 32, 48), `png/favicon-*.png`: siyah yuvarlak kare zeminde küçük boy çizim.
- `png/apple-touch-icon.png` (180), `png/icon-192.png`, `png/icon-512.png`, `png/icon-maskable-512.png` (güvenli alan içinde).
- `png/instagram-profil-1080.png`, `png/instagram-profil-pullu-1080.png`: profil yuvarlağına göre boşluklu. `png/yedek-instagram-profil-1080.png`: Kangal.
- `png/piton-yatay-*.png`: 2400 px yatay kilit, koyu ve açık zemin.
- `3b/piton-kangal-p.glb` (krom tüp), `3b/piton-kangal-p-pullu.glb` (sitenin ağ dili: düz yüzler + tel kafes),
  yedek için `3b/piton-kangal.glb`, `3b/piton-kangal-pullu.glb`. Ölçü: 100 birimlik çizim alanı 2 birime iner, merkez orijinde.

## Kurallar

- **Renk:** koyu zeminde #f4f2ee, açık zeminde #000. Kırmızı (#c4202f) işaretin içine girmez; yanında nokta olarak kalır.
- **Boşluk:** işaretin çevresinde en az başın genişliği kadar boş alan (yaklaşık işaret yüksekliğinin %15'i).
- **Ortalama:** Kangal p kare alanlarda sınır kutusuna göre ortalanır. Yedek Kangal'da baş sağa taştığı için optik merkez kullanılır (kutu merkezi ile kangal merkezinin ortası). Hazır ikonlar böyle üretildi.
- **Yapılmaz:** döndürmek, aynalamak (p ters dönmez), esnetmek, kontur/gölge/degrade eklemek, gözü küçük boyda geri koymak.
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
