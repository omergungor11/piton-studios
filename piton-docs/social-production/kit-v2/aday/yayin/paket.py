"""Yayın paketi: ızgara render'larını tek tek gönderiye keser, iç kareleri ve videoları yanına koyar, takvimi yazar.
Kullanım (kit-v2 içinden): node -e 'global.window={};require("./kapak/ic-veri.js");console.log(JSON.stringify(window.IC))' > kapak/out/ic.json
                           python3 aday/yayin/paket.py [başlangıç tarihi YYYY-MM-DD]
Çıktı: kapak/out/yayin/ (gitignore'da) · <sıra>_<tarih>_<saat>_r<NN>-<kare>[-<k>].jpg|mp4 + takvim.json
Sıra: Instagram en yeni gönderiyi sol üste koyar → en alttaki satırdan yukarı, her satırda sağ → orta → sol.
"""
import json, re, shutil, subprocess, sys, datetime as dt
from pathlib import Path
from PIL import Image

K = Path(__file__).resolve().parents[2]  # kit-v2
OUT = K / "kapak/out/yayin"
BAS = dt.date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else dt.date(2026, 12, 22)
SAAT = ["12:00", "19:00"]  # günde iki satır; satırın üç karesi 0, 5, 10 dk arayla
KONU = {"07": "Karar", "06": "Vaka", "05": "Stüdyo", "04": "Arama", "03": "Fiyat", "01": "Müşteri yolu", "08": "WhatsApp", "09": "Reklam",
        "10": "Harita", "11": "Hız", "12": "Instagram", "13": "Randevu", "14": "Eski site"}
AD = {"karga": "Karga", "satis": "Online satış", "alp-sigorta": "Alp Sigorta", "danisma": "Yapay zekâ danışmanlığı", "mobil": "Mobil",
      "nexos-investment": "Nexos", "sahip": "Sahiplik", "horizonte": "Horizonte", "bulut": "Bulut / yedek", "yzsite": "Yapay zekâ ve site",
      "menu": "Menü (3 Monkey)", "ambalaj-cini": "Ambalaj Cini", "kabizzu": "Kabizzu", "rag": "Firma bilgisi (RAG)", "futurist": "Futurist",
      "jefferson": "Jefferson", "dil": "Çok dil", "fur-crm": "Tek program (FurCRM)", "model": "Özel model", "grail": "Grail",
      "site": "Hizmetler · Site", "satis-h": "Hizmetler · Satış", "yonetim": "Hizmetler · Yönetim", "buyume": "Hizmetler · Büyüme",
      "yz": "Hizmetler · Yapay zekâ", "altyapi": "Hizmetler · Altyapı", "marka-isaret": "Marka · İşaret", "marka-kit": "Marka · Kit"}
VIDEO = {"karga", "horizonte", "futurist", "jefferson", "fur-crm", "grail"}  # 2. ve 3. kare video (hareket/out/gonderi-<slug>-mobil|masaustu.mp4)

order = json.loads(re.search(r"const ORDER = (\[.*?\]);", (K / "kapak/satirlar.html").read_text()).group(1))
ic = {r[0]: r for r in json.loads((K / "kapak/out/ic.json").read_text())}
rows = [("00", "galeri", "Galeri · proje duvarı")]
for i, o in enumerate(order, 1):
    t, _, s = o.partition(":")
    nn = f"{i:02d}"
    rows.append((nn, o, KONU[o] if not s else AD["satis-h" if o == "h:satis" else s]))

if OUT.exists(): shutil.rmtree(OUT)
OUT.mkdir(parents=True)
plan, sira = [], 0
for n, (nn, o, ad) in enumerate(reversed(rows)):
    gun, slot = divmod(n, 2)
    tarih = BAS + dt.timedelta(days=gun)
    h, m = map(int, SAAT[slot].split(":"))
    grid = Image.open(K / f"kapak/out/grup-satir-{nn}.png").convert("RGB")
    slug = o.partition(":")[2]
    for adim, j in enumerate((2, 1, 0)):  # sağ, orta, sol
        sira += 1
        saat = f"{h:02d}:{m + 5 * adim:02d}"
        on = f"{sira:03d}_{tarih:%m-%d}_{saat.replace(':', '')}_r{nn}-{j + 1}"
        dosya = []
        if slug in VIDEO and j > 0 and o.startswith("p:"):
            v = K / f"hareket/out/gonderi-{slug}-{'mobil' if j == 1 else 'masaustu'}.mp4"
            grid.crop((j * 1080, 0, j * 1080 + 1080, 1350)).save(OUT / f"{on}-kapak.jpg", quality=94, subsampling=0)  # video kapağı
            # Meta'nın planlayıcısı kapak seçtirmiyor, Instagram ilk kareyi alır; kayıt sitenin yükleme ekranıyla başlıyor.
            # Izgaradaki kare 1 sn durur, 0,5 sn geçişle kayda bağlanır.
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-loop", "1", "-framerate", "30", "-t", "1.5", "-i", OUT / f"{on}-kapak.jpg", "-i", v,
                            "-filter_complex", "[0:v]format=yuv420p,setsar=1[a];[1:v]fps=30,format=yuv420p,setsar=1[b];[a][b]xfade=transition=fade:duration=0.5:offset=1[v]",
                            "-map", "[v]", "-c:v", "libx264", "-crf", "18", "-preset", "slow", "-movflags", "+faststart", OUT / f"{on}.mp4"], check=True)
            dosya.append(f"{on}.mp4")
            tur = "video"
        else:
            grid.crop((j * 1080, 0, j * 1080 + 1080, 1350)).save(OUT / f"{on}-1.jpg", quality=94, subsampling=0); dosya.append(f"{on}-1.jpg")
            tur = "görsel"
            if nn in ic:
                _, _, _, posts = ic[nn][:4]
                p = posts[j]; say = p[3] if len(p) > 3 else 2
                for k in range(2, say + 2):
                    src = K / f"kapak/out/ic-{p[0]}-{k}.png"
                    Image.open(src).convert("RGB").save(OUT / f"{on}-{k}.jpg", quality=94, subsampling=0); dosya.append(f"{on}-{k}.jpg")
                if say: tur = f"kaydırmalı ({say + 1})"
        plan.append({"sira": sira, "tarih": f"{tarih:%Y-%m-%d}", "saat": saat, "satir": nn, "ad": ad, "kare": ["sol", "orta", "sağ"][j], "tur": tur, "dosyalar": dosya})
(OUT / "takvim.json").write_text(json.dumps(plan, ensure_ascii=False, indent=1))
print(len(plan), "gönderi ·", plan[0]["tarih"], "→", plan[-1]["tarih"], "·", sum(len(p["dosyalar"]) for p in plan), "dosya")
