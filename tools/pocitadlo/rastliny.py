"""Rastliny a ich 14 fáz rastu. Každá funkcia vráti vrstvu v súradniciach maľby (kresba.py)."""
import cv2, numpy as np
import kresba as K
from kresba import Layer, place, bright, ramp, hx, SILL
BOX=(0,780,322,1262)                 # výrez, z ktorého sa robia obrázky: 780 x 940
POTY=SILL+62;SOIL=POTY-229;CX=390
KINDS=['cannabis','koka','huby','vinic','tabak','kaktus','kvet','slnecnica']
GROW=[0,0,0,.32,.41,.50,.61,.74,.88,1,1,1,1,1]   # výška podľa fázy
POT,VINE,TRAVA,KOKA,TABAK=[K.load(n) for n in('kvetinac','vinic','trava','koka','tabak')]
for q in(KOKA,TABAK):q[...,3]=cv2.erode(np.ascontiguousarray(q[...,3]),np.ones((3,3)))
def hsv(q):return cv2.cvtColor(np.ascontiguousarray(q[...,:3]),cv2.COLOR_RGB2HSV)
# strapec hrozna zvlášť, aby prišiel až neskôr
GRAPE=np.zeros(VINE.shape[:2],np.uint8);cv2.fillPoly(GRAPE,[np.array([[266,440],[272,402],[300,378],[342,376],[366,394],[369,440],[362,475],[345,508],[322,530],[300,512],[278,470]],np.int32)],1);GRAPE=GRAPE.astype(np.float32)
_t=hsv(TABAK);PINK=(((_t[...,0]>290)|(_t[...,0]<28))&(_t[...,1]>.10)&(np.arange(TABAK.shape[0])[:,None]<330)).astype(np.float32);PINK=cv2.GaussianBlur(PINK,(0,0),1.2)
xx=yy=None
def setup():
    global xx,yy
    K.grid(*BOX);xx,yy=K.xx,K.yy
def pot(gold=False):
    L=Layer();q=bright(POT,.92,1.05,.95)
    if gold:
        g=q[...,:3].mean(-1);q[...,:3]=ramp((g-.18)*1.55,[(0,'#5a3018'),(.3,'#a8662a'),(.58,'#e3a83e'),(.8,'#f9d978'),(1,'#fffbe0')])
    return place(L,q,CX,POTY,268,145)
def leaf(L,x,y,ln,w,ang,cols,fold=.0,vein=True,curl=0.):
    """list od stopky (x,y), dĺžka ln, šírka w, uhol v stupňoch (0 = doprava, 90 = hore)"""
    r=int(ln*1.15+w+6);a0,a1=max(0,int(x)-r-BOX[0]),min(K.W,int(x)+r-BOX[0]);b0,b1=max(0,int(y)-r-BOX[2]),min(K.H,int(y)+r-BOX[2])
    if a1<=a0 or b1<=b0:return L
    S=np.s_[b0:b1,a0:a1];gx,gy=xx[S],yy[S];a=np.deg2rad(ang);X=(gx-x)*np.cos(a)-(gy-y)*np.sin(a);Y=(gx-x)*np.sin(a)+(gy-y)*np.cos(a);t=X/ln;Y=Y-curl*ln*np.clip(t,0,1)**2
    hw=w*np.power(np.clip(np.sin(np.pi*np.clip(t,0,1)**.72),0,1),.8);u=Y/np.maximum(hw,1)
    lum=.55+.20*np.where(u<0,1,-1)*np.clip(abs(u)*3,0,1)-.10*abs(u)+.12*np.cos(X/ln*32+abs(u)*5)*.35+.12*(t-.5)
    if vein:lum=np.where(abs(Y)<max(1.4,w*.05),lum+.22,lum)
    A=(np.clip(hw-abs(Y)+.5,0,1)*((t>0)&(t<1)))[...,None];b=L.a[S];L.a[S]=np.concatenate([ramp(lum,cols)*A+b[...,:3]*(1-A),A+b[...,3:]*(1-A)],-1);return L
