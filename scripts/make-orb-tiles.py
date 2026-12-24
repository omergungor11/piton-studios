"""Kürenin görüntü duvarı (ORB_WALL) için küçük döşemeler üretir.

Runtime (runtime/gl/scene.ts loadOrbWall) her görseli ortadan kırpıp 384×240'a çizer; aynı kırpma burada
önceden yapılır, telefon 960×540 dosyaları indirmez.

Kullanım: python3 scripts/make-orb-tiles.py
Girdi: public/v2/images/river/*.webp · Çıktı: public/v2/images/river/orb/<slug>.webp
"""
from pathlib import Path

from PIL import Image

RIVER = Path(__file__).resolve().parent.parent / 'public/v2/images/river'
OUT = RIVER / 'orb'
W, H = 384, 240

OUT.mkdir(exist_ok=True)
total = 0
for src in sorted(RIVER.glob('*.webp')):
    img = Image.open(src).convert('RGB')
    part = min(img.width, img.height * W / H)
    box = ((img.width - part) / 2, 0, (img.width + part) / 2, img.height)
    dst = OUT / src.name
    img.resize((W, H), Image.Resampling.LANCZOS, box=box).save(dst, 'WEBP', quality=62, method=6)
    total += dst.stat().st_size
    print(src.stem, dst.stat().st_size // 1024, 'KB')
print('toplam', total // 1024, 'KB')
