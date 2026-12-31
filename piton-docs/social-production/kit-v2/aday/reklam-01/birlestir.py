"""Reklam videosu: açılış çekimi 2,2 sn + geçiş + telefonda site gezisi 10 sn. Sayfa kare kare çekilmez: ekran siyahken ve beyazken birer kare
alınır; gövde ışığı ekrana göre doğrusal olduğundan her kare = siyah + ekran * (beyaz - siyah). Saat/pil satırı ayrı saydam katman.
Kullanım (kit-v2 içinden): python3 aday/reklam-01/birlestir.py <restoran|emlak|sigorta|mobilya> <1350|1920> <katman klasörü (katman.mjs)>  → out/b-<ad>-1080x<h>.mp4"""
import sys, json, subprocess, numpy as np
from pathlib import Path
from PIL import Image
ad, h, T = sys.argv[1], int(sys.argv[2]), Path(sys.argv[3]); D = Path(__file__).parent; FPS = 30
# açılış: (Pexels video, başlangıç sn, 4:5 kırpmada üstten px); gezi: (kare klasörü, kare sayısı)
R = {"restoran": ((35636124, 0, 330), [("ana", 180), ("menu", 120)]), "emlak": ((19086476, 4, 0), [("nexos-villa", 300)]),
     "sigorta": ((35584072, 3, 400), [("alp-kasko", 150), ("alp-teklif", 150)]), "mobilya": ((5972923, 3.4, 330), [("kabizzu-ana", 300)]),
     # None yazılırsa açılışsız, yalnız telefon bölümü çıkar
     "kuyumcu": ((8516633, 3.2, 300), [("favori", 300)]), "kahve": ((17645750, 0, 300), [("coffi", 300)]), "film": ((41431284, 3.4, 330), [("cinetic", 300)]), "gida": ((30285241, 0, 330), [("daily", 300)]), "danisman": ((5637934, 6.3, 330), [("evolve", 300)])}
ISIK = {"kuyumcu": ",scale=iw*1.04:-2,crop=1080:{h},eq=gamma=0.55:contrast=1.08:saturation=1.15"}  # beyaz zeminli çekim karartılır
IZLE = ("mobilya", "kuyumcu", "kahve", "film", "gida", "danisman")
(vid, bas, kay), G = R[ad][0] or (None, 0, 0), R[ad][1]; kay = 0 if h == 1920 else kay
oku = lambda n, m="RGB": np.asarray(Image.open(T/f"{n}-{h}.png").convert(m), np.float32)
K, W, o, du = oku("k"), oku("w"), oku("acilis", "RGBA"), oku("durum", "RGBA")
b = json.load(open(T/f"kutu-{h}.json")); x0, y0, w, hh, pay = [round(b[k]) for k in ("x", "y", "w", "h", "pay")]
y1 = min(h, y0+hh); A, B = (W-K)[y0:y1, x0:x0+w]/255, K[y0:y1, x0:x0+w]; dy = slice(y0, y0+pay); da = du[dy, x0:x0+w, 3:]/255
L = [D/f"kare/{k}/{i+1:04d}.jpg" for k, n in G for i in range(n)]; zemin = yazi = None
def telefon(i):
    global zemin, yazi
    im = Image.open(L[i]).convert("RGB"); a = np.asarray(im.resize((w, round(w*im.height/im.width)), Image.LANCZOS), np.float32)[:hh-pay]
    c = np.median(a[1:4].reshape(-1, 3), 0)
    if zemin is None: zemin = c
    elif ad in IZLE: zemin = zemin + (c-zemin)*.16  # tam ekran görselli site: çubuk rengi üst kenarı yumuşak izler; diğerlerinde sabit
    y = 255. if zemin @ (.299, .587, .114) < 140 else 0.; yazi = y if yazi is None else yazi + (y-yazi)*.25
    s = np.empty((hh, w, 3), np.float32); s[:] = zemin; s[pay:pay+len(a)] = a; s[:pay] = s[:pay]*(1-da) + yazi*da
    f = K.copy(); f[y0:y1, x0:x0+w] = B + s[:y1-y0]*A; return f
AC, GEC, N = (66, 10, len(L)) if vid else (0, 0, len(L))
raw = b"" if not vid else subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-ss", str(bas), "-i", str(D/f"foto/pexels-video-{vid}.mp4"), "-vf", f"fps={FPS},scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,crop=1080:{h}:0:{kay}" + ISIK.get(ad, "").replace("{h}", str(h)), "-frames:v", str(AC+GEC), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE, check=True).stdout
F = np.frombuffer(raw, np.uint8).reshape(-1, h, 1080, 3); assert len(F) == AC+GEC; oa = o[..., 3:]/255; op = o[..., :3]*oa
out = D/f"out/b-{ad}-1080x{h}.mp4"
p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"1080x{h}", "-r", str(FPS), "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-crf", "17", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-movflags", "+faststart", str(out)], stdin=subprocess.PIPE)
for n in range(AC+N):
    f = F[n]*(1-oa) + op if n < AC+GEC else None
    if n >= AC:
        a = telefon(n-AC)
        if f is None: f = a
        else: t = (n-AC+1)/(GEC+1); t = t*t*(3-2*t); f = f*(1-t) + a*t
    p.stdin.write(np.clip(f+.5, 0, 255).astype(np.uint8).tobytes())
p.stdin.close(); assert p.wait() == 0; print(out.name, round((AC+N)/FPS, 1), "sn")
