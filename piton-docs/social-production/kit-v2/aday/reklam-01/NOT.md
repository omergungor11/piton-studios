# reklam-01 · ilk reklam (2026-12-31 başladı)

Hedef (varsayım): yerel işletme sahibi WhatsApp'tan yazsın. Mevcut 126 gönderi 11 Ocak'ta biter, ona dokunulmaz.

- `yonler.html` birinci tur (repo kökünden HTTP ile). Ömer: B en iyisi; A'nın görseli değişsin, hizmetler anlatılsın; C'ye mockup girsin.
- `tur-2.html` ikinci tur (kit-v2 kökünden HTTP ile). B görsel + video hazır, A ve C yeni taslak. **Onay bekliyor.**
- `reklam.html?ad=bb|a|c&h=1350|1920` tek kaynak, ölçüler `ortak.css`.

Üretim (kit-v2 içinden):
```
python3 -m http.server 4178 --bind 127.0.0.1
node aday/reklam-01/ekran-cek.mjs ana & node aday/reklam-01/ekran-cek.mjs menu      # telefon ekranı kareleri, 2x, sanal saat
node aday/reklam-01/render.mjs http://127.0.0.1:4178 aday/reklam-01/out bb,a,c       # görseller
node sahne-video.mjs "aday/reklam-01/reklam.html?ad=bb" --w 1080 --h 1350            # video; çıktı b-1080x1350.mp4 diye adlandırılır (~4 dk)
```

Fotoğraf (repoda değil, Pexels lisansı, ticari kullanım serbest): `foto/pexels-34973505.jpg` ← `images.pexels.com/photos/34973505/pexels-photo-34973505.jpeg?auto=compress&cs=tinysrgb&w=2400`.
İndirme onayı bekleyen: A için 5974396; B açılışı için video 31176159, 35636124 ya da 27730864.

Yayından önce: 3 Monkey, Alp Sigorta ve Nexos'tan reklamda kullanım onayı. Fiyatlar `tr.json` → `pricingPage` ile aynı olmalı.
