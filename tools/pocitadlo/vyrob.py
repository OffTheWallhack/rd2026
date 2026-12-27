#!/usr/bin/env python3
"""Vyrobí všetky obrázky počítadla do ka7x2m/obr a ka7x2m/widget.

Spusti:  python3 tools/pocitadlo/vyrob.py [pozadia] [rastliny] [medaily] [pismo]
Treba:   pip install numpy opencv-python-headless pillow fonttools
Po zmene obrázkov zvýš VER v ka7x2m/index.html, aby si telefón stiahol nové.
"""
import sys, json, cv2, numpy as np
from pathlib import Path
from multiprocessing import Pool
from PIL import Image
import kresba as K, rastliny as R
from kresba import ramp, hx, PH, ok, iok
OUT=Path(__file__).resolve().parents[2]/'ka7x2m';OBR=OUT/'obr';WID=OUT/'widget'
SIZES=dict(v=(196,235),k=(126,151),g=(62,74),m=(52,62),s=(38,46))      # veľká, krátky displej, záhrada, malá
LIGHT=dict(den='d',vecer='v',noc='n')
def png(a,f,n=None):
    im=Image.fromarray(a)
    im.quantize(n or 255,method=2 if a.shape[2]==4 else 0,dither=0).save(f)
def up(a,k):return np.kron(a,np.ones((k,k,1),np.uint8))
def lit(L,ph,size,lamp):
    """svetlo podľa hodiny a zmenšenie na výslednú veľkosť (vracia farbu 0..1 a masku)"""
    w,h=size;S=2;a=cv2.resize(L,(w*S,h*S),interpolation=cv2.INTER_AREA);A=a[...,3:];C=np.where(A>.02,a[...,:3]/np.maximum(A,.02),0)
    k=h/235;yy,xx=np.mgrid[0:h*S,0:w*S].astype(np.float32);xx=xx/S/k*4;yy=yy/S/k*4+R.BOX[2]
    mul,add=dict(den=((1.02,1.0,.92),(.16,.12,.04)),vecer=((.74,.64,.70),(.30,.14,.03)),noc=((.50,.56,.74),(.62,.34,.10)))[ph]
    C=C*np.array(mul,np.float32);b=cv2.GaussianBlur(A[...,0],(0,0),2.5);gx=cv2.Sobel(b,cv2.CV_32F,1,0,ksize=5)*.01;gy=cv2.Sobel(b,cv2.CV_32F,0,1,ksize=5)*.01
    if ph=='noc' and lamp:
        rim=np.clip(gx,0,1)[...,None];mo=np.clip(-gx+gy*.4,0,1)[...,None];C=C/np.array(mul,np.float32)*np.array([.80,.74,.76],np.float32);C=C+mo*np.array([.30,.40,.50],np.float32)+rim*np.array([.45,.24,.08],np.float32)
    elif ph=='noc':
        li=np.exp(-(np.hypot(xx-168,yy-1130)/620)**2)[...,None];rim=np.clip(gx,0,1)[...,None];mo=np.clip(-gx+gy*.4,0,1)[...,None];C=C+mo*np.array([.22,.32,.42],np.float32)*1.6+C*li*np.array([1.5,.80,.22],np.float32)+rim*np.array([.5,.28,.08],np.float32)*li
    else:
        rim=np.clip(-gx+gy*.5,0,1)[...,None];side=np.clip(.35+(xx-250)/420,0,1)[...,None];C=C*(.84+.26*side)+rim*np.array(add,np.float32)*2.2
        if ph=='vecer':C=C*(1.12 if lamp else 1);C=C+(0 if lamp else 1)*C*np.exp(-(np.hypot(xx-168,yy-1130)/330)**2)[...,None]*np.array([.7,.35,.1],np.float32)
    a=np.concatenate([np.clip(C,0,1)*A,A],-1).astype(np.float32);a=cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA);al=a[...,3];c=np.where(al[...,None]>.05,a[...,:3]/np.maximum(al[...,None],.05),0);m=al>(.42 if h>100 else .36)
    f=np.where(m[...,None],c,cv2.blur(c,(3,3)));c=np.clip(c+(c-cv2.GaussianBlur(f,(0,0),1.1))*.5,0,1)
    return ok(c),m
