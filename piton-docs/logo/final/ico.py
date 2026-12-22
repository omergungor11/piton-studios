# favicon.ico: 16, 32, 48 PNG'lerinden (PNG gömülü ICO)
import os, struct
here = os.path.dirname(os.path.abspath(__file__))
imgs = [open(os.path.join(here, "png", f"favicon-{s}.png"), "rb").read() for s in (16, 32, 48)]
head, off, body = struct.pack("<HHH", 0, 1, len(imgs)), 6 + 16 * len(imgs), b""
for s, data in zip((16, 32, 48), imgs):
    head += struct.pack("<BBBBHHII", s, s, 0, 0, 1, 32, len(data), off + len(body)); body += data
open(os.path.join(here, "favicon.ico"), "wb").write(head + body); print("favicon.ico", len(head + body))
