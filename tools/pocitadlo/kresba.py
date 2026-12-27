"""Maliar pre počítadlo (ka7x2m): krajina podľa hodiny, rastliny v kvetináči, svetlo a prevod na pixel art.

Maľuje sa vo veľkom, 1 pixel výsledku = 4 body maľby. Súradnice: x 0..780 je stred obrazu, parapet začína na y=1196.
"""
import cv2, numpy as np
from pathlib import Path
SRC=Path(__file__).parent/'zdroj'
SILL,EDGE=1196,1300
def grid(x0,x1,y0,y1):
    global xx,yy,X0,Y0,W,H
    X0,Y0,W,H=x0,y0,x1-x0,y1-y0;yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32)
grid(-90,870,-240,1700)
hx=lambda h:np.array([int(h[i:i+2],16) for i in (1,3,5)],np.float32)/255
def ramp(t,stops):
    t=np.clip(t,0,1).astype(np.float32);g=np.linspace(0,1,512);o=np.zeros((512,3),np.float32)
    for (a,ca),(b,cb) in zip(stops,stops[1:]):
        m=(g>=a)&(g<=b);k=((g-a)/(b-a))[...,None];k=k*k*(3-2*k);o=np.where(m[...,None],hx(ca)*(1-k)+hx(cb)*k,o)
    return o[(t*511).astype(np.int32)].astype(np.float32)
_F={}
def fbm(seed,sx,sy,oct=4):
    key=(seed,sx,sy,oct,W,H)
    if key in _F:return _F[key]
    r=np.random.default_rng(seed);z=np.zeros((H,W),np.float32);a=1
    for i in range(oct):
        n=r.normal(0,1,(max(3,int(H/sy)+2),max(3,int(W/sx)+2))).astype(np.float32);z+=a*cv2.resize(n,(W,H),interpolation=cv2.INTER_CUBIC);a*=.5;sx/=2;sy/=2
    z=(z-z.mean())/z.std();_F[key]=z;return z

PH={
 'rano':dict(sky=[(0,'#6f9fb0'),(.32,'#a9c3c0'),(.62,'#ecd9bd'),(.78,'#f8cfa6'),(1,'#f3c49b')],hills=['#c9c0b1','#a3b1a8','#7b9a92','#537d76','#34605b'],fog='#f3dcc0',fogk=[.75,.62,.5,.36,.22],disc=(585,690,38,'#fff6dd'),glow=('#ffe9bd',.62,300),wood=['#e2b48b','#b97f5b','#83523f','#4e3034'],stars=0,cloud=('#fbeedb',.55)),
 'den':dict(sky=[(0,'#6fadc8'),(.34,'#9ccbd3'),(.64,'#cfe4da'),(.80,'#eaeed7'),(1,'#e6e9cf')],hills=['#b3cbc4','#8db4a6','#659a84','#447c65','#2b604f'],fog='#e2eddd',fogk=[.7,.55,.42,.28,.16],disc=(610,250,36,'#fffdf0'),glow=('#fdf8dc',.5,260),wood=['#e8bd93','#c08a62','#855a42','#4f3331'],stars=0,cloud=('#ffffff',.85)),
 'vecer':dict(sky=[(0,'#2c3160'),(.30,'#6a4a7e'),(.56,'#c96d78'),(.74,'#f5a36f'),(1,'#ffd093')],hills=['#b06a7c','#865374','#5c4068','#3c3159','#262546'],fog='#f0936f',fogk=[.55,.45,.32,.2,.1],disc=(585,800,46,'#ffe6ae'),glow=('#ffb271',.7,330),wood=['#d98a63','#965652','#5e3547','#35233d'],stars=14,cloud=('#f58f7d',.5)),
 'noc':dict(sky=[(0,'#0c1533'),(.35,'#172a55'),(.65,'#2e4a78'),(1,'#5a7899')],hills=['#3f5c85','#2e4872','#20365d','#16274a','#0e1b38'],fog='#7f9fbb',fogk=[.5,.42,.3,.18,.08],disc=(580,300,40,'#f6efd2'),glow=('#a9c6de',.40,260),wood=['#a8674b','#6e4243','#432b3c','#231d36'],stars=90,cloud=('#6f8fb5',.35))}
PH['mesiac']=dict(PH['noc'],disc=(390,640,150,'#f3ecd0'),glow=('#b9d3e4',.62,330))