def layer(a):R.setup();return a,R.full(*a).a.astype(np.float16)
def sheet(job):
    """jedna rastlina, jedno svetlo, jedna veľkosť: všetky fázy vedľa seba"""
    kind,ph,sz=job;w,h=SIZES[sz];LY=np.load(f'/tmp/vrstvy/{kind}.npy',mmap_mode='r');P=[lit(np.asarray(l,np.float32),ph,(w,h),sz in 'gms') for l in LY]
    c=K.palette(np.concatenate([o[m] for o,m in P]),{'v':40,'k':36,'g':34,'m':32,'s':28}[sz]);o=[]
    for q,m in P:
        i=K.clean(K.index(q,c),m);S=c[i]/K.WGT;sd=m&~(np.roll(m,1,1)&np.roll(m,-1,0));S[sd,0]*=.80;S[sd,2]-=.012
        o.append(np.dstack([(np.clip(iok(S),0,1)*255).round().astype(np.uint8)*m[...,None],(m*255).astype(np.uint8)]))
    png(np.hstack(o),OBR/f'{kind}-{LIGHT[ph]}-{sz}.png')
    if sz in 'ms':
        for st,a in enumerate(o):png(up(a,6),WID/f'{kind}-{st}-{LIGHT[ph]}-{sz}.png',64)
    return job
def rostliny():
    Path('/tmp/vrstvy').mkdir(exist_ok=True)
    with Pool(2) as p:
        D={}
        for (k,st),a in p.imap_unordered(layer,[(k,st) for k in R.KINDS for st in range(14)]):
            D.setdefault(k,{})[st]=a
            if len(D[k])==14:np.save(f'/tmp/vrstvy/{k}.npy',np.stack([D[k][i] for i in range(14)]));D[k]={**{i:0 for i in range(14)}};print(k,flush=True)
        for j in p.imap_unordered(sheet,[(k,ph,z) for k in R.KINDS for ph in LIGHT for z in SIZES]):pass
def strip_png(a,f,n=64):png(a,f,n)
def pozadie(ph):
    K.grid(-90,870,-240,1700);ls=K.landscape(ph)
    png(K.scene(ls,18),OBR/f'krajina-{ph}.png')
    # detail: krajina + parapet, dole končí hranou parapetu
    im=K.wood(ls.copy(),ph);png(K.scene(im[1552:1940],14),OBR/f'spodok-{ph}.png');C,fl=K.candle(ph)
    if fl:
        n=ph=='noc';g=np.exp(-(np.hypot(K.xx-fl[0],K.yy-fl[1])/190)**1.4)*(.75 if n else .45);g=g[...,None]*np.array([1,.56,.20],np.float32)*(.95 if n else .7);im=1-(1-np.clip(im,0,1))*(1-g);A=C.a[...,3:];im=C.a[...,:3]+im*(1-A)
    s=K.scene(im[:1540+4],20);png(s,OBR/f'parapet-{ph}.png')
    # čelo dreva pod parapetom
    s=K.scene(im[1552:1940],14);png(s,OBR/f'drevo-{ph}.png')
    # polica: vrch 7, čelo 27 a tieň 8 riadkov
    a,b,c,d=[hx(q) for q in PH[ph]['wood']];K.grid(-90,870,0,136);gr=K.fbm(90,900,9,3)[...,None];y=K.yy[...,None];t=np.clip(y/28,0,1);q=np.where(y<28,(b*(1-t)+a*t)*(1+.05*gr),(c*(1-(y-28)/330)+d*(y-28)/330)*(1+.06*gr));q[23:30]=a;q[30:38]=c*.7;s=K.scene(q,14,0)
    sh=np.zeros((8,240,4),np.uint8);sh[...,:3]=(d*255).astype(np.uint8);sh[...,3]=np.array([150,120,95,72,52,34,20,9],np.uint8)[:,None]
    png(np.vstack([np.dstack([s,np.full(s.shape[:2],255,np.uint8)]),sh]),OBR/f'polica-{ph}.png',32)
    # widgety: 2 body = 1 pixel, ukotvené dole; parapet sa kreslí zvlášť
    K.grid(-90,870,-240,1700)
    for n,w,h,sc,y0 in(('maly',90,90,.47,.30 if ph!='noc' else .20),('stredny',190,90,.80,.40),('velky',190,196,.86,.0)):
        z=cv2.resize(np.clip(ls,0,1),None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA);x=(z.shape[1]-w*4)//2 if n!='maly' else int(40*sc);bot=int((1180+240)*sc)
        if n=='maly':bot=int((1120+240)*sc)
        if n=='stredny':bot=int((1090+240)*sc)
        if n=='velky':bot=int((1240+240)*sc)
        z=z[bot-h*4:bot,x:x+w*4] if bot>=h*4 else np.vstack([np.repeat(z[:1,x:x+w*4],h*4-bot,0),z[:bot,x:x+w*4]]);png(up(K.scene(z,16),6),WID/f'pozadie-{n}-{ph}.png')
    K.grid(-90,870,0,136);y=K.yy[...,None];q=b*(1-np.clip(y/90,0,1)*.25)*(1+.07*gr);q[:5]=a;png(up(K.scene(q[:96],10,.03)[:,:190],6),WID/f'polica-{ph}.png')
    return ph
