#!/bin/sh
# Tek program (FurCRM) satırının iç kareleri. Üç gönderinin her biri kaydırınca iki kare daha gösterir:
#   kare 2 = Fatura (aday/fatura-c), kare 3 = İşinize göre (aday/yazilim-c). Sol gönderi yazı, orta telefon, sağ laptop.
# Kullanım (kit-v2 içinden): sh kapak/ic-fur-crm.sh → kapak/out/ic-fc-{1,2,3}-{2,3}.png
set -e
n=2
for d in fatura-c yazilim-c; do
  node kapak/render.mjs "../aday/$d/satir.html" >/dev/null
  for j in 1 2 3; do ffmpeg -y -loglevel error -i "kapak/out/satir-$d.png" -vf "crop=1080:1350:$(( (j - 1) * 1080 )):0" "kapak/out/ic-fc-$j-$n.png"; done
  cp "kapak/out/satir-$d.png" "aday/$d/satir.png"
  n=3
done
echo "✓ 6 iç kare"