GR=[(0,'#23422c'),(.3,'#46743d'),(.6,'#86ab52'),(.85,'#c2d67e'),(1,'#eef3bd')]
def stem(L,pts,w0,w1,cols):
    """stonka cez body [(x,y)...] zdola nahor"""
    p=np.array(pts,np.float32);ys=p[::-1,1];xs=p[::-1,0];mid=np.interp(yy[:,0],ys,xs);f=np.clip((p[0,1]-yy[:,0])/(p[0,1]-p[-1,1]),0,1);wd=w0*(1-f)+w1*f
    ker=np.ones(41)/41;m2=np.convolve(np.pad(mid,20,'edge'),ker,'valid');u=(xx-m2[:,None])/wd[:,None]
    L.comp(ramp(.55-.38*u,cols),np.clip((1-abs(u))*wd[:,None]+.5,0,1)*((yy<=p[0,1])&(yy>=p[-1,1])));return lambda y:float(np.interp(y,yy[:,0],m2))
def sprout(L,st,cols=GR):
    """semienko, klíček, prvé lístky"""
    s=[.0,.62,1][st]
    if not s:
        e=((xx-CX)/15)**2+((yy-SOIL-8)/9)**2;return L.comp(ramp(.6-(xx-CX)/30-(yy-SOIL-8)/24,[(0,'#4a2c22'),(.5,'#a5764c'),(1,'#f0d3a0')]),(1-e)*8)
    h=92*s;stem(L,[(CX,SOIL+14),(CX+3,SOIL-h*.5),(CX,SOIL-h)],5*s+1,4*s+1,GR)
    for sg in(0,1):leaf(L,CX,SOIL-h+3,64*s,19*s,28 if sg==0 else 152,cols,curl=.16 if sg==0 else -.16)
    if st==2:
        stem(L,[(CX,SOIL-h),(CX+1,SOIL-h-34)],4,3,GR)
        for a in(58,118):leaf(L,CX,SOIL-h-28,54,15,a,cols)
    return L
def berries(L,pts,r,cols):
    for x,y in pts:
        d=np.hypot(xx-x,yy-y);L.comp(ramp(.62-(xx-x)/r*.32-(yy-y)/r*.34,cols),r-d+.5)
def cut(q,dx,dy,hh,st,s,v,g,flip=False):
    L=Layer();k=GROW[st];q=bright(q,s,v,g)
    if flip:q=q[:,::-1].copy()
    return place(L,q,CX+dx*k,SOIL+(dy-6)*k+6,hh*k)
def vinic(st):
    q=VINE.copy()
    if st<8:q[...,3]*=1-GRAPE
    elif st==8:
        a=hsv(q);a[...,0]=np.where(GRAPE>0,82,a[...,0]);a[...,1]=np.where(GRAPE>0,.45,a[...,1]);a[...,2]=np.where(GRAPE>0,np.clip(a[...,2]*1.25+.08,0,1),a[...,2]);q[...,:3]=cv2.cvtColor(a,cv2.COLOR_HSV2RGB)
    return cut(q,8,14,672,st,1.05,1.12,.86)
def cannabis(st):return cut(TRAVA,-70,58,700,st,.82,1.12,.80)
def koka(st):
    L=cut(KOKA,0,12,640,st,.66,1.02,.90)
    if st>=8:
        A=L.a[...,3];r=np.random.default_rng(12);ys,xs=np.where(A>.9);P=[]
        for i in r.permutation(len(ys)):
            x,y=xs[i]+BOX[0],ys[i]+BOX[2]
            if y<SOIL-120 and all(np.hypot(x-a,y-b)>58 for a,b in P):P.append((x,y))
            if len(P)>=(9 if st==8 else 15):break
        berries(L,P,8 if st==8 else 11,[(0,'#7a6b45'),(.5,'#ece0a8'),(1,'#fffdf0')] if st==8 else [(0,'#5d1420'),(.4,'#b22c33'),(.75,'#ee6a55'),(1,'#ffe0cc')])
    return L
