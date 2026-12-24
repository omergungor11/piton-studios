# WebGL yalnız donanım hızlandırmalı render'da (TASK-148)

**Tarih:** 2026-12-24 · **Durum:** canlıda (2026-12-24)

## Sorun

Google PageSpeed anasayfamızı ölçemiyordu. Kendi uç noktamız 170 sn'de zaman aşımına düşüyordu;
Google'ın kendi arayüzü (bizim sınırımız olmadan) **`DEADLINE_EXCEEDED`** veriyor.

Ağ, robots, bot engeli ya da sunucu değil:

| Deney | Sonuç |
|---|---|
| Chrome-Lighthouse UA ile `/tr` | HTTP 200, 0,88 sn |
| Google ile `/tr/gizlilik-politikasi` (hafif sayfa) | başarılı, 57 sn, skor 42 |
| Google ile `/tr` | `DEADLINE_EXCEEDED` |

## Kök neden

`boot.ts` sahneyi yalnız **"WebGL2 var mı?"** diye sorarak açıyordu. GPU'su olmayan makinelerde tarayıcı
WebGL'i yazılımla (SwiftShader) çizer: bağlam **açılır**, kapı geçer, sahne CPU'da render edilir.
Google'ın ölçüm makinelerinde GPU yok.

Aynı makinede (M5), canlı site, Lighthouse mobil:

| Koşul | 3B varlık | TBT | Perf |
|---|---|---|---|
| GPU açık | indirilir | 320 ms | 75 |
| WebGL hiç yok | indirilmez | 40 ms | 92 |
| WebGL açık + yazılım render | indirilir | **14.540 ms** | 35 |

Google'ın yavaş sanal makinesi + Lighthouse'un 4x CPU kısması bu maliyeti dakikalara çıkarıyor.

## Düzeltme

Karar tek yerde toplandı: `src/components/home-v2/runtime/core/webgl.ts`
(`hasWebGL2()`, `hasAcceleratedWebGL()`), imza listesi `src/lib/webgl-support.ts` (testli).
Render adı `WEBGL_debug_renderer_info`'dan okunur — genel `RENDERER` maskeli (`WebKit WebGL`) geldiği için
bu eklenti şart. **Eklenti kapalıysa donanım varsayılır**, yani mevcut davranış korunur.

Kapı beş WebGL kullanıcısının önüne kondu; hepsinin WebGL'siz yolu zaten vardı:
ana sahne (`boot.ts`), ön yükleyici (`intro/loader.ts`), yüzey shader'ı (`gl/surface-shader.ts`),
portre (`visuals/founder/portrait-gl.ts`), ürün ekranı (`visuals/product/screen.ts`).

Ayrıca sahnesiz yoldaki iki konsol hatası giderildi:
- `gl/scene.ts` → `Ac` (onScroll) sahne kurulmadıysa sessizce çıkar (`ce.domElement` okunuyordu).
- `visuals/footer-emblem.ts` → paylaşılan render yoksa ve GPU yoksa amblem hiç kurulmaz
  (three.js "context could not be created" yazıyordu).

## Ölçüm (aynı lokal production sunucusu, yazılım WebGL)

| | TBT | Speed Index | LCP | Lighthouse süresi |
|---|---|---|---|---|
| Önce | 11.890 ms | 11,8 s | 10,3 s | 17,8 sn |
| Sonra | **3.020 ms** | **5,8 s** | 9,5 s | **7,7 sn** |

GPU açıkken regresyon yok: sahne çalışıyor, 3B varlıklar iniyor, TBT 130 ms, perf 76.

## Canlı sonuç (Google PageSpeed, mobil, 2026-12-24)

| Sayfa | Önce | Sonra |
|---|---|---|
| `/tr` | ölçülemedi (170 sn sınırı) | 89, 93, 89 (10-15 sn'de) |
| `/tr/gizlilik-politikasi` | 42 (57 sn) | 74 (19 sn) |
| `/tr/projeler` | ölçülmedi | 84 |
| `/tr/hizmetler` | ölçülmedi | 100 |
| `/tr/fiyatlandirma` | ölçülmedi | 85 |

Bu puanlar 3B sahnesiz sürümün puanıdır: Google'ın makinesinde sahne artık açılmaz. GPU'lu ziyaretçinin
gördüğü sahneli sürümü lokal Lighthouse ölçer (`/tr` mobil: 75-76).

İlk commit'in (9fc2538) mesajında görev numarası TASK-144 yazar; numara çakıştığı için görev TASK-148 oldu.

## Açık

- Anasayfada LCP Google'da 3,2-3,4 sn (iyi sınırı 2,5 sn), Projeler'de 4,5 sn.
- Erişilebilirlik: `/tr/hizmetler` 96, `/tr/fiyatlandirma` 97; düşen denetimlere bakılmadı.
