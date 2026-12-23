import numpy as np,cv2
R=np.random.default_rng(4)
def sl(k): d=np.fromfile(f's{k}.raw','f4').reshape(512,768); return d/np.percentile(d,98.5)
S=[sl(k) for k in range(11,19)]
def comp(order,W=1400,H=700,yb=.0,sx=1.5,sy=1.3,seed=0,spread=.25):
    r=np.random.default_rng(seed); col=np.zeros((H,W),'f4'); al=np.zeros((H,W),'f4'); n=len(order)
    for i,k in enumerate(order):
        d=S[k%8].copy(); 
        if r.random()<.5: d=d[:,::-1]
        fx=sx*W/768*r.uniform(.75,1.15); fy=sy*H/512*r.uniform(.8,1.15)
        M=np.float32([[fx,r.uniform(-.25,.25),W/2-384*fx+r.uniform(-spread,spread)*W],[0,fy,H-462*fy+20]])
        d=cv2.warpAffine(d,M,(W,H),flags=cv2.INTER_CUBIC).clip(0,4)
        d=cv2.GaussianBlur(d,(0,0),[9,7,5,4,3,2.4,2,1.8][i*8//n]); 
        t=cv2.GaussianBlur(d,(0,0),14)
        L=np.clip(.80-.5*np.tanh(t*.8)+cv2.Sobel(t,cv2.CV_32F,0,1)*2.2+cv2.Sobel(t,cv2.CV_32F,1,0)*1.2,.25,1.)
        a=1-np.exp(-.62*d); al_n=a+al*(1-a); col=np.where(al_n>1e-4,(L*a+col*al*(1-a))/np.maximum(al_n,1e-4),0); al=al_n
    y=np.linspace(0,1,H)[:,None]; x=np.linspace(0,1,W)[None]
    m=np.clip((1-y)/.16,0,1)**1.2*np.clip(y/.22,0,1)*np.clip(x/.14,0,1)*np.clip((1-x)/.14,0,1); m=m*m*(3-2*m)
    return col,al*m
A=[comp([0,1,2,3,4,5,6,7],seed=1),comp([5,3,1,0,2,7,6,4],seed=9,sy=1.05),comp([1,3,5,7],W=800,H=700,seed=3,spread=.06,sx=1.2,sy=1.3)]
import pickle; pickle.dump(A,open('A.pkl','wb'))