def tabak(st):
    q=TABAK.copy()
    if st<9:
        k=(PINK*(1 if st<8 else .55))[...,None];l=q[...,:3].mean(-1);q[...,:3]=q[...,:3]*(1-k)+ramp(l*1.05-.1,GR)*k
    return cut(q,0,12,690,st,.72,1.0,.92)
def moss(L):
    r=np.random.default_rng(3)
    for i in range(150):
        x=CX+(r.random()-.5)*196;y=SOIL+18-r.random()*10+abs(x-CX)*.02;q=5+r.random()*8;d=np.hypot(xx-x,(yy-y)*1.3);L.comp(ramp(.55-(yy-y)/q*.35-(xx-x)/q*.2,[(0,'#26453a'),(.5,'#4f7a4a'),(1,'#a3bd6b')]),q-d+.5)
    return L
def huby(st):
    L=Layer();n1=K.fbm(70,14,14,3);g=[.12,.2,.28,.36,.44,.54,.66,.78,.9,1,1,1,1,1][st]
    A=[(-118,270,56,-.42,.55),(126,330,62,.36,.42),(-66,440,82,-.22,.3),(20,575,108,.05,.0),(96,480,70,.26,.2),(-150,130,36,-.35,.6),(150,150,38,.4,.7),(-20,230,50,-.12,.1)]
    for dx,hh,r,le,t0 in A:
        k=np.clip((g-t0*.9)/(1-t0*.9),0,1)
        if k<.06:continue
        k=k**.8;hh=hh*k;r=r*(.30+.70*k);by=SOIL+14;ty=by-hh;f=np.clip((by-yy)/hh,0,1);mid=CX+dx*.55+le*hh*.55*f*f+7*k*np.sin(f*4+dx);wd=(r*.115+4)*(1.45-.6*f);u=(xx-mid)/wd
        S=ramp(.5-u*.42-.12+.06*n1,[(0,'#8a7480'),(.35,'#c9b3a0'),(.7,'#f3e4c6'),(1,'#fffaea')]);bl=np.clip(1-f*3.4,0,1)[...,None]*.55;S=S*(1-bl)+hx('#7f9db3')*bl
        L.comp(S,np.clip((1-abs(u))*wd+.5,0,1)*((yy<=by)&(yy>=ty)))
        tx=CX+dx*.55+le*hh*.55+7*k*np.sin(4+dx);X=(xx-tx)-(yy-ty)*(-le*.5);Y=yy-ty
        q=((X/(r*.95))**2+((Y-r*.30)/(r*.21))**2);G=ramp(.5+.5*np.cos(X/r*46),[(0,'#4b3043'),(1,'#93707a')])*(1-.25*np.clip(X/r,0,1))[...,None];L.comp(G,(1-q)*r*.12+.5)
        T=np.clip((Y+r*.92)/(r*1.24),0,1);half=r*np.power(np.sin(np.clip(T*1.03,0,1)*np.pi/2),.74);nx=np.clip(X/np.maximum(half,1),-1,1);lum=.74-.42*nx-.42*(T-.35)-.12*nx**2+.05*n1;lum=np.where(T>.88,lum+.22,lum)
        L.comp(ramp(lum,[(0,'#5a2d2a'),(.25,'#92502f'),(.5,'#c98645'),(.75,'#efbf74'),(1,'#fff0c4')]),np.clip(half-abs(X)+.5,0,1)*((Y>=-r*.92)&(Y<=r*.32)))
        bu=np.hypot(X,(Y+r*.92))/(r*.16);L.comp(ramp(.75-.4*(X/(r*.16)),[(0,'#92502f'),(1,'#fff0c4')]),(1-bu)*r*.16+.5)
    return moss(L)
