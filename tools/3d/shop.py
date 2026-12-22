from lib import *
import objs
def zamok(p):
    r=LAK(); c=CHROM(); g=GUMA(); w=BIELA()
    box((0,0,-.38),(1.18,.42,.98),r,p,.12,6)
    pts=[(-.36,0,.0),(-.36,0,.35)]+[(.36*math.cos(t),0,.42+.40*math.sin(t)) for t in np.linspace(math.pi,0,13)]+[(.36,0,.35),(.36,0,.0)]
    tube(pts,.085,c,p)
    cyl((0,-.21,-.30),.15,.04,c,p,rot=(90,0,0)); cyl((0,-.235,-.27),.062,.03,g,p,rot=(90,0,0)); box((0,-.235,-.37),(.05,.03,.17),g,p,.012)
    objs.logoD(p,w,.15,(.40,-.215,-.68),flat=.2)
def darcek(p):
    r=LAK(); w=BIELA(); g=mat('ck',(.012,.012,.015,1),.3,coat=.6)
    box((0,0,-.36),(1.25,1.25,.98),g,p,.035); box((0,0,.20),(1.36,1.36,.24),g,p,.035)
    box((0,0,-.36),(.24,1.27,.99),r,p,.01); box((0,0,.20),(.25,1.385,.255),r,p,.012); box((0,0,-.36),(1.27,.24,.99),r,p,.01); box((0,0,.20),(1.385,.25,.255),r,p,.012)
    for s in (-1,1):
        o=tor((s*.29,0,.52),.23,.075,r,p,rot=(90,0,0),sc=(1.25,.8,1.6)); o.rotation_euler=(math.radians(90),math.radians(-24*s),0)
    box((0,0,.40),(.18,.2,.18),r,p,.05)
def stopky(p):
    r=LAK(); w=BIELA(); g=GUMA(); c=CHROM()
    cyl((0,0,-.08),.80,.30,r,p,rot=(90,0,0),bev=.07); cyl((0,-.155,-.08),.66,.02,w,p,rot=(90,0,0)); tor((0,-.16,-.08),.665,.035,c,p,rot=(90,0,0))
    cyl((0,0,.80),.09,.18,c,p); cyl((0,0,.95),.17,.15,r,p,bev=.04)
    for a in (-38,38): e=empty((0,0,-.08),(0,a,0)); e.parent=p; cyl((0,0,.86),.06,.16,c,e)
    for i in range(12):
        a=2*math.pi*i/12; e=empty((0,-.17,-.08),(0,math.degrees(a),0)); e.parent=p; box((0,0,.54),(.05 if i%3 else .075,.014,.11 if i%3 else .16),g,e,.008)
    e=empty((0,-.185,-.08),(0,52,0)); e.parent=p; box((0,0,.2),(.05,.02,.50),r,e,.01); cyl((0,-.19,-.08),.07,.04,g,p,rot=(90,0,0))
def okno(p):
    r=LAK(); w=BIELA(); g=mat('scr',(.02,.02,.026,1),.3,coat=.5); c=CHROM(); b=mat('bt',(.14,.14,.16,1),.5)
    box((0,0,0),(1.75,.16,1.25),g,p,.07,5); box((0,-.02,.52),(1.75,.15,.21),r,p,.06,5)
    for i,x in enumerate((-.74,-.62,-.50)): cyl((x,-.10,.52),.038,.04,w,p,rot=(90,0,0))
    e=empty((-.42,-.10,-.10),(0,0,0),.42); e.scale=(.42,.2,.42); e.parent=p; mesh('D',r,e,Dc); mesh('Dl',NEON(s=3),e,Dc)
    for z,l,m in ((.22,.72,w),(.05,.72,b),(-.09,.56,b),(-.23,.64,b)): box((.02+l/2,-.10,z),(l,.045,.08 if m is not w else .11),m,p,.02)
    box((.24,-.11,-.43),(.44,.06,.15),r,p,.03)
ALL=dict(zamok=(zamok,(6,-6,-28),1.08),darcek=(darcek,(24,-4,32),.92),stopky=(stopky,(4,8,24),1.0),okno=(okno,(4,-7,-26),1.0))
if __name__=='__main__':
    a=sys.argv; res,n,out=int(a[1]),int(a[2]),a[3]
    for k in a[4:] or ALL:
        reset(res,res,n,True); studio(); sky(); f,rot,s=ALL[k]; e=empty((0,0,.02),rot,s); f(e); cam((0,-7.2,.5),(0,0,0),100); render(f'{out}{k}.png')
