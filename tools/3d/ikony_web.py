# ikony_web.py src [--ulozit] : puts the objects from ikony.py on the concrete wall, one picture per app. With --ulozit it writes every icon, thumb and banner of the site.
import sys,os
import numpy as np
from PIL import Image,ImageFilter,ImageChops,ImageDraw
R=os.path.dirname(os.path.abspath(__file__))+'/'; ROOT=os.path.abspath(R+'../..')+'/'
WALL=Image.open(ROOT+'img/brand/wall.webp').convert('RGB')
# wall colour: (multiplier per channel, glow colour, glow strength). si/ = the same dark wall with a red breath as the first icons
SI=((.76,.63,.66),(120,14,20),.30)
FARBA={'zine':((.30,.86,.62),(20,150,100),.22),'gtb':((1.05,.62,.62),(255,120,60),.42),'drift':((1.50,1.42,1.28),(255,196,0),.40),'uoe':((.72,.56,.36),(190,110,30),.32),'uoe2':((.44,.62,.52),(70,150,60),.32),
 'acid':((.42,.62,.86),(30,120,210),.26),'led':((.62,.50,.36),(255,150,20),.20),'wall':((.56,.36,.78),(170,30,190),.30),'bg':((.82,.46,.92),(230,50,170),.36)}
MIER={'strelil':1.06,'stvoril':.98,'editoval':1.08,'pozeral':1.10,'pocuval':1.08,'tmgc':1.06,'drift':1.06,'uoe':.95,'uoe2':.97,'gtb':.93,'acid':1.08,'led':1.08,'wall':1.10,'bg':1.08}  # size of the object inside the icon
def stena(k,W,H,x0=0,y0=68,S=900):
    m,g,gs=FARBA.get(k,SI); s=max(W,H)/512; f=512*s/S; w=WALL.resize((round(WALL.width*f),round(WALL.height*f)),Image.LANCZOS)
    y=round(y0*s) if W==H else round(150*s); 
    c=w.crop((0,y,W,y+H)) if w.width>=W else w.crop((0,y,w.width,y+H)).resize((W,H),Image.LANCZOS)
    a=np.asarray(c).astype(np.float32); yy,xx=np.mgrid[0:H,0:W]; d=np.hypot((xx/W-.5)*(W/max(W,H)),(yy/H-.46)*(H/max(W,H)))
    a=a*np.array(m,np.float32); v=np.clip(1-d/.62,0,1)**1.3; a+=v[...,None]*np.array(g,np.float32)*gs; a*=(1-.30*np.clip((d-.36)/.35,0,1))[...,None]
    return Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA')
def tien(im,dx,dy,bl,op):
    a=im.getchannel('A'); sh=ImageChops.offset(Image.new('L',a.size),0); sh.paste(a,(dx,dy)); sh=sh.filter(ImageFilter.GaussianBlur(bl)).point(lambda v:int(v*op)); c=Image.new('RGBA',a.size,(4,3,6,0)); c.putalpha(sh); return c
def vrstva(cv,src,k,t,cx,cy,size):
    p=f'{src}{k}_{t}.png'
    if not os.path.exists(p): return
    im=Image.open(p).convert('RGBA'); im=im.resize((size,)*2,Image.LANCZOS); L=Image.new('RGBA',cv.size,(0,0,0,0)); L.paste(im,(round(cx-size/2),round(cy-size/2))); s=size/512
    cv.alpha_composite(tien(L,round(8*s),round(24*s),16*s,.66 if t=='a' else .55)); cv.alpha_composite(L)
def ikona(src,k,S=512):
    c=stena(k,S,S); z=round(S*MIER.get(k,1.0))
    for t in 'ab': vrstva(c,src,k,t,S/2,S*.49,z)
    return c.convert('RGB')
def banner(src,k,W=720,H=480):
    c=stena(k,W,H); z=round(H*1.02)
    for t in 'ab': vrstva(c,src,k,t,W/2,H*.49,z)
    return c.convert('RGB')