CA=[(0,'#143632'),(.28,'#2a6452'),(.55,'#529373'),(.8,'#96c795'),(1,'#e4f3c4')]
def rib(L,cx,by,h,w,seed,lean=0.):
    """rebrovaný stĺpec kaktusu s tŕňmi"""
    ty=by-h;cap=min(w*1.0,h*.8);f=np.clip((yy-ty)/cap,0,1);hw=w*np.sqrt(np.clip(1-(1-f)**2,0,1));c=cx+lean*(by-yy)
    u=np.clip((xx-c)/np.maximum(hw,1),-1,1);an=np.arcsin(u);rb=np.cos(an*7);n=K.fbm(77,18,18,3)
    lum=.50-.34*u+.17*rb-.10*(u**2)+.04*n+.10*np.clip(1-f*1.4,0,1);L.comp(ramp(lum,CA),np.clip(hw-abs(xx-c)+.5,0,1)*((yy>=ty)&(yy<=by)))
    r=np.random.default_rng(seed)
    for k in range(-3,4):
        a=k*2*np.pi/7
        if abs(a)>1.45:continue
        for y in np.arange(ty+cap*.35,by-6,34 if w>50 else 26):
            y=y+(k%2)*13;hf=float(w*np.sqrt(max(0,1-(1-min(1,(y-ty)/cap))**2)));x=cx+lean*(by-y)+hf*np.sin(a)
            if y>by-6:continue
            for dx,dy in((-9,-6),(9,-6),(0,-11),(-7,6),(7,6)):
                s=np.clip(((xx-x)*dx+(yy-y)*dy)/(dx*dx+dy*dy),0,1);d=np.hypot(xx-x-s*dx,yy-y-s*dy);L.comp(hx('#fdf1cf'),1.9-d+.2)
            L.comp(hx('#d8b77c'),3.4-np.hypot(xx-x,yy-y)+.3)
def bloom(L,x,y,r,n,cols,core,ry=.62,rot=0.):
    for lay,(k,sh) in enumerate([(1,-.10),(.74,.10)]):
        for i in range(n):
            a=2*np.pi*(i+.5*lay)/n+rot;px,py=np.cos(a),np.sin(a)*ry;X=((xx-x)*px+(yy-y)*py)/(px*px+py*py)/(r*k);wx,wy=xx-x-X*r*k*px,yy-y-X*r*k*py;d=np.hypot(wx,wy);hw=r*k*.30*np.sin(np.pi*np.clip(X,0,1)**.8)
            L.comp(ramp(.42+sh+.42*X-.18*np.sin(a)-.1*np.cos(a)-.2*(d/np.maximum(hw,1))**2,cols),np.clip(hw-d+.5,0,1)*((X>0)&(X<1)))
    d=np.hypot(xx-x,(yy-y)/ry);berries(L,[(x,y)],r*.17,core)
def kaktus(st):
    L=Layer();g=[0,.10,.17,.28,.38,.48,.60,.74,.88,1,1,1,1,1][st];by=SOIL+20
    if st==0:return sprout(L,0)
    if g>=.6:   # ramená až neskôr
        k=(g-.5)/.5
        for sg,y0,ah,rx in((-1,by-210*g,190*k,128),(1,by-300*g,170*k,120)):
            ax=CX+sg*rx*(.72+.28*g);aw=33*(.6+.4*k)
            t=np.clip((xx-min(CX,ax))/abs(ax-CX),0,1);L.comp(ramp(.55-(yy-y0)/aw*.4,CA),np.clip(aw*.86-abs(yy-y0)+.5,0,1)*((t>0)&(t<1)));L.comp(ramp(.55-(yy-y0)/aw*.35-(xx-ax)/aw*.2,CA),aw*.9-np.hypot(xx-ax,yy-y0)+.5);rib(L,ax,y0,ah,aw,3)
    rib(L,CX,by,590*g+10,30+58*min(1,g*1.25),1)
    ty=by-590*g-10
    if st==8:
        for x,y in((CX,ty+2),(CX-34,ty+18),(CX+36,ty+20)):leaf(L,x,y+10,46,13,90,[(0,'#7b2a4c'),(.5,'#d9698a'),(1,'#ffd3d6')])
    if st>=9:
        C=[(0,'#8c2350'),(.35,'#d84f7e'),(.7,'#ff9fae'),(1,'#fff0e6')];Y=[(0,'#c98a2a'),(1,'#fff2b0')]
        bloom(L,CX-46,ty+26,44,9,C,Y,.6,.3);bloom(L,CX+50,ty+30,40,9,C,Y,.6,.1);bloom(L,CX,ty-6,66,11,C,Y,.62);bloom(L,CX-128,by-210-190+4,38,8,C,Y,.62)
    return L
