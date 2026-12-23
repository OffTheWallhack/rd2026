// 2D smoke: stable fluids + vorticity, writes density as raw float. usage: dym seed mode steps out
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define W 768
#define H 512
#define I(x,y) ((y)*W+(x))
typedef float F[W*H]; static F u,v,u0,v0,d,d0,p,dv,w,q;
static float smp(float*a,float x,float y){ if(x<0)x=0;if(x>W-1.001f)x=W-1.001f;if(y<0)y=0;if(y>H-1.001f)y=H-1.001f;int i=x,j=y;float s=x-i,t=y-j;return (1-t)*((1-s)*a[I(i,j)]+s*a[I(i+1,j)])+t*((1-s)*a[I(i,j+1)]+s*a[I(i+1,j+1)]);}
static void adv(float*o,float*a,float k){for(int y=0;y<H;y++)for(int x=0;x<W;x++){float px=x-.5f*u0[I(x,y)],py=y-.5f*v0[I(x,y)];o[I(x,y)]=k*smp(a,x-smp(u0,px,py),y-smp(v0,px,py));}}
float R(){return rand()/(float)RAND_MAX;}
int main(int c,char**a){int seed=atoi(a[1]),mode=atoi(a[2]),N=atoi(a[3]);srand(seed);int E=mode==0?9:mode==1?3:1;float ex[16],er[16],ph[16];for(int i=0;i<E;i++){ex[i]=mode==0?W*(.10f+.80f*(i+.5f)/E)+R()*30-15:mode==1?W*(.34f+.16f*i):W*.5f;er[i]=mode==0?9+R()*9:mode==1?13+R()*7:26;ph[i]=R()*6;}
 for(int n=0;n<N;n++){for(int i=0;i<E;i++){ if(mode==2&&n>26)break; float amp=.5f+.5f*sinf(n*.05f+ph[i]);int cy=mode==2?H*.62f:H-46;for(int y=-60;y<=60;y++)for(int x=-60;x<=60;x++){int X=ex[i]+x+10*sinf(n*.03f+ph[i]),Y=cy+y;if(X<1||X>=W-1||Y<1||Y>=H-1)continue;float g=expf(-(x*x+y*y*2)/(er[i]*er[i]));d[I(X,Y)]+=.05f*g*(mode==2?3:.35f+amp);v[I(X,Y)]-=g*(mode==0?.05f:mode==1?.13f:.22f)*(.4f+amp);u[I(X,Y)]+=g*.05f*sinf(n*.07f+ph[i]*3)+(mode==2?g*.12f*x/20:0);}}
  for(int k=0;k<W*H;k++)v[k]-=.010f*d[k];
  for(int y=1;y<H-1;y++)for(int x=1;x<W-1;x++)w[I(x,y)]=.5f*(v[I(x+1,y)]-v[I(x-1,y)]-u[I(x,y+1)]+u[I(x,y-1)]);
  for(int y=2;y<H-2;y++)for(int x=2;x<W-2;x++){float gx=fabsf(w[I(x+1,y)])-fabsf(w[I(x-1,y)]),gy=fabsf(w[I(x,y+1)])-fabsf(w[I(x,y-1)]),l=sqrtf(gx*gx+gy*gy)+1e-5f;u[I(x,y)]+=.22f*gy/l*w[I(x,y)];v[I(x,y)]-=.22f*gx/l*w[I(x,y)];}
  for(int y=1;y<H-1;y++)for(int x=1;x<W-1;x++)dv[I(x,y)]=.5f*(u[I(x+1,y)]-u[I(x-1,y)]+v[I(x,y+1)]-v[I(x,y-1)]);
  for(int it=0;it<50;it++)for(int r=0;r<2;r++)for(int y=1;y<H-1;y++)for(int x=1+((y+r)&1);x<W-1;x+=2){float t=.25f*(p[I(x-1,y)]+p[I(x+1,y)]+p[I(x,y-1)]+p[I(x,y+1)]-dv[I(x,y)]);p[I(x,y)]+=1.6f*(t-p[I(x,y)]);}
  for(int y=1;y<H-1;y++)for(int x=1;x<W-1;x++){u[I(x,y)]-=.5f*(p[I(x+1,y)]-p[I(x-1,y)]);v[I(x,y)]-=.5f*(p[I(x,y+1)]-p[I(x,y-1)]);}
  for(int x=0;x<W;x++){v[I(x,H-1)]=v[I(x,0)]=0;}
  memcpy(u0,u,sizeof u);memcpy(v0,v,sizeof v);memcpy(d0,d,sizeof d);adv(u,u0,.998f);adv(v,v0,.998f);adv(d,d0,.9965f);}
 FILE*f=fopen(a[4],"wb");fwrite(d,4,W*H,f);fclose(f);return 0;}
