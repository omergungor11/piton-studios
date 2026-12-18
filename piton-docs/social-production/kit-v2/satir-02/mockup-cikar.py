# PSD'lerden cihaz katmanlarını çıkarır. Kullanım ve lisans: MOCKUP.md
import sys
from psd_tools import PSDImage
from PIL import Image
S, K = sys.argv[1], sys.argv[2]
def find(g, name, kind, vis=True):
    for l in g.descendants():
        if l.name == name and l.kind == kind and l.visible == vis: return l
def crop_to(layer, box):
    im = layer.topil().convert("RGBA"); canvas = Image.new("RGBA", (box[2]-box[0], box[3]-box[1]), (0,0,0,0))
    canvas.paste(im, (layer.bbox[0]-box[0], layer.bbox[1]-box[1])); return canvas
# iPhone (önden)
p = PSDImage.open(S + "/mock/iphone/MD942_Free_iPhone16_Mockup/Free_iPhone_16_Mockup_5.psd")
body = find(p, "iPhone", "pixel"); box = body.bbox
body.topil().save(K + "/iphone-govde.png")
crop_to(find(p, "Highlights", "pixel"), box).convert("RGB").save(K + "/iphone-isik.png")
so = find(p, "Design", "smartobject")
g = so.parent  # ekran biçimi (yuvarlak köşe) "Design" grubunun maskesinde
c = Image.new("L", body.size, 0); c.paste(g.mask.topil(), (g.mask.bbox[0]-box[0], g.mask.bbox[1]-box[1]))
rgba = Image.new("RGBA", body.size, (255,255,255,0)); rgba.putalpha(c); rgba.save(K + "/iphone-ekran-maske.png")
print("iphone", body.size, "ekran", [so.bbox[0]-box[0], so.bbox[1]-box[1], so.bbox[2]-box[0], so.bbox[3]-box[1]])
# MacBook (önden)
p = PSDImage.open(S + "/mock/macbook/MD254_Free_MacBook_Pro_Mockup/Free_MacBook_Pro_1.psd")
body = find(p, "Laptop", "pixel"); box = body.bbox
body.topil().save(K + "/macbook-govde.png")
crop_to(find(p, "Highlights", "pixel"), box).save(K + "/macbook-isik.png")
so = find(p, "Screen", "smartobject"); tb = so.smart_object.transform_box
print("macbook", body.size, "dortgen", [(round(tb[i]-box[0],1), round(tb[i+1]-box[1],1)) for i in range(0,8,2)])