TU=[(0,'#7a1f3a'),(.3,'#c8435a'),(.58,'#f08a78'),(.8,'#ffc6a4'),(1,'#fff2dc')]
def tulip(L,x,y,r,op,cols,lean=0):
    """hlavička tulipánu, op = ako veľmi je otvorený"""
    for dx,w,s,sh in((-.46-.16*op,.50,-1,-.10),(.46+.16*op,.50,1,-.24),(0,.60,0,.06),(-.28,.52,-1,.02),(.30,.50,1,-.10)):
        f=np.clip((y-yy)/(r*2.05),0,1);c=x+dx*r*np.sin(np.clip(f*1.25,0,1)*np.pi/2)*(1 if s else 1)+lean*(y-yy)+s*op*r*.24*f**3;hw=r*w*np.power(np.clip(np.sin(np.pi*np.clip(f*.93+.07,0,1)**.78),0,1),.62)
        u=(xx-c)/np.maximum(hw,1);L.comp(ramp(.50+sh-.22*u+.30*(f-.4)+.07*np.cos(u*11),cols),np.clip(hw-abs(xx-c)+.5,0,1)*((f>0)&(f<1)))
def kvet(st):
    L=Layer()
    if st==0:return sprout(L,0)
    g=[0,.13,.21,.32,.42,.53,.66,.79,.92,1,1,1,1,1][st];LF=[(0,'#1f4438'),(.3,'#3f7455'),(.6,'#7dab74'),(.85,'#bcd8a0'),(1,'#edf6d2')];by=SOIL+16
    T=[(-92,430,.45,-.05),(88,500,.35,.04),(-4,590,0,0)]
    for a,ln,w,cu in((128,330,34,-.16),(54,350,36,.18)):leaf(L,CX+(12 if a<90 else -12),by,ln*min(1,g*1.25),w*min(1,g*1.4),a,LF,curl=cu)
    if st>=5:
        for dx,h,t0,le in T:
            k=np.clip((g-t0*.55)/(1-t0*.55),0,1)
            if k<.3:continue
            top=by-(h-120)*k;x1=CX+dx*(.4+.6*k);stem(L,[(CX+dx*.16,by),(CX+dx*.6*k,by-(h-120)*k*.55),(x1,top)],8,6.5,LF)
            if st<=7:tulip(L,x1,top+4,34*(.5+.5*k),0,LF)
            elif st==8:tulip(L,x1,top+5,46,.0,[(0,'#5b4a35'),(.35,'#a58a4e'),(.65,'#ecb08a'),(1,'#ffe9c8')])
            else:tulip(L,x1,top+6,62 if dx==-4 else 54,.55 if dx==-4 else .25,TU)
    for a,ln,w,cu in((104,300,38,.12),(74,270,36,-.12),(146,210,26,-.2),(34,220,27,.2)):leaf(L,CX+(8 if a<90 else -8),by+4,ln*min(1,g*1.2),w*min(1,g*1.4),a,LF,curl=cu)
    return L
def heart(L,x,y,s,ang,cols):
    leaf(L,x,y,s,s*.40,ang,cols,curl=.10 if ang<90 else -.10)
