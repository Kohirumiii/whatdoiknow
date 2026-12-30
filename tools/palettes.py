# Her dersin renk paleti ve kreması: içeceğin renginden (src/lib/subjectMeta.js) hesaplanır.
# Kullanım: python3 tools/palettes.py   (gerekenler: numpy, pillow)
# Yazdıkları: src/lib/palettes.js ve public/img/cream/<kod>.webp (kod Türkçe harfsiz)
import re, math, json, os, numpy as np
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
src = open(R + "/src/lib/subjectMeta.js", encoding="utf8").read()
D = {m[1]: dict(liq=m[2], a0=m[3], a1=m[4]) for m in re.finditer(r'^\s+"?([A-ZİĞ]{2})"?:\s+\{ en:.*?liq: "(#\w{6})".*?acc: \["(#\w{6})", "(#\w{6})"\]', src, re.M)}
def rgb(h): return np.array([int(h[i:i+2], 16) for i in (1, 3, 5)]) / 255
def lin(c): return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
def unl(c): c = np.clip(c, 0, 1); return np.where(c <= .0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - .055)
M1 = np.array([[.4122214708, .5363325363, .0514459929], [.2119034982, .6806995451, .1073969566], [.0883024619, .2817188376, .6299787005]])
M2 = np.array([[.2104542553, .7936177850, -.0040720468], [1.9779984951, -2.4285922050, .4505937099], [.0259040371, .7827717662, -.8086757660]])
def lch(h): L, a, b = M2 @ np.cbrt(M1 @ lin(rgb(h))); return L, math.hypot(a, b), math.atan2(b, a)
def hx(L, C, H):
    while True:
        l = np.linalg.inv(M1) @ (np.linalg.inv(M2) @ np.array([L, C * math.cos(H), C * math.sin(H)])) ** 3
        if l.min() > -1e-4 and l.max() < 1.0001 or C < .002: break
        C *= .96
    return "#" + "".join("%02x" % round(x * 255) for x in unl(l))
lum = lambda h: lin(rgb(h)) @ [.2126, .7152, .0722]
def cr(a, b): x, y = sorted((lum(a), lum(b)), reverse=True); return (x + .05) / (y + .05)
def pal(d):
    L, C, H0 = lch(d["liq"]); H = H0; k = min(C, .132); m = min(max(L, .47), .80); deg = math.degrees(H) % 360
    if 62 < deg < 118: H = math.radians(62 + (deg - 62) * .12)  # koyu sarı zeytin yeşili durur: karamele kaydır
    Hs = (H + H0) / 2
    p = dict(frame=hx(.375, min(C*.75, .082), H), fin=hx(.25, min(C*.5, .07), H), wall=hx(.215, min(C*.2, .024), H), b0=hx(.255, min(C*.18, .026), H), b1=hx(.185, min(C*.14, .02), H), front=hx(.255, min(C*.5, .055), H), acc=d["a1"], ink=d["a0"])
    ca, cb, cc = hx(m-.20, k*.85, Hs), hx(m, k*.92, H0), hx(min(m+.14, .95), k*.55, H0)
    Lb, Cb, Hb = lch(cb); p["day"] = hx(.83, min(Cb*.42, .055), Hb)
    while cr(p["ink"], "#dcc9a8") < 4.5: l, c, h = lch(p["ink"]); p["ink"] = hx(l-.02, c, h)   # kâğıt üstünde okunsun
    for a, b in ((p["acc"], p["b0"]), ("#dccbb8", p["b0"]), ("#fff6e6", p["frame"]), (p["ink"], "#efe2cb"), ("#1d150f", p["acc"])): assert cr(a, b) >= 4.5, d
    return p, (ca, cb, cc)
def tint(a, cols):
    y = a[..., :3] @ [.299, .587, .114]; ys = [rgb(h) @ [.299, .587, .114] * 255 for h in ("#8f6e57", "#bd9e84", "#e3cdb5")]
    t = np.interp(y, ys + [255], [0, 1, 2, 3]); c = [rgb(h) for h in cols]; c = np.array(c + [(c[2] + 2) / 3]) * 255
    return Image.fromarray(np.stack([np.interp(t, [0, 1, 2, 3], c[:, i]) for i in range(3)] + [a[..., 3]], -1).round().astype("uint8"), "RGBA")
A = str.maketrans("İ", "I"); base = np.array(Image.open(R + "/public/img/cream.webp").convert("RGBA").resize((2600, 430), Image.LANCZOS)).astype(float)
os.makedirs(R + "/public/img/cream", exist_ok=True); out = {}
for k, d in D.items():
    out[k], cols = pal(d); tint(base, cols).save(f"{R}/public/img/cream/{k.translate(A)}.webp", quality=72, method=6)
js = "/* tools/palettes.py yazar, elle değiştirme. Her dersin rengi içeceğinden gelir. */\nexport const PALETTES = {\n" + "".join(f'  "{k}": {json.dumps(p)},\n' for k, p in out.items()) + "};\n"
open(R + "/src/lib/palettes.js", "w", encoding="utf8").write(js); print(len(out), "palet")
