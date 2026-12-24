"""Yayın takvimi panosu: kapak/out/yayin/takvim.json (+ varsa aday/yayin/aciklamalar.json) → kapak/out/yayin/takvim.html
Kullanım (kit-v2 içinden): python3 aday/yayin/takvim.py
"""
import json, html, datetime as dt
from pathlib import Path

K = Path(__file__).resolve().parents[2]
Y = K / "kapak/out/yayin"
plan = json.loads((Y / "takvim.json").read_text())
acf = K / "aday/yayin/aciklamalar.json"
ac = json.loads(acf.read_text()) if acf.exists() else {}
GUN = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"]
KN = {"sol": 1, "orta": 2, "sağ": 3}

def kart(p):
    d = p["dosyalar"]; kapak = d[0] if d[0].endswith(".jpg") else d[0].replace(".mp4", "-kapak.jpg")
    a = ac.get(f'{p["satir"]}-{KN[p["kare"]]}', {})
    metin = html.escape(a.get("metin", "")).replace("\n", "<br>") + ("<br><i>" + " ".join(a.get("etiket", [])) + "</i>" if a else "")
    ek = "".join(f'<img loading="lazy" src="{f}">' for f in d[1:]) if len(d) > 1 else ""
    return f'''<div class="p"><div class="t"><b>{p["sira"]:03d}</b> {p["saat"]} · {p["kare"]} · {p["tur"]}</div>
      <a href="{d[0]}" target="_blank"><img loading="lazy" src="{kapak}">{'<span class="v">▶ video</span>' if p["tur"] == "video" else ""}</a>
      {f'<div class="ek">{ek}</div>' if ek else ""}<div class="m">{metin or '<span class="yok">açıklama bekleniyor</span>'}</div></div>'''

gunler = {}
for p in plan: gunler.setdefault(p["tarih"], []).append(p)
blok = []
for tarih, ps in gunler.items():
    d = dt.date.fromisoformat(tarih)
    slotlar = {}
    for p in ps: slotlar.setdefault(p["saat"][:2], []).append(p)
    blok.append(f'<section><h2>{d:%d.%m} {GUN[d.weekday()]}</h2>' + "".join(
        f'<div class="s"><h3>{ss[0]["saat"][:2]}:00 · satır {ss[0]["satir"]} · {html.escape(ss[0]["ad"])}</h3><div class="r">{"".join(kart(p) for p in ss)}</div></div>'
        for ss in slotlar.values()) + "</section>")
# bitmiş profil: en yeni sol üstte → satır 00'dan 41'e, sol-orta-sağ
son = sorted(plan, key=lambda p: (p["satir"], KN[p["kare"]]))
izgara = "".join(f'<img loading="lazy" src="{p["dosyalar"][0] if p["dosyalar"][0].endswith(".jpg") else p["dosyalar"][0].replace(".mp4", "-kapak.jpg")}">' for p in son)
(Y / "takvim.html").write_text(f'''<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Piton · yayın takvimi</title><style>
body{{margin:0;background:#0e0e10;color:#eceae6;font:14px/1.45 -apple-system,system-ui,sans-serif}} .w{{display:grid;grid-template-columns:1fr 380px;gap:28px;padding:24px}}
h1{{font-size:24px;margin:0 0 4px}} .lead{{color:#9a9894;margin:0 0 18px}} section{{border-top:1px solid #2a2a2e;padding:14px 0}} h2{{margin:0 0 8px;font-size:18px}}
h3{{margin:10px 0 8px;font-size:14px;color:#c9c6c0;font-weight:600}} .r{{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}}
.p{{background:#151518;border:1px solid #2a2a2e;border-radius:10px;padding:8px}} .t{{color:#9a9894;font-size:12px;margin-bottom:6px}} .t b{{color:#eceae6}}
.p a{{position:relative;display:block}} .p a img{{width:100%;display:block;border-radius:6px}} .v{{position:absolute;left:8px;top:8px;background:#000c;padding:2px 8px;border-radius:6px;font-size:12px}}
.ek{{display:flex;gap:4px;margin-top:4px;overflow-x:auto}} .ek img{{width:56px;border-radius:3px}} .m{{margin-top:8px;font-size:13px;color:#d4d1cc}} .m i{{color:#8aa4d6;font-style:normal}} .yok{{color:#8a6a1f}}
aside{{position:sticky;top:12px;align-self:start}} .ig{{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;max-height:calc(100vh - 80px);overflow:auto;border-radius:8px}}
.ig img{{width:100%;aspect-ratio:3/4;object-fit:cover;display:block}}
</style></head><body><div class="w"><main><h1>Yayın takvimi · {len(plan)} gönderi</h1>
<p class="lead">{plan[0]["tarih"]} → {plan[-1]["tarih"]} · günde 2 satır (12:00 ve 19:00), satırın kareleri 5 dk arayla sağ → orta → sol. Instagram + Facebook. En alttaki satırdan yukarı doğru; son gün galeri satırı çıkar.
Kapağa tıklayınca dosya açılır. Sağda: hepsi çıktığında profilin görünümü (Instagram ızgarası 3:4 kırpar).</p>{"".join(blok)}</main>
<aside><h3>Bitmiş profil</h3><div class="ig">{izgara}</div></aside></div></body></html>''')
print("takvim.html", len(plan), "gönderi,", len(ac), "açıklama")
