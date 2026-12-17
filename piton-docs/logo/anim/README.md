# Logo açılışı

Yılan "p"yi çizer: kuyruk sapın dibinden çıkar, baş önde gider, göbeği döner, içeri kıvrılıp merkezde durur;
göz bir kez kırpar. Kilitli sürümde işaret küçülüp sola kayar, "piton" yazısı yumuşak bir silmeyle gelir.
Şekil işaretle aynı merkez çizgisinden (`../marks3.js` P2b) üretilir; son kare logonun birebir aynısıdır.

| Zaman | Ne olur |
|---|---|
| 0,30 – 2,35 sn | Çizim (hızlanır, merkeze yaklaşırken yavaşlar) |
| 2,62 sn | Göz kırpma |
| 2,95 – 3,85 sn | Kilit: işaret yerine geçer, yazı gelir |
| 5,0 sn | Son (kilitsiz sürüm 3,6 sn) |

## Çıktılar (`cikti/`, repoya girmez)

| Dosya | Nerede |
|---|---|
| `acilis-feed-1080x1350.mp4` | Instagram/Facebook gönderi sonu, reel kapanışı |
| `acilis-story-1080x1920.mp4` | Hikâye, reel |
| `acilis-kare-1080.mp4` | Kare gönderi |
| `acilis-yatay-1920x1080.mp4` (60 fps) | Site açılışı, YouTube, sunum |
| `acilis-isaret-1080x1350.mp4` | Yalnız işaret (yazısız) |
| `acilis-3b-1080x1350.mp4`, `acilis-3b-1920x1080.mp4` (60 fps) | 3B krom: kamera yandan öne döner |

## Üretme

```sh
python3 -m http.server 4519 --bind 127.0.0.1   # logo/ içinde
sh anim/hepsi.sh                                # logo/ içinden; tüm formatlar
node anim/kaydet.mjs --mode 2d --w 1080 --h 1350 --fps 30 --lockup 1 --out anim/cikti/x.mp4
```

Önizleme: `anim/anim.html?mode=2d&w=1080&h=1350&play=1` (gerçek zamanlı döngü), `anim/index.html` (videolar).
Her kare belirlenimli çizilir (`window.frame(t)`); gerçek saat kullanılmaz, kare atlaması olmaz.
