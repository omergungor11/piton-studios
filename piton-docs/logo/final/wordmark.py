# Sitenin yazı logosunu (Outfit 700, 170 birim; harf konumları site-v2 Header.tsx ile aynı) vektör yola çevirir.
# Kullanım: PYTHONPATH=<brotli> python3 final/wordmark.py  → final/svg/piton-yazi.svg
import io, os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
here = os.path.dirname(os.path.abspath(__file__))
f = TTFont(os.path.join(here, "..", "assets", "Outfit-latin.woff2"))
f = instantiateVariableFont(f, {"wght": 700})
gs, cmap, upm = f.getGlyphSet(), f.getBestCmap(), f["head"].unitsPerEm
k = 170 / upm
d = ""
for ch, x in zip("piton", [0, 112, 164, 232, 342]):
    pen = SVGPathPen(gs)
    gs[cmap[ord(ch)]].draw(TransformPen(pen, (k, 0, 0, -k, x, 154)))
    d += pen.getCommands()
os.makedirs(os.path.join(here, "svg"), exist_ok=True)
open(os.path.join(here, "svg", "piton-yazi.svg"), "w").write(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 190.6" fill="currentColor"><path d="{d}"/></svg>\n')
open(os.path.join(here, "wordmark-path.txt"), "w").write(d)
print("ok", len(d))
