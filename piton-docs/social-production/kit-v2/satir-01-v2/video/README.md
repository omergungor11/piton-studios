# Video kapaklar

Kapak kareleri (s1) ve story'ler videodur. Küre, sitenin kendi WebGL sahnesinden (site-v2, `piton-v2/solv`, localhost:3201) kare kare kaydedilir. Kayıt ekran kaydı değildir. Sayfanın saati (`performance.now`, `Date.now`, `requestAnimationFrame`) sanal bir saatle değiştirilir; her kare tek tek ilerletilip 2x çözünürlükte çekilir. Bu yüzden görüntüde takılma ve kare kaybı olmaz, akış tam 30 fps'tir. Site koduna dokunulmaz.

1. `kaydet.mjs`: sahneyi kaydeder (yazılar gizli, yalnız canvas).
2. `birlestir.mjs`: her kaydı ilgili kapak HTML'inin `img.scene` öğesine koyar ve kareyi çeker. Kadraj, maske, karartma ve yazı durağan kapakla birebir aynı kalır. Sonra ffmpeg ile H.264 yapar (crf 16, yuv420p, faststart).

## Sahnenin hâlleri (sayfa açılışından itibaren)

| Hâl | Ne zaman | Kullanıldığı yer |
|---|---|---|
| Patlama, üçgen bulutu | kaydın başında | (kullanılmadı) |
| Üçgenlerden birleşme | `--warm 3500` kaydında f84 → f122 | Kanıt (ileri), Sorun (geri: dağılma) |
| Tel kafes dalgalanma | ~6,7 sn'de bir kısa darbe; `--warm 6000 --dur 14` kaydında f180 → f230 | Yöntem (ileri + geri döngü) |

Tetikleyiciler gerçek zamana bağlı olduğu için kare numaraları her yeni kayıtta kayar. Yeni kayıttan sonra temas tablosuna bakıp aralığı yeniden seç:
`ffmpeg -i kayit/f%04d.jpg -vf "select='not(mod(n\,10))',scale=150:-1,tile=14x3" -frames:v 1 tablo.jpg`

## Bu sürümde kullanılan komutlar

```sh
K=<kayıt klasörü>
node video/kaydet.mjs --out $K/intro-feed  --warm 3500 --dur 9
node video/kaydet.mjs --out $K/intro-story --h 1920 --warm 3500 --dur 9
node video/kaydet.mjs --out $K/dal2-feed   --warm 6000 --dur 14
node video/kaydet.mjs --out $K/dal2-story  --h 1920 --warm 6000 --dur 14
# Sorun feed kapağı, story kaydının kırpımını kullanır (durağan kapakla aynı büyüklükte küre):
ffmpeg -start_number 0 -i $K/intro-story/f%04d.jpg -vf "crop=2160:2700:0:560" -q:v 2 -start_number 0 $K/intro-story-crop/f%04d.jpg

node video/birlestir.mjs --post posts/1-sorun.html  --id 1-sorun-s1     --frames $K/intro-story-crop --order 180-84 --hold 0.8 --out video/cikti/1-sorun-s1.mp4
node video/birlestir.mjs --post posts/1-sorun.html  --id 1-sorun-story  --frames $K/intro-story      --order 180-84 --hold 0.8 --out video/cikti/1-sorun-story.mp4
node video/birlestir.mjs --post posts/2-yontem.html --id 2-yontem-s1    --frames $K/dal2-feed        --order 150-245-150      --out video/cikti/2-yontem-s1.mp4
node video/birlestir.mjs --post posts/2-yontem.html --id 2-yontem-story --frames $K/dal2-story       --order 150-245-150      --out video/cikti/2-yontem-story.mp4
node video/birlestir.mjs --post posts/3-kanit.html  --id 3-kanit-s1     --frames $K/intro-feed       --order 84-249           --out video/cikti/3-kanit-s1.mp4
node video/birlestir.mjs --post posts/3-kanit.html  --id 3-kanit-story  --frames $K/intro-story      --order 84-249           --out video/cikti/3-kanit-story.mp4
```

## Yükleme notu

- Instagram carousel'de ilk öğe video olabilir.
- Profil ızgarası için kapak görseli olarak `out/<id>-s1.png` seçilir. Durağan kapaklar videonun en güçlü anıdır, satır yine aynı görünür.
- Videolar sessizdir. Müzik eklenecekse Instagram'ın kendi müzik kütüphanesinden eklenir.
- `cikti/` ve kayıt kareleri git'e girmez. mp4'ler yereldedir.
