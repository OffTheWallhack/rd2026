"""Z vykreslených scén (obalky.py) spraví obrázky pre web: python3 obalky_web.py <priečinok so scénami/> [názvy]
<slug>-b.webp / -bs.webp   stena a podlaha, veľká a malá
<slug>-f.webp / -fs.webp   veci s priehľadným pozadím, veľké a malé
<slug>.webp, -sm.webp, -og.jpg   zložený obrázok bez presahu (zdieľanie na sieťach, staršie miesta na webe)"""
import sys,os,glob,json
from PIL import Image
R=os.path.dirname(os.path.abspath(__file__)); B=os.path.join(R,'..','..','img','blog'); D=sys.argv[1]; want=sys.argv[2:]
V,M=(1296,729),(520,292); tot=0; FP=os.path.join(R,'obalky.json'); FL=json.load(open(FP)) if os.path.exists(FP) else {}
def uloz(im,name,q,**k):
    global tot
    p=os.path.join(B,name); im.save(p,quality=q,**k); tot+=os.path.getsize(p)
for bp in sorted(glob.glob(os.path.join(D,'*_b.png'))):
    s=os.path.basename(bp)[:-6]
    if want and s not in want: continue
    b=Image.open(bp).convert('RGB'); f=Image.open(bp[:-5]+'f.png').convert('RGBA')
    uloz(b.resize(V,3),s+'-b.webp',72,method=6); uloz(b.resize(M,3),s+'-bs.webp',74,method=6)
    uloz(f.resize(V,3),s+'-f.webp',80,method=6,alpha_quality=88); uloz(f.resize(M,3),s+'-fs.webp',82,method=6,alpha_quality=90)
    c=b.convert('RGBA'); c.alpha_composite(f); c=c.convert('RGB'); w,h=c.size
    m=(1-1/1.15625)/2; c=c.crop((round(w*m),round(h*m),round(w*(1-m)),round(h*(1-m))))
    uloz(c.resize((1600,900),3),s+'.webp',76,method=6); uloz(c.resize((800,450),3),s+'-sm.webp',74,method=6)
    o=c.resize((1200,675),3).crop((0,24,1200,654)); uloz(o,s+'-og.jpg',84,optimize=True,progressive=True)
    e=b.crop((0,int(b.height*.9),b.width,b.height)).resize((1,1),4).getpixel((0,0)); FL[s]='#%02x%02x%02x'%e   # farba podlahy pri spodnom okraji, veľká karta ňou pokračuje pod obrázok
    print(s,FL[s])
json.dump(FL,open(FP,'w'),indent=1,sort_keys=True)
print('spolu',tot//1024,'KB')