def slnecnica(st):
    L=Layer()
    if st<3:return sprout(L,st)
    g=GROW[st];by=SOIL+16;h=560*g;S=stem(L,[(CX,by),(CX-10*g,by-h*.35),(CX+12*g,by-h*.7),(CX+4*g,by-h)],12*g+2,8*g+2,GR)
    n=3+int(g*5)
    for i in range(n):
        f=.10+.76*i/(n-1);y=by-h*f;s=(188-104*f)*(.35+.65*g);sg=1 if i%2 else -1;x=S(y);an=(24+26*f) if sg>0 else 180-(24+26*f)
        L2=L;px,py=x+sg*26*g,y-14*g;t=np.clip(((xx-x)*(px-x)+(yy-y)*(py-y))/((px-x)**2+(py-y)**2),0,1);L.comp(hx('#6f9a4c'),4*g+1-np.hypot(xx-x-t*(px-x),yy-y-t*(py-y))+.5);heart(L,px,py,s,an,GR)
    x,y=CX+4*g,by-h
    if st==7:
        for a in range(40,150,22):leaf(L,x,y+6,42,11,a,GR)
    if st==8:
        for a in range(-20,210,23):leaf(L,x,y-8,64,13,a,[(0,'#5f6a2c'),(.5,'#d5a93c'),(1,'#fbe48c')])
        for a in range(10,180,28):leaf(L,x,y,46,13,a,GR)
    if st>=9:
        y-=10;R=128
        for lay,(k,m,sh) in enumerate([(1,20,-.12),(.90,20,.08)]):
            for i in range(m):
                a=360*(i+.5*lay)/m;leaf(L,x+np.cos(np.deg2rad(a))*30,y-np.sin(np.deg2rad(a))*30,(R-30)*k*(1+.07*np.sin(i*2.4)),17,a,[(0,'#8f4a14'),(.28,'#d98a1e'),(.55,'#fbbf33'),(.8,'#ffe071'),(1,'#fff8c8')] if sh>0 else [(0,'#7c3d14'),(.35,'#c4761b'),(.7,'#efa92c'),(1,'#ffd766')],vein=False)
        d=np.hypot(xx-x,yy-y);an=np.arctan2(yy-y,xx-x);tx=np.cos(an*21+d*.42)*np.cos(an*21-d*.42)
        L.comp(ramp(.50+.16*tx-.20*(xx-x)/54-.16*(yy-y)/54+.22*(d>36)-.12*(d<20),[(0,'#2b1512'),(.35,'#5a2d1c'),(.6,'#8f5126'),(.85,'#cf8a3c'),(1,'#f3c871')]),54-d+.5)
    return L
FN=dict(cannabis=cannabis,koka=koka,huby=huby,vinic=vinic,tabak=tabak,kaktus=kaktus,kvet=kvet,slnecnica=slnecnica)
# ozdoby za výdrž
def butterfly(L,x,y,s):
    D=[(0,'#3a1c22'),(1,'#6b3428')]
    for sg in(-1,1):
        for a,ln,w,c in((-38,.78,.30,[(0,'#b1471f'),(.4,'#e57a36'),(.8,'#ffb469'),(1,'#ffe3a8')]),(40,1.,.36,[(0,'#c4541f'),(.35,'#f08c3a'),(.7,'#ffc370'),(1,'#fff0c0')])):
            an=a if sg>0 else 180-a;q=1 if sg>0 else .82
            leaf(L,x,y,s*ln*q,s*w,an,D,vein=False);leaf(L,x,y,s*ln*q*.84,s*w*.72,an,c,vein=False)
    e=((xx-x)/(s*.07))**2+((yy-y)/(s*.36))**2;L.comp(hx('#2d171c'),(1-e)*4)
