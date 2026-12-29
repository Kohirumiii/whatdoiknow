# Ana sayfadaki eşyalar: Gemini'de yeşil zemine çizilmiş 2x2 resimleri parçalara ayırır, yeşili siler.
# Kullanım: python3 tools/scene.py 1.png 2.png public/img/scene
import sys, os, numpy as np, cv2
one, two, out = sys.argv[1:4]
NAMES = [(one, ["register", "cookie", "cake", "cupcake"]), (two, ["machine", "croissant", "board", "notebook"])]
SIZE = {"register": 480, "machine": 700, "board": 340, "notebook": 340}  # en uzun kenar (ekranda görünenin en az iki katı)
os.makedirs(out, exist_ok=True)
for path, names in NAMES:
    im = cv2.imread(path).astype(np.float32); h, w = im.shape[:2]
    for k, name in enumerate(names):
        y, x = (k // 2) * h // 2, (k % 2) * w // 2
        p = im[y:y + h // 2, x:x + w // 2]; b, g, r = p[..., 0], p[..., 1], p[..., 2]
        spill = g - np.maximum(r, b)                      # ne kadar yeşil fazlası var
        a = 1 - np.clip((spill - 25) / 135, 0, 1)         # tam yeşil 255 → 0, eşya → 1
        # yalnız dış zemine bağlı yeşil silinir; eşyanın içindeki yeşil (çilek yaprağı, nane kâğıdı) kalır
        n, lab, st, _ = cv2.connectedComponentsWithStats((a < .6).astype(np.uint8), connectivity=8)
        pure = [i for i in range(1, n) if st[i, 4] > 12 and np.median(spill[lab == i]) > 90]
        bg = cv2.dilate(np.isin(lab, pure).astype(np.uint8), np.ones((7, 7), np.uint8)) > 0
        a = np.where(bg, a, 1)
        n, lab, st, _ = cv2.connectedComponentsWithStats((a > .3).astype(np.uint8), connectivity=8)
        big = 1 + np.argmax(st[1:, 4]); keep = np.isin(lab, [i for i in range(1, n) if st[i, 4] > st[big, 4] * .004])
        a = np.where(cv2.dilate(keep.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0, a, 0)
        g2 = np.where(bg, np.minimum(g, (r + b) / 2), g)  # kenardaki yeşil yansımayı al
        o = np.dstack([b, g2, r, a * 255]); ys, xs = np.where(a > .05)
        o = o[max(0, ys.min() - 2):ys.max() + 3, max(0, xs.min() - 2):xs.max() + 3]
        s = min(1, SIZE.get(name, 300) / max(o.shape[:2]))
        pm = o.copy(); pm[..., :3] *= pm[..., 3:] / 255     # saydam kenarlar küçülürken koyulaşmasın
        pm = cv2.resize(pm, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
        pm[..., :3] = np.where(pm[..., 3:] > 0, pm[..., :3] * 255 / np.maximum(pm[..., 3:], 1e-3), 0)
        f = os.path.join(out, name + ".webp"); cv2.imwrite(f, pm.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 90])
        print(name, pm.shape[1], "x", pm.shape[0], os.path.getsize(f) // 1024, "KB")
