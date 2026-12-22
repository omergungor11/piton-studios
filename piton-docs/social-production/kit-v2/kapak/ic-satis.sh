#!/bin/sh
# Online satış satırının iç kareleri. Yalnız İLK gönderi kaydırmalı: kapak → aradığını bulma (yazı, telefon, laptop) → kargo ve iade (yazı, telefon, laptop).
# Kaynak: aday/satis-c/satir-2.html, satir-3.html. Kullanım (kit-v2 içinden): sh kapak/ic-satis.sh → kapak/out/ic-st-1-{2..7}.png
set -e
rm -f kapak/out/ic-st-*.png
n=2
for d in satir-2 satir-3; do
  node kapak/render.mjs "../aday/satis-c/$d.html" >/dev/null
  id=$(echo "$d" | sed 's/^satir/satir-satis-c/')
  for j in 0 1 2; do ffmpeg -y -loglevel error -i "kapak/out/$id.png" -vf "crop=1080:1350:$(( j * 1080 )):0" "kapak/out/ic-st-1-$n.png"; n=$(( n + 1 )); done
done
echo "✓ $(( n - 2 )) iç kare"
