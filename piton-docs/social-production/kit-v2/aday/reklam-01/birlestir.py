"""Reklam videosu: açılış çekimi 2,2 sn + geçiş + telefonda site gezisi 10 sn. Sayfa kare kare çekilmez: ekran siyahken ve beyazken birer kare
alınır; gövde ışığı ekrana göre doğrusal olduğundan her kare = siyah + ekran * (beyaz - siyah). Saat/pil satırı ayrı saydam katman.
Arkadaki çekim hiç durmaz: telefon gelirken hızı 1'den en çok YAVAS'a iner (çekim kısaysa kalan süreye yayılır), ara kareler optik akışla üretilir.
Kullanım (kit-v2 içinden): python3 aday/reklam-01/birlestir.py <restoran|emlak|sigorta|mobilya> <1350|1920> <katman klasörü (katman.mjs)>  → out/b-<ad>-1080x<h>.mp4"""
import sys, json, subprocess, cv2, numpy as np
from pathlib import Path
from PIL import Image
ad, h, T = sys.argv[1], int(sys.argv[2]), Path(sys.argv[3]); D = Path(__file__).parent; FPS = 30; YAVAS = .5; cv2.setNumThreads(2)
# açılış: (Pexels video, başlangıç sn, 4:5 kırpmada üstten px); gezi: (kare klasörü, kare sayısı)
R = {"restoran": ((35636124, 0, 330), [("ana", 180), ("menu", 120)]), "emlak": ((19086476, 4, 0), [("nexos-villa", 300)]),
     "sigorta": ((35584072, 3, 400), [("alp-kasko", 150), ("alp-teklif", 150)]), "mobilya": ((5972923, 3.4, 330), [("kabizzu-ana", 300)]),
     # None yazılırsa açılışsız, yalnız telefon bölümü çıkar
     "kuyumcu": ((8516633, 3.2, 300), [("favori", 300)]), "kahve": ((17645750, 0, 300), [("coffi", 300)]), "film": ((41431284, 1.5, 330), [("cinetic", 300)]), "gida": ((30285241, 0, 330), [("daily", 300)]), "danisman": ((5637934, 4.6, 430), [("evolve", 300)]),
     "karga": ((10507616, 0, 200), [("karga", 300)]), "velair": ((16403223, 0, 40), [("velair", 300)]), "ambalaj": ((4253720, .3, 330), [("amb-ana", 160), ("amb-urun", 140)])}
ISIK = {"kuyumcu": ",scale=iw*1.04:-2,crop=1080:{h},eq=gamma=0.55:contrast=1.08:saturation=1.15", "film": ",scale=iw*1.05:-2,crop=1080:{h}:(iw-ow)/2:ih-oh"}  # beyaz zeminli çekim karartılır; filmde kamera ekranı yan yazının üstünde kalsın
KOYU = {"kuyumcu": .5, "gida": .6, "danisman": .7, "sigorta": .75, "ambalaj": .7, "velair": .5}  # telefon gelince zemin bu orana kadar kararır (yan yazı okunsun)
YAKLAS = {"kuyumcu": .12, "gida": .1, "velair": .12}  # sonu durulan çekimlerde telefon süresince yavaş yaklaşma
IZLE = ("mobilya", "kuyumcu", "kahve", "film", "gida", "danisman", "karga", "velair")
(vid, bas, kay), G = R[ad][0] or (None, 0, 0), R[ad][1]; kay = 0 if h == 1920 else kay
oku = lambda n, m="RGB": np.asarray(Image.open(T/f"{n}-{h}.png").convert(m), np.float32)
K, W, o, du = (oku(n, "RGBA") for n in ("k", "w", "acilis", "durum")); ka = K[..., 3:]/255; K, W = K[..., :3]*ka, W[..., :3]*ka
b = json.load(open(T/f"kutu-{h}.json")); x0, y0, w, hh, pay = [round(b[k]) for k in ("x", "y", "w", "h", "pay")]
y1 = min(h, y0+hh); A, B = (W-K)[y0:y1, x0:x0+w]/255, K[y0:y1, x0:x0+w]; dy = slice(y0, y0+pay); da = du[dy, x0:x0+w, 3:]/255
L = [D/f"kare/{k}/{i+1:04d}.jpg" for k, n in G for i in range(n)]; zemin = yazi = None
def telefon(i, z):
    global zemin, yazi
    im = Image.open(L[i]).convert("RGB"); a = np.asarray(im.resize((w, round(w*im.height/im.width)), Image.LANCZOS), np.float32)[:hh-pay]
    c = np.median(a[1:4].reshape(-1, 3), 0)
    if zemin is None: zemin = c
    elif ad in IZLE: zemin = zemin + (c-zemin)*.16  # tam ekran görselli site: çubuk rengi üst kenarı yumuşak izler; diğerlerinde sabit
    y = 255. if zemin @ (.299, .587, .114) < 140 else 0.; yazi = y if yazi is None else yazi + (y-yazi)*.25
    s = np.empty((hh, w, 3), np.float32); s[:] = zemin; s[pay:pay+len(a)] = a; s[:pay] = s[:pay]*(1-da) + yazi*da
    f = z*(1-ka) + K; f[y0:y1, x0:x0+w] = z[y0:y1, x0:x0+w]*(1-ka[y0:y1, x0:x0+w]) + B + s[:y1-y0]*A; return f
