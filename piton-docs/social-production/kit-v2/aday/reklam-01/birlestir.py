"""Hızlı reklam videosu: sayfa kare kare çekilmez. Ekran siyahken ve beyazken birer kare alınır; gövde ışığı (screen) ekrana göre
doğrusal olduğundan her kare = siyah + ekran * (beyaz - siyah). Başa alevli açılış (yazı katmanı saydam PNG) eklenir.
Kullanım (kit-v2 içinden): python3 aday/reklam-01/birlestir.py <1350|1920> <geçici klasör>   → out/b-restoran-1080x<h>.mp4
Geçici klasörde k.png, w.png, acilis.png, kutu.json hazır olmalı (bkz. katman.mjs)."""
import sys, json, subprocess, numpy as np
from pathlib import Path
from PIL import Image
h, T = int(sys.argv[1]), Path(sys.argv[2]); D = Path(__file__).parent; FPS = 30
K = np.asarray(Image.open(T/f"k-{h}.png").convert("RGB"), np.float32); W = np.asarray(Image.open(T/f"w-{h}.png").convert("RGB"), np.float32)
b = json.load(open(T/f"kutu-{h}.json")); x0, y0, w, hh, pay = [round(v) for v in (b["x"], b["y"], b["w"], b["h"], b["pay"])]
y1 = min(h, y0 + hh); A = (W - K)[y0:y1, x0:x0+w] / 255; B = K[y0:y1, x0:x0+w]
def ana(i):  # i: 0..299 ekran karesi
    p = D/(f"kare/ana/{i+1:04d}.jpg" if i < 180 else f"kare/menu/{i-179:04d}.jpg"); im = Image.open(p).convert("RGB")
    im = im.resize((w, round(w * im.height / im.width)), Image.LANCZOS); s = np.empty((hh, w, 3), np.float32); s[:] = (11, 11, 9)
    a = np.asarray(im, np.float32)[:hh - pay]; s[pay:pay+len(a)] = a
    f = K.copy(); f[y0:y1, x0:x0+w] = B + s[:y1-y0] * A; return f
AC, GEC, N = 66, 10, 300  # açılış 2,2 sn, geçiş 1/3 sn, sonra 10 sn
kay = 0 if h == 1920 else 330  # 4:5 kırpma: burger ve alev birlikte
raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(D/"foto/pexels-video-35636124.mp4"), "-vf", f"fps={FPS},crop=1080:{h}:0:{kay}", "-frames:v", str(AC+GEC), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE, check=True).stdout
F = np.frombuffer(raw, np.uint8).reshape(-1, h, 1080, 3); o = np.asarray(Image.open(T/f"acilis-{h}.png").convert("RGBA"), np.float32); oa = o[..., 3:] / 255; op = o[..., :3] * oa
out = D/f"out/b-restoran-1080x{h}.mp4"
p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"1080x{h}", "-r", str(FPS), "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-crf", "17", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-movflags", "+faststart", str(out)], stdin=subprocess.PIPE)
for n in range(AC + N):
    f = None
    if n < AC + GEC: f = F[n] * (1 - oa) + op
    if n >= AC:
        a = ana(n - AC)
        if f is None: f = a
        else: t = (n - AC + 1) / (GEC + 1); t = t*t*(3-2*t); f = f * (1 - t) + a * t
    p.stdin.write(np.clip(f + .5, 0, 255).astype(np.uint8).tobytes())
p.stdin.close(); assert p.wait() == 0; print(out, (AC + N) / FPS, "sn")
