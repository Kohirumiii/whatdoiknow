# Krema: yükseklik haritasından ışıklandırılmış, gerçek akışkan gibi birleşen damlalar.
# Kullanım: python3 tools/cream.py public/img/cream.webp [bol]
import numpy as np, cv2, sys
S=1.5; W,H=2600,430; OX=600   # tasarım x=0 -> 600
w,h=int(W*S),int(H*S)
rng=np.random.default_rng(7)
def noise(xs,scale,seed):
    r=np.random.default_rng(seed); k=r.uniform(-1,1,int(W/scale)+4); 
    t=(xs)/scale; i=t.astype(int); f=t-i; f=f*f*(3-2*f); return k[i]*(1-f)+k[i+1]*f
mask=np.zeros((h,w),np.uint8)
xs=np.arange(w)/S
base=36+12*noise(xs,150,1)+8*noise(xs,63,2)+3*noise(xs,27,3)
for i,b in enumerate(base): mask[:int(max(18,b)*S),i]=255
# x, kök yarıçapı, uç yarıçapı, uzunluk, yana kayma
D=[(-560,26,20,190,8),(-470,14,9,88,0),(-420,34,24,300,-6),(-330,16,11,120,4),(-268,30,16,86,0),(-190,22,17,230,5),(-120,18,10,96,-3),(-62,40,25,350,6),
 (-26,24,12,140,-5),(34,20,9,68,0),(96,30,10,60,0),(160,18,9,78,0),(233,22,10,250,0),(286,20,9,74,0),(352,30,9,62,0),(420,18,10,84,-2),(470,30,9,60,0),(556,16,8,78,1),
 (618,46,13,58,0),(676,18,8,72,0),(752,52,14,60,0),(836,30,10,68,0),(905,20,9,82,0),(962,30,10,66,2),(1012,16,8,76,0),(1090,26,10,64,-1),(1150,18,9,80,0),(1207,22,10,190,0),(1262,20,9,86,0),
 (1330,20,9,70,0),(1424,42,25,372,-5),(1474,22,13,176,4),(1540,18,10,92,0),(1610,32,20,268,5),(1690,18,10,110,-3),(1770,28,16,200,4),(1850,34,22,318,-5),(1930,16,10,104,0)]
if "bol" in sys.argv:   # daha bol akış: kalın tavan, daha geniş ve daha çok damla
    mask[:]=0; base=base+17
    for i,b in enumerate(base): mask[:int(max(30,b)*S),i]=255
    D=[(x,r0*1.2,r1*1.2,min(L*1.12+12,392),dx) for x,r0,r1,L,dx in D if x<0 or x>1400]
    D+=[(-30,24,17,240,-3),(-98,22,14,170,2),(22,26,13,104,2),(70,20,9,74,0),(118,30,8,64,0),(196,26,13,98,3),(256,34,21,350,-2),(300,18,12,128,3),
        (344,26,10,92,0),(392,20,14,138,2),(430,16,9,96,0),(486,30,12,112,-2),(552,20,10,92,2),(610,44,17,82,0),(680,22,9,76,0),(752,52,18,84,2),(836,32,11,78,0),
        (900,22,11,102,0),(956,28,14,132,3),(1008,18,9,90,0),(1062,24,13,120,-2),(1112,18,10,100,0),(1184,32,19,286,-2),(1218,20,13,184,3),(1262,18,9,86,0),(1330,26,10,84,0),
        (1420,40,24,392,-3),(1456,26,16,230,3)]
for x,r0,r1,L,dx in D:
    n=int(L*2)
    for k in range(n):
        t=k/(n-1); y=18+t*(L-18-r1)
        neck=r1*0.62
        r=r0*(1-t)**3.2+neck*(1-(1-t)**3.2)
        if t>.62: r=max(r, neck+(r1-neck)*np.sin((t-.62)/.38*np.pi/2)**1.6)
        cx=(x+OX+dx*np.sin(t*2.6))*S
        cv2.circle(mask,(int(cx*8),int(y*S*8)),int(r*S*8),255,-1,cv2.LINE_AA,3)
def goo(m,s): b=cv2.GaussianBlur(m,(0,0),s*S); return b
g=goo(mask,7).astype(np.float32)/255
alpha=np.clip((g-.5)*7*S+.5,0,1)
solid=(alpha>.5).astype(np.uint8)
d=cv2.distanceTransform(solid,cv2.DIST_L2,5)/S
R=17.0
z=np.sqrt(np.clip(1-(1-np.clip(d/R,0,1))**2,0,1))*R      # yuvarlak kenar
z=cv2.GaussianBlur(z,(0,0),2.6*S)
z+=cv2.GaussianBlur(np.random.default_rng(3).normal(0,1,(h,w)).astype(np.float32),(0,0),34*S)*60  # hafif yüzey dalgası
gy,gx=np.gradient(z*S); 
N=np.dstack([-gx,-gy,np.ones_like(gx)*1.15]); N/=np.linalg.norm(N,axis=2,keepdims=True)
Ld=np.array([-.45,-.65,.62]); Ld/=np.linalg.norm(Ld); diff=np.clip(N@Ld,0,1)
Hv=Ld+np.array([0,0,1]); Hv/=np.linalg.norm(Hv); spec=np.clip(N@Hv,0,1)**46
def hexc(s): return np.array([int(s[i:i+2],16) for i in (1,3,5)],float)
a,b,c=map(hexc,("#8f6e57","#bd9e84","#e3cdb5"))   # gölge, krema, ışık
t=np.clip((diff-.18)/.72,0,1)[...,None]
col=np.where(t<.55,a+(b-a)*(t/.55),b+(c-b)*((t-.55)/.45)); col=col+(255-col)*(spec*.38)[...,None]
cv2.imwrite(sys.argv[1],np.dstack([np.clip(col,0,255)[...,::-1],alpha*255]).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,86])