GOLD=('#fff0b8','#e2ab55','#8f5636');SIL=('#ffffff','#b7c2cf','#66718c');BRO=('#f6cfa4','#c07f56','#6e4040')
MED=[('rano',4,560,BRO),('vecer',5,640,BRO),('noc',6,620,SIL),('den',7,640,SIL),('vecer',8,560,GOLD),('noc',9,560,GOLD),('rano',10,560,GOLD),('mesiac',11,470,SIL),('den',12,560,GOLD)]
def medaila(i):
    """okrúhla medaila s krajinou, 52 px; druhá polovica obrázka je zamknutá verzia"""
    ph,seed,y0,ring=MED[i];K.grid(-90,870,-240,1700);z=cv2.resize(np.clip(K.landscape(ph,seed),0,1),None,fx=.42,fy=.42,interpolation=cv2.INTER_AREA);n=208;x=z.shape[1]//2-n//2+(0 if ph!='mesiac' else 0);y=int((y0+240)*.42);o=K.scene(z[y:y+n,x:x+n],12);g=52;Y,X=np.mgrid[0:g,0:g]-(g-1)/2;d=np.hypot(X,Y);r=[]
    for lock in(0,1):
        p=o.copy();rg=ring if not lock else('#5a5d7c','#44476a','#2e3052')
        if lock:q=p.mean(-1,keepdims=True)/255;q=(q-q.min())/(q.max()-q.min()+.01);p=((np.array([.17,.18,.30])*(1-q)+np.array([.36,.37,.52])*q)*255).astype(np.uint8)
        a,b,c=[(hx(z)*255).astype(np.uint8) for z in rg];e=d>g/2-3.2;p[e]=b;p[e&((X+Y)<-10)]=a;p[e&((X+Y)>14)]=c;p[(d>g/2-4.2)&~e]=c;r.append(np.dstack([p,((d<g/2)*255).astype(np.uint8)]))
    return i,np.hstack(r)
