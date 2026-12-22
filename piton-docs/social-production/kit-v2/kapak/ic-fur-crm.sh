#!/bin/sh
# Tek program (FurCRM) satırının iç kareleri. Yalnız İLK gönderi (yazı) kaydırmalı ve tüm içeriği taşır; iki mockup gönderisi tek kare (video).
# Sıra: kapak → Fatura (yazı, telefon, laptop) → İşinize göre (yazı, telefon, laptop). Kaynak: aday/fatura-c, aday/yazilim-c.
# Kullanım (kit-v2 içinden): sh kapak/ic-fur-crm.sh → kapak/out/ic-fc-1-{2..7}.png   (Instagram kaydırmalı gönderi en çok 10 kare alır; 3 kare daha yer var)
set -e
rm -f kapak/out/ic-fc-*.png
n=2
for d in fatura-c yazilim-c; do
  node kapak/render.mjs "../aday/$d/satir.html" >/dev/null
  for j in 0 1 2; do ffmpeg -y -loglevel error -i "kapak/out/satir-$d.png" -vf "crop=1080:1350:$(( j * 1080 )):0" "kapak/out/ic-fc-1-$n.png"; n=$(( n + 1 )); done
done
echo "✓ $(( n - 2 )) iç kare"
