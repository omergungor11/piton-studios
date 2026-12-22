"""Projeler dizini (mobil) için telefon içinde proje ekranı görselleri üretir.

Kaynak mockup: mockups-design.com MD942 iPhone 16 (Royalty Free). Lisans PSD'nin ya da açık katmanların dağıtılmasına
izin vermez, yalnız düzleştirilmiş görsel yayınlanır. Bu yüzden gövde/maske/ışık katmanları repoda değil
(piton-docs/social-production/kit-v2/satir-02/mockup/, gitignore; yeniden üretme: satir-02/MOCKUP.md) ve sitede
her proje için tek parça webp sunulur.

Kullanım: python3 scripts/make-phone-thumbs.py <proje-listesi.json>
  JSON: [[slug, "/assets/previews/mobile/<slug>.webp"], ...]  (PROJECT_LIST_WORKS'ten)
Çıktı: public/v2/images/phone/<slug>.webp (280 px genişlik)
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parent.parent
MOCK = ROOT / 'piton-docs/social-production/kit-v2/satir-02/mockup'
OUT = ROOT / 'public/v2/images/phone'
WIDTH = 280

# Ekran dikdörtgeni (cihaz.css ile aynı: left 3.537 %, top 1.158 %, width 93.403 %, height 97.823 %)
body = Image.open(MOCK / 'iphone-govde.png').convert('RGBA')
mask = Image.open(MOCK / 'iphone-ekran-maske.png').getchannel('A')
light = Image.open(MOCK / 'iphone-isik.png').convert('RGB')
W, H = body.size
sx, sy, sw, sh = round(W * 0.03537), round(H * 0.01158), round(W * 0.93403), round(H * 0.97823)

OUT.mkdir(parents=True, exist_ok=True)
for slug, src in json.load(open(sys.argv[1])):
    shot = Image.open(ROOT / 'public' / src.lstrip('/')).convert('RGB')
    # Kapla + üstten hizala (ekranın başı görünsün)
    scale = max(sw / shot.width, sh / shot.height)
    shot = shot.resize((round(shot.width * scale), round(shot.height * scale)), Image.Resampling.LANCZOS)
    shot = shot.crop((round((shot.width - sw) / 2), 0, round((shot.width - sw) / 2) + sw, sh))

    screen = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    screen.paste(shot, (sx, sy))
    screen.putalpha(ImageChops.multiply(screen.getchannel('A'), mask))

    out = body.copy()
    out.alpha_composite(screen)
    # Işık katmanı: screen karışımı; saydamlık gövde + ekran
    lit = ImageChops.screen(out.convert('RGB'), light)
    out = Image.merge('RGBA', (*lit.split(), ImageChops.lighter(body.getchannel('A'), screen.getchannel('A'))))

    out = out.resize((WIDTH, round(H * WIDTH / W)), Image.Resampling.LANCZOS)
    out.save(OUT / f'{slug}.webp', 'WEBP', quality=82, method=6)
    print(slug, (OUT / f'{slug}.webp').stat().st_size // 1024, 'KB')
