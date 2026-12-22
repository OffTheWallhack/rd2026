# post3d.py src out [names] : adds the soft shadow under each layer (so the site needs no CSS filter) and saves webp
import sys,os,glob
from PIL import Image,ImageFilter
src,out=sys.argv[1],sys.argv[2]; os.makedirs(out,exist_ok=True); tot=0
for f in sorted(glob.glob(src+'*_[ab].png')):
    k=os.path.basename(f)[:-4]; k=k[2:] if k.startswith('n_') else k
    if len(sys.argv)>3 and k[:-2] not in sys.argv[3:]: continue
    im=Image.open(f).convert('RGBA'); S=440
    if im.width!=S: im=im.resize((S,S),Image.LANCZOS)
    b=k.endswith('_b'); dx,dy,bl,op=(6,22,13,.55) if b else (6,20,16,.62)
    a=im.getchannel('A'); sh=Image.new('L',(S,S)); sh.paste(a,(dx,dy)); sh=sh.filter(ImageFilter.GaussianBlur(bl)).point(lambda v:int(v*op))
    # fade the shadow near the picture edge, so it is never cut by a straight line
    m=Image.new('L',(S,S),0); m.paste(255,(16,16,S-16,S-10)); m=m.filter(ImageFilter.GaussianBlur(8)); from PIL import ImageChops; sh=ImageChops.multiply(sh,m)
    c=Image.new('RGBA',(S,S),(6,6,10,0)); c.putalpha(sh); c.alpha_composite(im); p=f'{out}/{k}.webp'; c.save(p,quality=84,alpha_quality=88,method=6); tot+=os.path.getsize(p)
print(tot//1024,'KB')