def landscape(ph,seed=4):
    p=PH[ph];t=np.clip(yy/1060,0,1);im=ramp(t+.012*fbm(1,500,90),p['sky'])
    dx,dy,dr,dc=p['disc'];d=np.hypot(xx-dx,yy-dy);gc,gk,gs=p['glow'];r=np.random.default_rng(8)
    for i in range(int(p['stars']*1.7)):
        x,y,b=r.integers(10,W-10),int(r.random()**1.2*960),r.random()
        if np.hypot(x+X0-dx,y+Y0-dy)<dr+30:continue
        y=y//4*4;x=x//4*4;im[y:y+4,x:x+4]=im[y,x]*(1-b)+hx('#fff7e0')*b
    cl=fbm(21,420,46,5);c=np.clip(cl*.5-.15,0,1)*np.clip(1-abs(yy-(430 if ph!='den' else 480))/(360 if ph!='den' else 420),0,1);cc,ck=p['cloud'];k=(c*ck)[...,None]
    im=im*(1-k)+hx(cc)*k
    g=(np.exp(-(d/gs)**1.25)*gk)[...,None];im=im*(1-g)+hx(gc)*g
    m=np.clip(dr-d+.5,0,1)[...,None]
    if ph=='noc':m=m*(1-np.clip(dr*.98-np.hypot(xx-dx+17,yy-dy+9)+.5,0,1)[...,None])
    im=im*(1-m)+hx(dc)*m
    if ph=='mesiac':
        cr=np.clip(fbm(33,90,80,4)*.5,0,1)*np.clip(150-d,0,1);sh=np.clip((d/150)**3,0,1)*np.clip(150-d,0,1);k=(cr*.16+sh*.16)[...,None];im=im*(1-k)+hx('#8fa6b4')*k
    X=np.arange(X0,X0+W);base=[790,868,948,1040,1132];amp=[64,52,44,34,26]
    for i,(b,a,col) in enumerate(zip(base,amp,p['hills'])):
        rr=np.random.default_rng(seed*10+i);f=rr.random(3)*6
        rid=b-a*(.6*np.sin(X/780*4.2+f[0])+.3*np.sin(X/780*9.1+f[1])+.12*np.sin(X/780*23+f[2]));top=rid.copy()
        if i>=1:
            step=[0,9,12,17,26][i];hh=[0,15,30,52,86][i];x=X0-20.
            while x<X0+W+20:
                x+=step*(.55+rr.random()*.9);h=hh*(.45+rr.random()*.8);wd=h*(.20+.06*rr.random());xi=int(np.clip(x-X0,0,W-1));lo,hi=int(max(X0,x-wd)),int(min(X0+W,x+wd+1))
                for q in range(lo,hi):
                    u=abs(q-x)/wd;top[q-X0]=min(top[q-X0],rid[xi]+4-h*(1-u)+(h*.06)*np.sin(u*17+x))
        M=np.clip(yy-top[None,:]+.5,0,1)
        if i==1:   # hrad v hmle
            kx,ky=118-X0,int(rid[150-X0])+6-Y0
            def box(x0,y0,x1,y1):M[y0:y1,x0:x1]=1
            box(kx,ky-46,kx+92,ky+20)
            for tx in(kx-6,kx+78):
                box(tx,ky-66,tx+20,ky+20)
                for q in range(20):M[ky-66-int(16*(1-abs(q-9.5)/10)):ky-60,tx+q]=1
            for q in range(92):M[ky-46-int(14*min(1,min(q,91-q)/14)):ky-40,kx+q]=1
        fogc=hx(p['fog']);k=np.clip((yy-top[None,:])/210,0,1)**.9*p['fogk'][i];tex=1+.05*fbm(40+i,60,20,3)
        C=hx(col)*tex[...,None];C=C*(1-k[...,None])+fogc*k[...,None]
        rim=np.clip(1-(yy-top[None,:])/7,0,1)*(yy>=top[None,:])*np.exp(-np.abs(xx-dx)/260)*(.45 if ph!='den' else .2);C=C*(1-rim[...,None])+hx(gc)*rim[...,None]
        im=im*(1-M[...,None])+C*M[...,None]
        ban=(np.clip(fbm(60+i,520,30,3)*.4+.1,0,1)*np.exp(-((yy-(b+52))/34)**2)*p['fogk'][i]*.9)[...,None];im=im*(1-ban)+fogc*ban
    return im
def wood(im,ph):
    a,b,c,d=[hx(q) for q in PH[ph]['wood']];gr=fbm(90,900,9,3);kn=fbm(91,300,26,3)
    top=(yy>=SILL)&(yy<EDGE);t=((yy-SILL)/(EDGE-SILL))[...,None]
    C=b*(1-t*.35)+a*(t*.35);C=C*(1+.07*gr[...,None]);lx=np.exp(-((xx-495+(yy-SILL)*.8)/210)**2)[...,None]*(.55 if ph!='noc' else .1);C=C*(1-lx)+a*lx
    im=np.where(top[...,None],C,im)
    fr=yy>=EDGE;t2=np.clip((yy-EDGE)/330,0,1)[...,None];F=c*(1-t2)+d*t2;F=F*(1+.055*gr[...,None]+.03*kn[...,None]);im=np.where(fr[...,None],F,im)
    for y,h,col in[(SILL,5,a),(EDGE-6,8,a*1.04),(EDGE+2,12,c*.72)]:
        y-=Y0
        if y<H:im[y:y+h]=im[y:y+h]*.2+col*.8
    sx=330 if ph!='noc' else 520;sh=(np.exp(-(((xx-sx-(yy-SILL)*(-.6 if ph!='noc' else .5))/150)**2+((yy-SILL-66)/22)**2)*1.1)*.5*((yy>SILL)&(yy<EDGE-6)))[...,None]
    return im*(1-sh)+d*sh
