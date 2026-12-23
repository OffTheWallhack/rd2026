# crop.py mode : cuts every layer to its own box, writes webp + css numbers (percent of the scene)
import sys,json,os
from PIL import Image
import numpy as np
mode=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__)); os.chdir(H); out=H+'/../../img/brand/hero/'; os.makedirs(out,exist_ok=True); res={}
only=sys.argv[2].split(',') if len(sys.argv)>2 else None   # crop.py tall zadne,zem = len tieto vrstvy
for k in only or ('stena','logo','zem','zadne','robo','veci'):
    im=Image.open(f'r/l_{mode}_{k}.png').convert('RGBA'); W,H=im.size; a=np.asarray(im)[...,3]
    if k=='stena': box=(0,int(H*(.05 if mode=='tall' else 0)),W,H)
    else:
        ys,xs=np.where(a>6); box=(max(0,xs.min()-2),max(0,ys.min()-2),min(W,xs.max()+3),min(H,ys.max()+3))
    c=im.crop(box)
    if k=='stena': c=c.convert('RGB'); c.save(f'{out}{mode}_{k}.webp',quality=74,method=6)
    else: c.save(f'{out}{mode}_{k}.webp',quality=82,alpha_quality=88,method=6)
    x0,y0,x1,y1=box; x0,y0,x1,y1=map(int,(x0,y0,x1,y1)); res[k]=dict(l=round(x0/W*100,3),t=round(y0/H*100,3),w=round((x1-x0)/W*100,3),px=[x1-x0,y1-y0],kb=os.path.getsize(f'{out}{mode}_{k}.webp')//1024)
    print(mode,k,res[k])
if not only: json.dump(res,open(f'r/crop_{mode}.json','w'))
