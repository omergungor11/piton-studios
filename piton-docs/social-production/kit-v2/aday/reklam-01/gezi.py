"""Birleştirme çekirdeği: siyah/beyaz ekranlı iki kareden telefonlu bölüm. Kullanım: python3 aday/reklam-01/gezi.py <emlak|sigorta|mobilya> <h> <katman klasörü>  → out/gezi-<ad>.mp4 (açılışsız önizleme)"""
import sys, json, subprocess, numpy as np
from pathlib import Path
from PIL import Image
ad, h, T = sys.argv[1], int(sys.argv[2]), Path(sys.argv[3]); D = Path(__file__).parent
G = {"emlak": [("nexos-villa", 300)], "sigorta": [("alp-kasko", 150), ("alp-teklif", 150)], "mobilya": [("kabizzu-ana", 300)]}[ad]
L = [D/f"kare/{k}/{i+1:04d}.jpg" for k, n in G for i in range(n)]
oku = lambda n: np.asarray(Image.open(T/f"{n}-{h}.png").convert("RGB"), np.float32); K, W = oku("k"), oku("w")
b = json.load(open(T/f"kutu-{h}.json")); x0, y0, w, hh, pay = [round(b[k]) for k in ("x", "y", "w", "h", "pay")]
y1 = min(h, y0+hh); A, B = (W-K)[y0:y1, x0:x0+w]/255, K[y0:y1, x0:x0+w]
p = subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","rawvideo","-pix_fmt","rgb24","-s",f"1080x{h}","-r","30","-i","-","-vf","scale=720:-2:out_color_matrix=bt709:out_range=tv","-c:v","libx264","-crf","20","-pix_fmt","yuv420p","-movflags","+faststart",str(D/f"out/gezi-{ad}.mp4")], stdin=subprocess.PIPE)
for f in L:
    im = Image.open(f).convert("RGB"); a = np.asarray(im.resize((w, round(w*im.height/im.width)), Image.LANCZOS), np.float32)[:hh-pay]
    s = np.empty((hh, w, 3), np.float32); s[:] = a[2, w//2]; s[pay:pay+len(a)] = a
    o = K.copy(); o[y0:y1, x0:x0+w] = B + s[:y1-y0]*A; p.stdin.write(np.clip(o+.5, 0, 255).astype(np.uint8).tobytes())
p.stdin.close(); assert p.wait() == 0