def bow(L):
    C=[(0,'#5f1c38'),(.35,'#b13d56'),(.65,'#e8788a'),(1,'#ffd5d2')];y=POTY-178
    f=(yy-y+16)/32;w=1-.05*f;L.comp(ramp(.62-(xx-CX)/210-.25*abs(f-.5),C),np.clip(16-abs(yy-y-4*(1-((xx-CX)/125)**2)*1.6)+.5,0,1)*np.clip(118-abs(xx-CX)-f*3,0,1))
    for a,ln in((-68,96),(-112,88)):leaf(L,CX,y+6,ln,15,a,C)
    for a in(24,156):leaf(L,CX,y+6,86,30,a,C);leaf(L,CX+(12 if a<90 else -12),y+2,52,12,a,[(0,'#4d1630'),(1,'#a2354f')],vein=False)
    d=np.hypot((xx-CX)/15,(yy-y-6)/13);L.comp(ramp(.7-(xx-CX)/40-(yy-y)/50,C),(1-d)*12)
def bird(L,x,y,s=1.):
    """červienka na parapete, pozerá na rastlinu (doľava)"""
    X=(xx-x)/s;Y=(yy-y)/s;BR=[(0,'#38261f'),(.4,'#7a5a41'),(.7,'#b08d63'),(1,'#e6cfa0')];OR=[(0,'#8f3216'),(.45,'#dd6a2b'),(.8,'#ffa559'),(1,'#ffe0ac')];WH=[(0,'#8d8078'),(.5,'#d9cdb8'),(1,'#fffaf0')]
    for q in(-8,10):L.comp(hx('#4b2f2a'),np.clip(2.6-abs(X-q),0,1)*((Y>-26)&(Y<0)));L.comp(hx('#4b2f2a'),np.clip(2.4-abs(Y+1.5),0,1)*(abs(X-q+3)<9))
    leaf(L,x+30*s,y-40*s,78*s,12*s,-14,BR,vein=False)
    e=lambda cx,cy,a,b,r=0.:(((X-cx)*np.cos(r)+(Y-cy)*np.sin(r))/a)**2+(((Y-cy)*np.cos(r)-(X-cx)*np.sin(r))/b)**2
    def bl(E,c,lum,k):L.comp(ramp(lum,c),(1-E)*k*s+.3)
    lum=.55-(X+4)/110-(Y+48)/110
    bl(e(4,-50,46,34,.42),BR,lum,16);bl(e(-8,-38,34,24,.4),WH,.62-(Y+38)/70,12);bl(e(-20,-62,27,28,.2),OR,.62-(X+20)/90-(Y+62)/80,12);bl(e(-20,-90,26,24),BR,.62-(X+20)/80-(Y+90)/70,12);bl(e(-32,-82,17,18),OR,.66-(Y+82)/60,9)
    leaf(L,x-2*s,y-66*s,64*s,17*s,-28,[(0,'#2e2020'),(.5,'#6b4d3a'),(1,'#b69468')],vein=False)
    t=(X+44)/-15;L.comp(hx('#3b2a2a'),np.clip(5.5*(1-t)-abs(Y+86),0,1)*((t>0)&(t<1)));L.comp(hx('#160f14'),4.6-np.hypot(X+29,Y+93)+.3);L.comp(hx('#ffffff'),1.7-np.hypot(X+30.5,Y+95)+.4)
def full(kind,st):
    """hotová vrstva: kvetináč, rastlina, ozdoby"""
    P=pot(st>=13);p=sprout(Layer(),st) if st<3 and kind in('cannabis','koka','vinic','tabak') else FN[kind](st)
    if kind in('kvet','kaktus','slnecnica') or st<3:   # spodok zapustiť do hliny
        p.a*=np.clip((SOIL+17-3.5*((xx-CX)/60)**2-yy)/3,0,1)[...,None]
    P.over(p)
    if st>=11:bow(P)
    if st>=10:butterfly(P,*(636,520) if kind!='cannabis' else (610,440),86)
    if st>=12:bird(P,585,POTY+3,1.05)
    return P