ABC=' 0123456789AÁÄBCČDĎEÉFGHIÍJKLĹĽMNŇOÓÔPQRŔSŠTŤUÚVWXYÝZŽaáäbcčdďeéfghiíjklĺľmnňoóôpqrŕsštťuúvwxyýzžěřůĚŘŮöüőűÖÜ.,:;!?-–+%€/()&\'„“×…'
def pismo():
    """EB Garamond prevedený na čisté pixely; číslo v názve = veľkosť"""
    from PIL import ImageDraw,ImageFont
    from fontTools.ttLib import TTFont
    P=[str(K.SRC/f'g500-{u}.ttf') for u in('latin','latin-ext')];cm=[set(TTFont(p).getBestCmap()) for p in P];O={}
    for size,chars in((60,'0123456789'),(30,'0123456789'),(24,'0123456789'),(26,ABC),(22,ABC)):
        F=[ImageFont.truetype(p,size) for p in P];G={};base=int(size*1.15)
        for ch in dict.fromkeys(chars):
            f=next((f for f,c in zip(F,cm) if ord(ch) in c),None)
            if not f:print('chýba',ch);continue
            im=Image.new('1',(size*3,size*2),0);d=ImageDraw.Draw(im);d.fontmode='1';d.text((size,base),ch,font=f,fill=1,anchor='ls');a=np.array(im);adv=round(f.getlength(ch))
            if not a.any():G[ch]=[adv,0,0,0,''];continue
            ys,xs=np.where(a);b=a[ys.min():ys.max()+1,xs.min():xs.max()+1];h,w=b.shape;bits=''.join('1' if v else '0' for v in b.ravel());bits+='0'*(-len(bits)%4);G[ch]=[adv,int(xs.min()-size),int(ys.min()-base),w,'%0*x'%(len(bits)//4,int(bits,2))]
        O[size]=G
    # číslice do hodín: rovnako vysoké (OpenType lnum), aby sekundy neposkakovali
    from fontTools.ttLib import TTFont as T
    t=T(P[0]);gs=t['GSUB'].table;ix={i for f in gs.FeatureList.FeatureRecord if f.FeatureTag=='lnum' for i in f.Feature.LookupListIndex};mp={}
    for i in ix:
        for st in gs.LookupList.Lookup[i].SubTable:mp.update(getattr(getattr(st,'ExtSubTable',st),'mapping',{}))
    for tb in t['cmap'].tables:
        for c in '0123456789':
            if ord(c) in tb.cmap:tb.cmap[ord(c)]=mp.get(tb.cmap[ord(c)],tb.cmap[ord(c)])
    t.save('/tmp/lnum.ttf')
    for size in(24,34):
        f=ImageFont.truetype('/tmp/lnum.ttf',size);A=[]
        for ch in '0123456789':
            im=Image.new('1',(size*3,size*2),0);d=ImageDraw.Draw(im);d.fontmode='1';d.text((size,size+6),ch,font=f,fill=1,anchor='ls');A.append(np.array(im))
        top=min(np.where(a)[0].min() for a in A);G=O[f'{size}n']={}
        for ch,a in zip('0123456789',A):
            xs=np.where(a)[1];b=a[top:size+6,xs.min():xs.max()+1];w=b.shape[1];bits=''.join('1' if v else '0' for v in b.ravel());bits+='0'*(-len(bits)%4);G[ch]=[w,0,int(top)-size-6,w,'%0*x'%(len(bits)//4,int(bits,2))]
    (OUT/'pismo.js').write_text('/* EB Garamond (OFL) na pixely, vyrába tools/pocitadlo/vyrob.py: znak → [posun, x, y, šírka, bity] */\nwindow.PISMO='+json.dumps(O,ensure_ascii=False,separators=(',',':'))+';\n')
if __name__=='__main__':
    OBR.mkdir(exist_ok=True);WID.mkdir(exist_ok=True);T=sys.argv[1:] or['pozadia','medaily','pismo','rastliny']
    if 'pozadia' in T:
        with Pool(2) as p:print(list(p.imap_unordered(pozadie,['rano','den','vecer','noc'])))
    if 'medaily' in T:
        with Pool(2) as p:png(np.vstack([a for _,a in sorted(p.map(medaila,range(9)),key=lambda q:q[0])]),OBR/'medaily.png')
    if 'pismo' in T:pismo()
    if 'rastliny' in T:rostliny()
    if 'svetlo' in T:
        with Pool(2) as p:list(p.imap_unordered(sheet,[(k,ph,z) for k in R.KINDS for ph in LIGHT for z in SIZES]))
