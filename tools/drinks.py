# Yeni derslerin bardakları: mevcut çizimlerden (dolgusu sade olan dört bardak) içeceğin rengini değiştirerek üretir.
# Kullanım: python3 tools/drinks.py public/img/drinks
import cv2, numpy as np, sys, os
d=sys.argv[1]
NEW={ # kod: (temel çizim, içecek rengi)
 "YH":("IK","#e8b23c"),"HR":("IK","#7f93d8"),"IS":("IK","#b67a42"),"FD":("IK","#6fa7a2"),"KF":("IK","#a06a40"),
 "DO":("ZH","#93c489"),"DI":("ZH","#f2c04a"),"AS":("ZH","#3b4fa8"),"BL":("ZH","#45b4cd"),"PS":("ZH","#e08aa2"),"PZ":("ZH","#c4814a"),"SA":("ZH","#e8695c"),
 "KM":("IF","#7cc142"),"CO":("IF","#35a383"),"ST":("IF","#f2a07c"),"SO":("IF","#cc3358"),"HU":("IF","#8a4522"),"MN":("IF","#ecca3e"),"MZ":("IF","#a04fcb"),"SG":("IF","#f38428"),
 "ED":("EN","#7c1c3c"),"KO":("BI","#cf9650"),"ES":("BI","#ead2ae"),"DM":("BI","#3f86c9"),
}
RANGE={"IK":(5,24),"ZH":(125,165),"IF":(105,165),"EN":(165,190),"BI":(22,60)} # OpenCV ton aralığı (0-180)
for code,(base,hx) in NEW.items():
    im=cv2.imread(os.path.join(d,base+".webp"),-1); bgr=im[...,:3]; hsv=cv2.cvtColor(bgr,cv2.COLOR_BGR2HSV).astype(np.float32)
    h,s,v=hsv[...,0].copy(),hsv[...,1],hsv[...,2]; lo,hi=RANGE[base]
    if base=="EN": h[h<20]+=180
    inside=np.clip(np.minimum(h-(lo-6),(hi+6)-h)/6,0,1)
    a,b={"IK":(70,150),"ZH":(18,50),"IF":(30,80),"EN":(60,130),"BI":(35,80)}[base]
    w=inside*np.clip((s-a)/(b-a),0,1); w=cv2.GaussianBlur(w,(0,0),.7)[...,None]
    body=(w[...,0]>.9)&(im[...,3]>200); m=np.median(v[body])
    if base=="IK": m=np.percentile(v[body],72)
    t=np.array([int(hx[i:i+2],16) for i in (5,3,1)],np.float32); r=(v/m)[...,None]
    dark=t*np.clip(r,0,1)**(.55 if base=="IK" else .85); light=t+(255-t)*np.clip((r-1)/.55,0,1)*.7
    new=np.where(r<=1,dark,light)
    out=bgr*(1-w)+new*w
    cv2.imwrite(os.path.join(d,code+".webp"),np.dstack([out.clip(0,255).astype(np.uint8),im[...,3]]),[cv2.IMWRITE_WEBP_QUALITY,88])
