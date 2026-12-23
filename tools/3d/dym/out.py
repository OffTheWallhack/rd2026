import pickle,numpy as np,cv2
from PIL import Image
A=pickle.load(open('A.pkl','rb')); O='../../../img/brand/hero/'
def save(n,c,a,lo,hi,W,q=70):
    c=np.clip((c-.30)/.55,0,1); a=np.clip(a*1.15,0,1); t=np.clip(c,0,1)[...,None]**1.1; rgb=np.array(lo)*(1-t)+np.array(hi)*t
    im=np.dstack([rgb,a*255]).clip(0,255).astype('u1'); H=round(W*im.shape[0]/im.shape[1]); Image.fromarray(im,'RGBA').resize((W,H),Image.LANCZOS).save(O+n,quality=q,alpha_quality=70,method=6)
save('dym1.webp',*A[0],(34,2,6),(255,58,52),1000); save('dym2.webp',*A[1],(30,30,36),(206,206,216),900)
c,a=A[2]; H,W=a.shape; y,x=np.mgrid[0:H,0:W]; r=np.hypot((x-W/2)/300,(y-430)/240); m=np.clip(1.15-r,0,1); m=m*m*(3-2*m); save('dym3.webp',c[190:670,160:640],(np.clip(a*1.7,0,1)**.8*m)[190:670,160:640],(70,2,8),(255,70,62),300)
