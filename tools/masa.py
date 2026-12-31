"""Masa dokusu: public/img/masa.webp. Gri, döşenebilir; rengi CSS verir (çarpma ile)."""
import numpy as np, pathlib
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
R=np.random.default_rng(7); W,H,P=1200,640,160   # 4 geniş tahta
def noise(sx,sy):
    a=gaussian_filter(R.standard_normal((H,W)),(sy,sx),mode='wrap'); return a/a.std()
out=np.zeros((H,W)); yy,xx=np.mgrid[0:H,0:W].astype(float)
warp=noise(170,16)*9+noise(60,7)*1.6
for k in range(H//P):
    fib=noise(130,1.1)*.45+noise(70,.6)*.3+noise(26,.45)*.16
    ring=np.sin((yy*.23+warp*.75+R.uniform(0,9))+noise(240,26)*1.5)
    ring=np.sign(ring)*np.abs(ring)**1.4
    pore=np.clip(noise(16,.45)-1.7,0,2)
    g=.80+.045*fib+.05*ring*np.clip(.6+noise(150,30)*.4,0,1.2)-.07*pore+R.uniform(-.045,.045)
    y=slice(k*P,(k+1)*P); shift=int(R.integers(0,W))
    out[y]=np.roll(g,shift,1)[y]
d=yy%P; edge=np.minimum(d,P-d)
out*=1-.10*np.exp(-edge/5); out[(d<1.5)|(d>P-1.5)]*=.62; out[(d>=1.5)&(d<3)]*=1.07
img=Image.fromarray((np.clip(out,0,1)*255).astype('uint8'))
p=pathlib.Path(__file__).parent.parent/'public/img/masa.webp'; img.convert('RGB').save(p,quality=62,method=6); print(p.stat().st_size)