AC, GEC, N = (66, 10, len(L)) if vid else (0, 0, len(L))
def akis():
    """Çekimin her çıktı anındaki karesi; zaman tek yönde ilerler, bellekte iki kare durur."""
    yol = str(D/f"foto/pexels-video-{vid}.mp4"); pr = json.loads(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=r_frame_rate,duration", "-of", "json", yol], capture_output=True, check=True).stdout)["streams"][0]
    sf = eval(pr["r_frame_rate"]); RAMPA = 24; kalan = float(pr["duration"]) - bas - AC/FPS - .15
    hiz = min(YAVAS, (kalan*FPS - RAMPA/2)/(N - RAMPA/2)); print(ad, "arka plan hızı", round(hiz, 2)); assert hiz > .2
    q = subprocess.Popen(["ffmpeg", "-nostdin", "-loglevel", "error", "-ss", str(bas), "-i", yol, "-vf", f"scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,crop=1080:{h}:0:{kay}" + ISIK.get(ad, "").replace("{h}", str(h)), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    al = lambda: np.frombuffer(q.stdout.read(h*1080*3), np.uint8).reshape(h, 1080, 3)
    dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_FAST); gri = lambda a: cv2.resize(cv2.cvtColor(a, cv2.COLOR_RGB2GRAY), (540, h//2), interpolation=cv2.INTER_AREA)
    X, Y = np.meshgrid(np.arange(1080, dtype=np.float32), np.arange(h, dtype=np.float32)); a, b2, i, v, t = al(), al(), 0, None, 0.
    for n in range(AC+N):
        while int(t*sf) > i: a, b2, i, v = b2, al(), i+1, None
        r = t*sf - i
        if r < .04: yield a.astype(np.float32)
        elif r > .96: yield b2.astype(np.float32)
        else:
            if v is None: v = cv2.resize(dis.calc(gri(a), gri(b2), None), (1080, h))*2
            g = lambda m, k: cv2.remap(m, X+k*v[..., 0], Y+k*v[..., 1], cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
            yield g(a, -r)*(1-r) + g(b2, 1-r)*r
        e = min(1, max(0, (n-AC)/RAMPA)); t += (1 - (1-hiz)*e*e*(3-2*e))/FPS
    q.kill()
oa = o[..., 3:]/255; op = o[..., :3]*oa
out = D/f"out/b-{ad}-1080x{h}.mp4"
p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"1080x{h}", "-r", str(FPS), "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-crf", "17", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-movflags", "+faststart", str(out)], stdin=subprocess.PIPE)
for n, z in enumerate(akis() if vid else (np.zeros((h, 1080, 3), np.float32) for _ in range(N))):
    t = min(1, max(0, (n-AC+1)/(GEC+1))); t = t*t*(3-2*t); z = z*(1 - (1-KOYU.get(ad, 1))*t)
    if ad in YAKLAS and n > AC:
        u = (n-AC)/N; c = 1 + YAKLAS[ad]*u*min(1, u*8)  # ilk anda yumuşak başlar
        z = cv2.warpAffine(z, np.float32([[c, 0, 540*(1-c)], [0, c, h/2*(1-c)]]), (1080, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    f = z*(1-oa) + op if t < 1 else 0
    if n >= AC: f = f*(1-t) + telefon(n-AC, z)*t
    p.stdin.write(np.clip(f+.5, 0, 255).astype(np.uint8).tobytes())
p.stdin.close(); assert p.wait() == 0; print(out.name, round((AC+N)/FPS, 1), "sn")