class Layer:
    """premultiplikovaná RGBA vrstva"""
    def __init__(s):s.a=np.zeros((H,W,4),np.float32)
    def comp(s,C,A):
        A=np.clip(A,0,1)[...,None];C=np.asarray(C,np.float32);s.a=np.concatenate([C*A+s.a[...,:3]*(1-A),A+s.a[...,3:]*(1-A)],-1);return s
    def over(s,b):s.a=b.a+s.a*(1-b.a[...,3:]);return s
def place(L,q,cx,by,hh,stemx=None):
    s=hh/q.shape[0];q=np.dstack([q[...,:3]*q[...,3:],q[...,3]]).astype(np.float32);q=cv2.resize(q,None,fx=s,fy=s,interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_LINEAR);h,w=q.shape[:2]
    if stemx is None:
        c=np.where(q[-max(3,int(14*min(1,s*1.4))):,:,3]>.4)[1];stemx=c.mean() if len(c) else w/2
    else:stemx*=s
    x0,y0=int(cx-stemx)-X0,int(by-h)-Y0;a,b=max(0,x0),max(0,y0);c,d=min(W,x0+w),min(H,y0+h);s=q[b-y0:d-y0,a-x0:c-x0];t=L.a[b:d,a:c];L.a[b:d,a:c]=s+t*(1-s[...,3:]);return L
def load(n):return cv2.cvtColor(cv2.imread(str(SRC/(n+'.png')),-1),cv2.COLOR_BGRA2RGBA).astype(np.float32)/255
def bright(q,s=1.,v=1.,g=1.):
    h=cv2.cvtColor(np.clip(q[...,:3],0,1),cv2.COLOR_RGB2HSV);h[...,1]=np.clip(h[...,1]*s,0,1);h[...,2]=np.clip(h[...,2]**g*v,0,1);q=q.copy();q[...,:3]=cv2.cvtColor(h,cv2.COLOR_HSV2RGB);return q
def candle(ph):
    L=Layer()
    if ph not in('vecer','noc'):return L,None
    cx,by,h=168,SILL+66,92
    e=((xx-cx)/62)**2+((yy-by)/15)**2;L.comp(ramp(.6-(xx-cx)/120,[(0,'#5b4a5c'),(1,'#e8c9a0')]),(1-e)*14)
    u=(xx-cx)/25;g=np.clip((yy-(by-h))/h,0,1);L.comp(ramp(.95-.55*abs(u+.2)-.5*g,[(0,'#8a4f4a'),(.5,'#e9b07c'),(1,'#fff3cf')]),np.clip((1-abs(u))*25+.5,0,1)*((yy<by-2)&(yy>by-h+4*np.sin(xx*.2))))
    fy=by-h-24;return L,(cx,fy)
B4=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],np.float32)/16-.47
M1=np.array([[.4122214708,.5363325363,.0514459929],[.2119034982,.6806995451,.1073969566],[.0883024619,.2817188376,.6299787005]],np.float32);M2=np.array([[.2104542553,.793617785,-.0040720468],[1.9779984951,-2.428592205,.4505937099],[.0259040371,.7827717662,-.808675766]],np.float32)
lin=lambda c:np.where(c<=.04045,c/12.92,((np.maximum(c,0)+.055)/1.055)**2.4);enc=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.maximum(c,0)**(1/2.4)-.055)
ok=lambda c:(np.cbrt(lin(np.clip(c,0,1))@M1.T)@M2.T).astype(np.float32)
iok=lambda o:enc(np.clip(((o@np.linalg.inv(M2).T)**3)@np.linalg.inv(M1).T,0,1))
WGT=np.array([1,1.7,1.7],np.float32)
def palette(px,k,seed=2):
    cv2.setRNGSeed(seed);_,_,c=cv2.kmeans((px*WGT).astype(np.float32),k,None,(3,40,1e-5),3,cv2.KMEANS_PP_CENTERS);return c
def index(o,c,dith=0.):
    h,w=o.shape[:2];q=o
    if dith:q=o+np.tile(B4,(h//4+1,w//4+1))[:h,:w,None]*dith*np.array([1,.25,.25],np.float32)
    q=(q*WGT);d=np.stack([((q-ci)**2).sum(-1) for ci in c],-1);return d.argmin(-1)
def clean(i,m):
    """osamelé body splynú s okolím"""
    o=i.copy();h,w=i.shape
    for y in range(1,h-1):
        for x in np.where(m[y,1:w-1])[0]+1:
            n=[(y-1,x),(y+1,x),(y,x-1),(y,x+1)]
            if any(m[a]and i[a]==i[y,x] for a in n):continue
            v=[i[a] for a in n if m[a]]
            if len(v)>=3:o[y,x]=max(set(v),key=v.count)
    return o
def scene(im,k=18,dith=.050):
    """pozadie: zmenšenie, paleta, jemný raster"""
    s=cv2.resize(np.clip(im,0,1).astype(np.float32),(im.shape[1]//4,im.shape[0]//4),interpolation=cv2.INTER_AREA);o=ok(s);c=palette(o.reshape(-1,3),k);return (np.clip(iok(c[index(o,c,dith)]/WGT),0,1)*255).round().astype(np.uint8)