# id -> places where the icon lives (path without the size): (folder, name pattern, sizes)
KDE={'strelil':[('strelil/ikony/icon-{}.png',(192,512)),('strelil/ikony/apple-touch-icon.png',(180,)),('strelil/ikony/icon-maskable-512.png',(512,)),('appky/img/strelil-{}.png',(192,)),('strelil/thumb.webp',(512,)),('appky/img/karty/strelil.webp',(512,))],
'stvoril':[('appky/img/stvoril-{}.png',(192,)),('appky/img/karty/stvoril.webp',(512,))],'editoval':[('editoval/ikony/icon-{}.png',(180,192,512)),('appky/img/editoval-{}.png',(192,))],
'pozeral':[('pozeral/ikony/icon-{}.png',(192,512)),('pozeral/ikony/apple-touch-icon.png',(180,))],'pocuval':[('pocuval/ikony/icon-{}.png',(192,512)),('pocuval/ikony/apple-touch-icon.png',(180,)),('appky/img/pocuval-{}.png',(192,))],
'tmgc':[('tmgc/ikony/icon-{}.png',(192,512)),('tmgc/ikony/apple-touch-icon.png',(180,)),('tmgc/ikony/icon-maskable-512.png',(512,))],
'zine':[('zine/ikony/icon-{}.png',(180,192,512)),('appky/img/zine-{}.png',(192,)),('zine/thumb.webp',(512,)),('appky/img/karty/zine.webp',(512,))],'gtb':[('appky/grand-theft-bratislava/icon-{}.png',(180,192,512)),('appky/img/gtb-{}.png',(192,)),('appky/img/karty/gtb.webp',(512,))],
'drift':[('appky/img/drift-{}.png',(180,192,512)),('appky/img/karty/drift.webp',(512,))],'uoe':[('appky/img/uoe-{}.png',(192,)),('appky/img/karty/uoe.webp',(512,))],'uoe2':[('appky/img/uoe2-{}.png',(192,))],
'acid':[('appky/acid-box/icon-{}.png',(180,192,512)),('appky/img/acid-{}.png',(192,))],'led':[('appky/img/led-{}.png',(180,192,512))],'wall':[('appky/wallflash/icons/icon-{}.png',(180,192,512)),('appky/img/wallflash-{}.png',(180,192,512))],'bg':[('appky/img/bg-{}.png',(192,))],
 'sprej':[('appky/img/karty/dizajnoval.webp',(512,))],'ziarovka':[('appky/img/karty/pochopil.webp',(512,))]}  # sprej a ziarovka su z nove.py, ikony uz maju
BANNER={'strelil':'t-strelil','editoval':'t-editoval','pozeral':'t-pozeral','acid':'t-acid','drift':'t-car'}
if __name__=='__main__':
    src=sys.argv[1]; K=[k for k in KDE if os.path.exists(f'{src}{k}_a.png')]; I={k:ikona(src,k) for k in K}
    n=5; s=300; sh=Image.new('RGB',(n*s,(len(K)+n-1)//n*s+90),'#ececea'); mk=Image.new('L',(1120,1120),0); ImageDraw.Draw(mk).rounded_rectangle((0,0,1119,1119),250,fill=255)
    for i,k in enumerate(K): sh.paste(I[k].resize((280,280),Image.LANCZOS),(i%n*s+10,i//n*s+10),mk.resize((280,280))); sh.paste(I[k].resize((60,60),Image.LANCZOS),(20+i*72,sh.height-75),mk.resize((60,60)))
    sh.save(src+'nahlad.png')
    if '--ulozit' in sys.argv:
        os.makedirs(ROOT+'appky/img/karty',exist_ok=True)
        for k in K:
            for p,sz in KDE[k]:
                for z in sz:
                    f=ROOT+p.format(z); im=I[k] if z==512 else I[k].resize((z,z),Image.LANCZOS)
                    if 'maskable' in p: b=stena(k,512,512); [vrstva(b,src,k,t,256,251,410) for t in 'ab']; im=b.convert('RGB')
                    im.save(f,quality=84,method=6) if f.endswith('webp') else im.save(f,optimize=True)
        for k,b in BANNER.items(): banner(src,k).save(f'{ROOT}linky/img/{b}.webp',quality=82,method=6)
