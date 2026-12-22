# nove.py size samples out/ [names] : richer objects for the articles. Each has two layers: the thing itself and a small companion floating in front (= depth when scrolling)
from lib import *
import objs, shop
from mathutils import Matrix
from objs import ink, logoD
def poly(pts,d,m,par,loc=(0,0,0),rot=(0,0,0),bev=.02,smooth=False):
    """flat outline (x,z) extruded along y, rounded edges"""
    cu=bpy.data.curves.new('p','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=max(.001,d/2-bev); cu.bevel_depth=bev; cu.bevel_resolution=4
    s=cu.splines.new('BEZIER' if smooth else 'POLY')
    if smooth:
        s.bezier_points.add(len(pts)-1)
        for b,(x,z) in zip(s.bezier_points,pts): b.co=(x,z,0); b.handle_left_type=b.handle_right_type='AUTO'
    else:
        s.points.add(len(pts)-1)
        for b,(x,z) in zip(s.points,pts): b.co=(x,z,0,1)
    s.use_cyclic_u=True; cu.resolution_u=24; cu.materials.append(m); o=link(bpy.data.objects.new('p',cu),par); o.location=loc; o.rotation_euler=(math.pi/2+math.radians(rot[0]),math.radians(rot[1]),math.radians(rot[2])); return o
def ball(loc,r,m,par,sc=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=96,ring_count=48); o=bpy.context.object; o.location=loc; o.scale=sc; bpy.ops.object.shade_smooth(); o.data.materials.append(m); o.parent=par; return o
def sub(par,loc=(0,0,0),rot=(0,0,0),s=1): e=empty(loc,rot,s); e.parent=par; return e
def rrect(w,h,r,n=8): return [(sx*(w/2-r)+r*math.cos(a),sz*(h/2-r)+r*math.sin(a)) for sx,sz,a0 in ((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)) for a in np.radians(np.linspace(a0,a0+90,n))]
def bubble(par,w,h,d,m,dots=None,tail=1,lines=None):
    r=min(w,h)*.3; p=rrect(w,h,r); i=[k for k,(x,z) in enumerate(p) if z<=-h/2+1e-6]; t=tail*w*.15
    base=sorted(p,key=lambda q:math.atan2(q[1],q[0])); out=[]
    for a,b in zip(p,p[1:]+p[:1]):
        out.append(a)
        if abs(a[1]+h/2)<1e-6 and abs(b[1]+h/2)<1e-6 and abs(a[0]-b[0])>w*.2:
            s=1 if b[0]>a[0] else -1; out+=[(t-s*w*.085,-h/2),(t*2.0,-h/2-h*.30),(t+s*w*.085,-h/2)]
    poly(out,d,m,par,bev=min(.05,d*.35))
    if dots:
        for k in (-1,0,1): ball((k*w*.23,-d/2-.01,0),h*.115,dots,par,(1,.55,1))
    if lines:
        for z,l in ((.17,.62),(-.03,.5),(-.23,.34)): box((-w*.31+w*l/2,-d/2-.012,z*h),(w*l,.03,h*.085),lines,par,.012)
def arcs(par,m,n=3,r0=.32,dr=.2,sp=38,th=.034):
    for k in range(n): R=r0+dr*k; tube([(R*math.cos(a),0,R*math.sin(a)) for a in np.radians(np.linspace(-sp,sp,9))],th,m,par)
def bars(par,hs,m1,m2,w=.085,g=.15):
    for k,h in enumerate(hs): box(((k-(len(hs)-1)/2)*g,0,0),(w,.12,h),m1 if k%2 else m2,par,.035,4)
def nota(par,m): 
    ball((-.13,0,-.32),.15,m,par,(1.15,.55,.85)); ball((.33,0,-.24),.15,m,par,(1.15,.55,.85)); box((.02,0,.06),(.055,.08,.76),m,par,.02); box((.48,0,.14),(.055,.08,.76),m,par,.02)
    o=box((.25,0,.47),(.52,.10,.16),m,par,.02); o.rotation_euler=(0,math.radians(-9.5),0)
def srdce(par,m,s=1,d=.22):
    t=np.linspace(0,2*math.pi,60)[:-1]; poly([(0,s*.026*6.4)]+[(s*.026*16*math.sin(a)**3,s*.026*(13*math.cos(a)-5*math.cos(2*a)-2*math.cos(3*a)-math.cos(4*a))) for a in t if .52<a<math.pi-.2 or math.pi+.2<a<2*math.pi-.52 or abs(a-math.pi)<.04],d,m,par,bev=.07)
def kuzel(par,k,w):
    box((0,0,-.40),(.62,.62,.07),GUMA(),par,.03); P=lambda z:.24-.27*(z+.36)
    for z0,z1,m in ((-.36,-.16,k),(-.16,.0,w),(.0,.16,k),(.16,.28,w),(.28,.42,k)): lathe([(P(z0),z0),(P(z1),z1)],m,par)
    lathe([(0,.42),(P(.42),.42)],k,par)
# ---------------------------------------------------------------- the things
def robot(p,q):
    r=LAK(); c=CHROM(); g=GUMA(); i=ink(); n=NEON(s=5); w=BIELA()
    box((0,0,.02),(1.34,1.0,1.04),r,p,.24,8); box((0,-.47,.0),(1.02,.10,.62),i,p,.045,5)
    for s in (-1,1):
        o=box((s*.25,-.53,.05),(.20,.03,.24),n,p,.014,4); cyl((s*.70,0,.02),.25,.14,g,p,rot=(0,90,0),bev=.03); cyl((s*.79,0,.02),.17,.08,c,p,rot=(0,90,0),bev=.03); cyl((s*.84,0,.02),.09,.05,r,p,rot=(0,90,0),bev=.02)
    for k in range(4): box((-.12+.08*k,-.53,-.19),(.045,.03,.045),n,p,.01)
    cyl((0,0,.60),.13,.08,c,p); cyl((.0,0,.76),.028,.30,c,p); ball((0,0,.95),.10,r,p); lathe([(.36,-.52),(.40,-.55),(.40,-.62),(.36,-.65),(.40,-.68),(.40,-.75),(.36,-.78)],g,p); box((0,0,-.90),(1.0,.62,.20),c,p,.08,5)
    logoD(p,w,.085,(.44,-.505,.36),flat=.25)
    bubble(sub(q,(.80,-1.0,.92),(4,4,-16),.84),.86,.56,.20,w,r,tail=-1)
def megafon(p,q):
    r=LAK(); c=CHROM(); g=GUMA(); w=BIELA(); e=sub(p,(0,0,.05),(0,90,0))
    lathe([(.13,.55),(.17,.40),(.25,.12),(.38,-.18),(.58,-.42),(.72,-.52)],r,e); lathe([(.70,-.50),(.56,-.40),(.36,-.16),(.23,.12),(.15,.40),(.0,.42)],w,e); tor((0,0,-.52),.715,.045,c,e)
    lathe([(0,1.0),(.20,1.0),(.225,.97),(.225,.56),(.20,.53),(.13,.53)],g,e); lathe([(.228,.86),(.234,.86),(.234,.92),(.228,.92)],r,e); cyl((0,0,-.02),.10,.62,g,e); ball((0,0,-.34),.12,c,e)
    box((.52,0,-.42),(.20,.22,.62),g,p,.07,5,rot=(0,10,0)); box((.36,0,-.34),(.05,.10,.26),r,p,.02,3,rot=(0,10,0)); logoD(p,w,.12,(.12,-.32,.12),(-22,0,0),flat=.1)
    a=sub(q,(-.62,-.7,.10),(0,180,-14)); arcs(a,NEON(s=1.6),3,.26,.19,40,.036)
def cip(p,q):
    r=LAK(); c=CHROM(); i=ink(); w=BIELA(); g=GUMA()
    box((0,0,0),(1.46,.16,1.46),i,p,.04,4); box((0,-.09,0),(1.04,.10,1.04),r,p,.05,5); logoD(p,w,.33,(0,-.15,0),flat=.14); cyl((-.60,-.085,.60),.045,.02,w,p,rot=(90,0,0))
    for k in range(9):
        t=-.60+.15*k
        for s in (-1,1): box((s*.80,.02,t),(.20,.05,.065),c,p,.014,2); box((t,.02,s*.80),(.065,.05,.20),c,p,.014,2); box((s*.90,.09,t),(.045,.16,.065),c,p,.012,2); box((t,.09,s*.90),(.065,.16,.045),c,p,.012,2)
    for (x,z,s,m,a) in ((.74,.80,.20,r,20),(.98,.42,.13,w,-30),(.42,1.02,.12,c,40),(-.92,-.80,.17,w,25),(-.62,-1.02,.11,r,-18),(-1.04,-.42,.09,c,12)): box((x,-.8,z),(s,)*3,m,q,s*.16,4,rot=(a,a*1.4,a*.7))
def klapka(p,q):
    r=LAK(); c=CHROM(); i=ink(); w=BIELA(); g=mat('tb',(.02,.02,.024,1),.55,coat=.2)
    box((0,0,-.22),(1.66,.12,1.06),g,p,.05,4)
    for z in (-.02,-.32): box((0,-.066,z),(1.46,.012,.018),w,p,.003,2)
    for x in (-.24,.26): box((x,-.066,-.17),(.018,.012,.28),w,p,.003,2)
    logoD(p,r,.155,(-.48,-.075,-.17),flat=.3); box((.0,-.07,.14),(1.0,.014,.05),mat('gr',(.5,.5,.52,1),.6),p,.004,2); box((-.28,-.07,-.52),(.9,.014,.05),mat('gr2',(.5,.5,.52,1),.6),p,.004,2)
    def pruhy(e):
        box((0,0,0),(1.66,.13,.20),w,e,.03,3)
        for k in range(5):
            o=box((-.66+.33*k,0,0),(.165,.137,.204),r,e,.004,2); o.data.transform(Matrix.Shear('XY',4,(.75,0)))
    pruhy(sub(p,(0,0,.42))); a=sub(p,(-.76,0,.56),(0,-24,0)); pruhy(sub(a,(.76,0,.08))); cyl((-.74,-.03,.50),.085,.20,c,p,rot=(90,0,0),bev=.02)
    e=sub(q,(.56,-.95,-.42),(2,0,-12)); cyl((0,0,0),.40,.18,r,e,rot=(90,0,0),bev=.05); poly([(-.13,-.20),(-.13,.20),(.21,0)],.10,w,e,(0,-.10,0),bev=.03)
def bublina(p,q):
    r=LAK(); w=BIELA(); i=ink(); bubble(sub(p,(-.12,.2,.16),(0,0,10)),1.62,1.08,.34,r,w,tail=-1); bubble(sub(q,(.42,-.75,-.42),(0,0,-14)),1.04,.66,.26,w,None,tail=1,lines=i)
def lupa(p,q):
    r=LAK(); c=CHROM(); w=BIELA(); g=GUMA(); i=ink(); e=sub(p,(-.10,.25,.08),(0,-7,8))
    box((0,0,0),(1.56,.07,1.36),w,e,.03,4); box((0,-.03,.08),(1.36,.03,.98),i,e,.008,2); cyl((.36,-.05,.32),.13,.03,NEON(s=2),e,rot=(90,0,0)); 
    poly([(-.66,-.38),(-.28,.18),(.02,-.12),(.20,.06),(.66,-.38)],.05,r,e,(0,-.06,0),bev=.006); poly([(-.66,-.38),(-.44,-.10),(-.14,-.38)],.05,mat('tm',(.35,.002,.002,1),.4),e,(0,-.08,0),bev=.006)
    m=sub(q,(.30,-.85,-.18),(0,40,0)); tor((0,0,.28),.46,.065,c,m,rot=(90,0,0)); cyl((0,0,.28),.44,.05,mat('sk',(1,1,1,1),.0,trans=1,ior=1.18),m,rot=(90,0,0),bev=.02); cyl((0,0,-.27),.06,.14,c,m); lathe([(0,-1.02),(.085,-1.02),(.105,-.98),(.09,-.36),(.075,-.33),(0,-.33)],r,m); lathe([(.106,-.98),(.112,-.96),(.107,-.80),(.10,-.79)],g,m)
def mikrofon(p,q):
    r=LAK(); c=CHROM(); g=GUMA(); i=ink(); e=sub(p,(.1,0,.12),(0,24,0))
    ball((0,0,.46),.395,i,e); bpy.ops.mesh.primitive_uv_sphere_add(radius=.44,segments=40,ring_count=22); o=bpy.context.object; o.location=(0,0,.46); m=o.modifiers.new('w','WIREFRAME'); m.thickness=.024; o.data.materials.append(c); o.parent=e
    lathe([(.455,.40),(.475,.42),(.475,.50),(.455,.52)],r,e); lathe([(.30,.06),(.335,.08),(.335,.16),(.30,.18)],c,e); lathe([(0,-1.16),(.13,-1.16),(.155,-1.12),(.20,-.5),(.285,.05),(.29,.10)],g,e); lathe([(.224,-.30),(.232,-.30),(.244,-.18),(.236,-.18)],r,e); box((0,-.215,-.42),(.10,.05,.20),c,e,.02); cyl((0,0,-1.2),.10,.08,c,e)
    bars(sub(q,(-.52,-.8,-.34),(0,0,14)),(.26,.52,.86,.60,1.02,.44,.24),r,BIELA())
def pasy():
    m=mat('pl',rough=.42,coat=.35,coat_r=.25); nt=m.node_tree; b=nt.nodes['Principled BSDF']; N=nt.nodes.new; tc=N('ShaderNodeTexCoord'); mp=N('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.55,.55,3.4); mp.inputs['Rotation'].default_value=(.32,.34,0)
    n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1.7; n.inputs['Detail'].default_value=7; n.inputs['Distortion'].default_value=.9; cr=N('ShaderNodeValToRGB'); e=cr.color_ramp.elements
    e[0].position=.36; e[0].color=(.10,.0015,.0015,1); e[1].position=.66; e[1].color=(.95,.10,.07,1); k=cr.color_ramp.elements.new(.50); k.color=(.66,.004,.003,1); k=cr.color_ramp.elements.new(.74); k.color=(.95,.80,.76,1)
    L=nt.links.new; L(tc.outputs['Object'],mp.inputs[0]); L(mp.outputs[0],n.inputs[0]); L(n.outputs[0],cr.inputs[0]); L(cr.outputs[0],b.inputs['Base Color']); return m
def planeta(p,q):
    r=pasy(); c=CHROM(); w=BIELA(); ball((0,0,0),.74,r,p); e=sub(p,(0,0,0),(18,-20,0))
    for R1,wd,m in ((1.02,.10,c),(1.17,.035,w)): lathe([(R1-wd,-.012),(R1-wd,.012),(R1+wd,.012),(R1+wd,-.012),(R1-wd,-.012)],m,e)
    b=mat('mo',(.75,.75,.77,1),.7,bump=1,bscale=5,bdetail=6); ball((.74,-.95,.62),.235,b,q); ball((-.86,-.95,-.66),.09,w,q)
def kocka(p,q):
    i=ink(); r=LAK(); w=BIELA(); c=mat('sv',(.72,.72,.75,1),.12,metal=1); k=mat('tm',(.10,.10,.115,1),.35,coat=.5); K=[r,w,r,k,w,r,c,r,w,k,r,w,r,k,r,w,c,r,w,r,k,w,r,w,r,c,k]; s=.47; n=[0]
    def st(e,x,y,z):
        box((x*s,y*s,z*s),(s*.97,)*3,i,e,.045,4)
        for ax,v in ((0,x),(1,y),(2,z)):
            if v:
                sz=[s*.76]*3; sz[ax]=.03; l=[x*s,y*s,z*s]; l[ax]+=v*s*.49; box(l,sz,K[(n[0]*7+ax*5)%27],e,.012,3); n[0]+=1
    a=sub(p,(0,0,-.05)); t=sub(p,(0,0,-.05),(0,0,30))
    for z in (-1,0,1):
        for x in (-1,0,1):
            for y in (-1,0,1):
                if (x,y,z)!=(1,-1,1) and (x,y,z)!=(0,0,0): st(t if z==1 else a,x,y,z)
    e=sub(q,(.92,-1.0,.78),(24,-22,30),.92); st(e,1,-1,1); [setattr(o,'location',Vector(o.location)-Vector((s,-s,s))) for o in e.children]
def medaila(p,q):
    r=LAK(); c=CHROM(); w=BIELA(); i=ink()
    for s in (-1,1): e=sub(p,(s*.30,.06,.62),(0,s*24,0)); box((0,0,0),(.40,.05,1.0),r,e,.01,2); box((0,-.002,0),(.09,.055,1.0),w,e,.006,2)
    cyl((0,0,-.30),.68,.16,c,p,rot=(90,0,0),bev=.05,v=128); cyl((0,-.06,-.30),.54,.10,r,p,rot=(90,0,0),bev=.03); 
    for k in range(24): a=2*math.pi*k/24; ball((.61*math.cos(a),-.085,-.30+.61*math.sin(a)),.022,c,p)
    logoD(p,w,.30,(0,-.115,-.30),flat=.16); tor((0,0,.42),.085,.03,c,p,rot=(90,0,0))
    e=sub(q,(.60,-.95,-.62),(0,0,-10)); cyl((0,0,0),.34,.12,w,e,rot=(90,0,0),bev=.04); o=tube([(-.17,-.09,.0),(-.05,-.09,-.13),(-.05,-.09,-.13),(-.05,-.09,-.13),(.19,-.09,.15)],.045,r,e)
def stit(p,q):
    r=LAK(); c=CHROM(); w=BIELA(); g=GUMA(); S=[(-.78,.78),(-.4,.70),(0,.84),(.4,.70),(.78,.78),(.76,.10),(.52,-.50),(0,-.98),(-.52,-.50),(-.76,.10)]
    poly(S,.20,c,p,bev=.05,smooth=True); poly([(x*.84,z*.84) for x,z in S],.24,r,p,bev=.05,smooth=True); logoD(p,w,.40,(0,-.15,.06),flat=.16)
    for x,z in ((-.66,.62),(.66,.62),(0,-.80)): ball((x,-.10,z),.05,c,p)
    e=sub(q,(.60,-.85,-.02),(0,17,0),1.02); poly([(-.105,-.30),(-.095,.98),(0,1.20),(.095,.98),(.105,-.30)],.07,mat('cep',(.86,.86,.89,1),.30,metal=1),e,bev=.028); box((0,-.03,.32),(.03,.05,1.1),mat('zl',(.3,.3,.33,1),.3,metal=1),e,.01,2); box((0,0,-.36),(.56,.14,.12),r,e,.045,4); cyl((0,0,-.62),.065,.42,g,e); ball((0,0,-.87),.105,r,e)
def kufrik(p,q):
    r=LAK(); c=CHROM(); g=GUMA(); w=BIELA(); box((0,0,-.18),(1.72,.50,1.14),r,p,.14,7); box((0,0,.06),(1.735,.515,.05),g,p,.012,2)
    for x in (-.46,.46): box((x,-.01,-.18),(.15,.53,1.16),g,p,.03,3); box((x,-.275,.04),(.20,.05,.16),c,p,.03,4)
    tube([(-.30,0,.38),(-.30,0,.60),(-.18,0,.70),(.18,0,.70),(.30,0,.60),(.30,0,.38)],.055,g,p); logoD(p,w,.17,(0,-.255,-.38),flat=.2)
    e=sub(q,(.64,-.95,.30),(0,0,-16)); poly([(-.13,-.52),(-.13,.06),(-.34,.06),(0,.50),(.34,.06),(.13,.06),(.13,-.52)],.20,w,e,bev=.05)
def semafor(p,q):
    r=LAK(); c=CHROM(); g=GUMA(); i=ink(); box((-.12,0,.12),(.74,.46,1.72),i,p,.10,6); cyl((-.12,0,-.95),.10,.5,c,p); box((-.12,.25,.12),(.92,.05,1.90),r,p,.06,4)
    for z,m in ((.66,mat('sv1',(1,.004,.003,1),.25,emit=(1,.002,.001,1),es=1.1)),(.12,mat('sv2',(.16,.10,.02,1),.25,coat=1)),(-.42,mat('sv3',(.03,.11,.05,1),.25,coat=1))):
        cyl((-.12,-.235,z),.215,.04,m,p,rot=(90,0,0),bev=.02); tor((-.12,-.24,z),.225,.024,g,p,rot=(90,0,0)); a=sub(p,(-.12,-.36,z)); lathe([(.235,-.15),(.25,-.15),(.25,.15),(.235,.15)],g,a,rot=(90,0,0),n=64).modifiers.new('b','BUILD').show_render=False
    kuzel(sub(q,(.62,-.85,-.46),(8,0,18),1.12),r,BIELA())
def majak(p,q):
    r=LAK(); c=CHROM(); g=GUMA(); s=mat('skc',(1,.012,.01,1),.03,trans=1,ior=1.3); n=mat('sv',(1,.1,.06,1),.3,emit=(1,.012,.008,1),es=5)
    lathe([(0,-.86),(.82,-.86),(.86,-.82),(.86,-.62),(.80,-.56),(.66,-.54)],g,p); lathe([(.67,-.54),(.72,-.53),(.72,-.44),(.67,-.43)],c,p); lathe([(.64,-.44),(.64,.18),(.60,.40),(.48,.60),(.28,.72),(0,.76)],s,p); lathe([(.58,-.44),(.58,.18),(.54,.36),(.43,.54),(.25,.65),(0,.69)][::-1],s,p); cyl((0,0,-.05),.17,.72,n,p); lathe([(.24,-.40),(.26,-.40),(.26,.30),(.24,.30)],c,p,n=6)
    e=sub(q,(-.02,-1.0,-.12),(0,0,0)); P=[(-1.02,0),(-.58,0),(-.44,.16),(-.32,-.16),(-.14,.62),(.06,-.50),(.20,.14),(.32,0),(1.02,0)]; 
    for a,b in zip(P,P[1:]): tube([(a[0],0,a[1]),((a[0]*2+b[0])/3,0,(a[1]*2+b[1])/3),((a[0]+b[0]*2)/3,0,(a[1]+b[1]*2)/3),(b[0],0,b[1])],.038,NEON(s=2.2),e); ball((b[0],0,b[1]),.038,NEON(s=2.2),e)
def domcek(p,q):
    r=LAK(); w=mat('mu',(.86,.86,.86,1),.5); g=GUMA(); n=mat('ok',(1,.75,.45,1),.4,emit=(1,.62,.30,1),es=3.2); c=CHROM()
    poly([(-.66,-.80),(.66,-.80),(.66,.10),(0,.66),(-.66,.10)],1.0,w,p,bev=.03)
    for s in (-1,1): e=sub(p,(s*.43,0,.42),(0,s*40.3,0)); box((0,0,.02),(1.22,1.22,.14),r,e,.04,4)
    box((.40,.18,.70),(.20,.20,.42),g,p,.02,3); box((-.24,-.51,-.48),(.36,.06,.62),g,p,.04,4); ball((-.12,-.55,-.50),.028,c,p)
    for x,z,s in ((.32,-.28,.34),(0,.26,.22)): box((x,-.505,z),(s,.03,s),n,p,.02,3); box((x,-.525,z),(.028,.03,s),g,p,.006,2); box((x,-.525,z),(s,.03,.028),g,p,.006,2)
    box((0,0,-.86),(1.6,1.3,.10),g,p,.03,3); srdce(sub(q,(.70,-1.0,.44),(0,0,-16)),r,.86)
def bateria(p,q):
    r=LAK(); c=CHROM(); w=BIELA(); g=mat('tl',(.03,.03,.035,1),.18,coat=1); e=sub(p,(0,0,0),(0,14,0)); lathe([(0,-.98),(.46,-.98),(.50,-.94),(.50,-.80),(.48,-.78)],c,e); lathe([(.48,-.78),(.48,.70)],g,e); lathe([(.48,.70),(.50,.72),(.50,.86),(.46,.90),(.20,.90),(.20,1.02),(.17,1.04),(0,1.04)],c,e)
    for k,m in enumerate((r,r,mat('pr',(.07,.07,.08,1),.4),mat('pr2',(.07,.07,.08,1),.4))): lathe([(.485,-.66+.34*k),(.497,-.65+.34*k),(.497,-.39+.34*k),(.485,-.38+.34*k)],m,e)
    logoD(e,w,.17,(0,-.50,-.02),flat=.1); poly([(.10,.62),(-.34,-.06),(-.04,-.06),(-.14,-.62),(.34,.10),(.04,.10)],.20,w,sub(q,(.52,-.95,.10),(0,0,-14)),bev=.045)
def banan(p,q):
    r=LAK(); i=ink(); w=BIELA(); T=np.linspace(math.radians(200),math.radians(338),25); C=[(1.02*math.cos(a),0,1.02*math.sin(a)+.42) for a in T]
    import bmesh; bm=bmesh.new(); R=[]; N=40
    for k,(a,pt) in enumerate(zip(T,C)):
        t=k/(len(T)-1); rad=.30*min(1,(math.sin(math.pi*min(max(t,.02),.98))**.42)); rad=max(rad,.075); R.append([bm.verts.new((pt[0]+rad*(1+.07*math.cos(5*u))*math.cos(u)*math.cos(a),rad*(1+.07*math.cos(5*u))*math.sin(u),pt[2]+rad*(1+.07*math.cos(5*u))*math.cos(u)*math.sin(a))) for u in np.linspace(0,2*math.pi,N,endpoint=False)])
    for a,b in zip(R,R[1:]):
        for j in range(N): bm.faces.new((a[j],a[(j+1)%N],b[(j+1)%N],b[j]))
    me=bpy.data.meshes.new('b'); bm.to_mesh(me); me.materials.append(r); me.shade_smooth(); o=link(bpy.data.objects.new('b',me),p); s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=2
    a=T[-1]; tube([(1.02*math.cos(a+d),0,1.02*math.sin(a+d)+.42) for d in (-.04,.05,.12,.2)],.075,i,p); ball(C[0],.085,i,p); logoD(p,w,.15,(.02,-.305,-.57),flat=.2)
    e=sub(q,(.30,-.95,.44),(6,8,-14),.62); box((0,0,0),(1.5,.08,1.36),w,e,.03,4); box((0,-.04,.10),(1.30,.03,.98),i,e,.008,2); poly([(-.62,-.36),(-.26,.20),(.02,-.10),(.20,.08),(.62,-.36)],.05,r,e,(0,-.07,0),bev=.006); cyl((.34,-.06,.36),.12,.03,w,e,rot=(90,0,0),bev=.008)
def kazeta(p,q):
    r=LAK(); w=BIELA(); g=mat('ks',(.022,.022,.027,1),.32,coat=.5); c=CHROM(); i=ink(); box((0,0,0),(1.74,.24,1.12),g,p,.07,5); box((0,-.11,.10),(1.50,.04,.74),r,p,.05,4); box((0,-.128,.33),(1.34,.02,.17),w,p,.02,3); box((0,-.128,-.02),(.98,.03,.32),i,p,.10,5)
    for s in (-1,1):
        cyl((s*.31,-.145,-.02),.125,.03,w,p,rot=(90,0,0),bev=.01); cyl((s*.31,-.165,-.02),.07,.02,i,p,rot=(90,0,0),bev=.004)
        for k in range(6): e=sub(p,(s*.31,-.17,-.02),(0,60*k+12,0)); box((0,0,.065),(.026,.02,.035),w,e,.004,2)
        cyl((s*.74,-.12,.46),.03,.03,c,p,rot=(90,0,0)); cyl((s*.74,-.12,-.46),.03,.03,c,p,rot=(90,0,0))
    poly([(-.62,-.56),(-.52,-.33),(.52,-.33),(.62,-.56)],.32,g,p,bev=.03); logoD(p,i,.055,(-.56,-.145,.33),flat=.3); nota(sub(q,(.58,-.95,.40),(0,8,-12),.92),w)
def oko(p,q):
    r=LAK(); c=CHROM(); g=GUMA(); i=ink(); n=NEON(s=6); ball((0,0,.14),.74,r,p); lathe([(0,-1.0),(.52,-1.0),(.55,-.97),(.55,-.92),(.20,-.86),(.14,-.80),(.13,-.5)],c,p)
    lathe([(.60,-.40),(.60,-.56),(.55,-.62),(.50,-.60),(.46,-.50),(0,-.50)],g,p,(0,0,.14),rot=(-90,0,0)) if 0 else None
    cyl((0,-.56,.14),.52,.22,g,p,rot=(90,0,0),bev=.05); tor((0,-.67,.14),.43,.035,c,p,rot=(90,0,0)); cyl((0,-.665,.14),.40,.04,i,p,rot=(90,0,0),bev=.01); tor((0,-.69,.14),.25,.028,mat('ri',(1,.02,.015,1),.3,emit=(1,.012,.01,1),es=5),p,rot=(90,0,0)); ball((0,-.62,.14),.17,i,p); ball((-.10,-.79,.25),.045,n,p)
    bars(sub(q,(.62,-1.05,-.52),(0,0,-10),.9),(.24,.5,.82,.46,.94,.36),r,BIELA())
def kluc(q): 
    c=CHROM(); e=sub(q,(.56,-.9,.28),(0,-38,-8)); tor((0,0,.34),.20,.062,c,e,rot=(90,0,0)); cyl((0,0,-.18),.05,.72,c,e); box((.10,0,-.46),(.20,.07,.085),c,e,.015); box((.085,0,-.31),(.17,.07,.075),c,e,.015); cyl((0,0,.12),.085,.06,LAK(),e)
def pixsrdce(q):
    e=sub(q,(.62,-.95,.56),(0,0,-14)); r=LAK(); w=BIELA(); s=.115; 
    for z,row in enumerate((".XX.XX.","XWXXXXX","XXXXXXX",".XXXXX.","..XXX..","...X...")):
        for x,t in enumerate(row):
            if t!='.': box(((x-3)*s,0,(2.5-z)*s),(s*.97,.17,s*.97),r if t=='X' else w,e,.012,2)
def farba(q):
    mb=bpy.data.metaballs.new('m'); mb.resolution=.03; mb.render_resolution=.02; o=link(bpy.data.objects.new('m',mb))
    for x,z,s in ((-.62,.70,.24),(-.42,.86,.17),(-.84,.88,.15),(-.80,.56,.16),(-.56,.50,.15),(-.98,.72,.09),(-.62,1.06,.09),(-.36,.66,.10)): e=mb.elements.new(); e.co=(x,-.9,z); e.radius=s*1.55
    bpy.context.view_layer.update(); me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); me.materials.clear(); me.materials.append(LAK()); me.shade_smooth(); link(bpy.data.objects.new('f',me),q)
    for x,z,s in ((-1.10,.96,.045),(-.98,1.10,.03),(-.30,.98,.035)): ball((x,-.9,z),s,LAK(),q)
def hviezda(q):
    a=np.linspace(math.pi/2,math.pi/2+2*math.pi,11)[:-1]; poly([((.40 if k%2==0 else .18)*math.cos(t),(.40 if k%2==0 else .18)*math.sin(t)) for k,t in enumerate(a)],.18,BIELA(),sub(q,(.66,-1.0,.62),(0,14,-14)),bev=.045)
# znaky častí článku a podstránok ---------------------------------------------------------------------------------------------------------------
def krivka(m,splines,d,par,loc=(0,0,0),rot=(0,0,0),bev=.03):
    """ako poly, ale s dierami: prvá krivka je obrys, ďalšie sú otvory"""
    cu=bpy.data.curves.new('k','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=max(.001,d/2-bev); cu.bevel_depth=bev; cu.bevel_resolution=4
    for pts in splines:
        s=cu.splines.new('POLY'); s.points.add(len(pts)-1); s.use_cyclic_u=True
        for b,(x,z) in zip(s.points,pts): b.co=(x,z,0,1)
    cu.materials.append(m); o=link(bpy.data.objects.new('k',cu),par); o.location=loc; o.rotation_euler=(math.pi/2+math.radians(rot[0]),math.radians(rot[1]),math.radians(rot[2])); return o
def kruh(r,n=72,cx=0,cz=0): return [(cx+r*math.cos(a),cz+r*math.sin(a)) for a in np.linspace(0,2*math.pi,n+1)[:-1]]
def zub(n,R,h,f=.5):
    o=[]
    for k in range(n):
        a=2*math.pi*k/n; w=2*math.pi/n
        for t,r in ((-.5,R),(-.30,R),(-.17,R+h),(.17,R+h),(.30,R)): o.append((r*math.cos(a+t*w),r*math.sin(a+t*w)))
    return o
def rybka(p,m,w):
    ball((0,0,0),.30,m,p,(1.25,.42,.72)); poly([(.30,0),(.62,.24),(.54,0),(.62,-.24)],.10,m,p,bev=.03); poly([(-.10,.18),(.10,.36),(.18,.16)],.06,m,p,bev=.02)
    for y in (-.105,): ball((-.20,y,.05),.062,w,p); ball((-.215,y-.045,.05),.030,ink(),p)
def hacik(p,q):
    c=CHROM(); r=LAK(); w=BIELA(); R=.40; pts=[(-R,0,.98)]+[(-R,0,z) for z in (.7,.4,.1,-.2)]+[(R*math.cos(a),0,-.36+R*math.sin(a)*1.05) for a in np.linspace(math.pi,2*math.pi,13)]+[(R,0,-.2),(R,0,.02)]
    tube(pts,.105,c,p); cyl((R,0,.17),.105,.36,c,p,r2=.004,bev=.002); cyl((R-.15,0,-.06),.075,.30,c,p,rot=(0,-150,0),r2=.004,bev=.002); tor((-R,0,1.12),.135,.055,c,p,rot=(90,0,0)); tube([(-R,0,1.2),(-R-.02,0,1.35),(-R+.05,0,1.5)],.018,w,p)
    lathe([(0,-.20),(.10,-.17),(.19,-.05),(.21,.06),(.205,.062)],w,p,(-R,0,.42)); lathe([(.205,.062),(.21,.06),(.19,.20),(.10,.31),(0,.34)],r,p,(-R,0,.42))
    rybka(sub(q,(.52,-.9,.52),(0,14,-8),1.0),r,w)
def zubac(p,q):
    r=LAK(); c=CHROM(); w=BIELA(); krivka(r,[zub(10,.70,.20),kruh(.34)],.34,p,bev=.05); tor((0,-.10,0),.36,.055,c,p,rot=(90,0,0)); cyl((0,.02,0),.33,.20,ink(),p,rot=(90,0,0)); logoD(p,w,.24,(0,-.12,0),flat=.2)
    e=sub(q,(.62,-.85,-.55),(0,9,0),.56); krivka(w,[zub(8,.60,.22),kruh(.24)],.34,e,bev=.05); tor((0,-.12,0),.26,.05,c,e,rot=(90,0,0))
def fajka(p,q):
    r=LAK(); c=CHROM(); w=BIELA(); l=mat('riad',(.30,.30,.33,1),.6); box((0,.05,0),(1.36,.10,1.78),ink(),p,.09,5); box((0,-.02,-.06),(1.14,.03,1.46),w,p,.03,3); box((0,-.05,.80),(.52,.12,.22),c,p,.06,5); cyl((0,-.05,.94),.11,.10,c,p,rot=(90,0,0))
    for k in range(4):
        z=.42-.30*k; krivka(r if k<3 else l,[rrect(.18,.18,.05),rrect(.11,.11,.025)],.04,p,(-.38,-.05,z),bev=.008); box((.10,-.045,z),((.62,.50,.58,.40)[k],.02,.06),l,p,.01)
    poly([(-.42,.02),(-.24,.20),(-.06,.02),(.40,.52),(.58,.34),(-.06,-.34)],.24,r,sub(q,(.34,-.8,-.30),(0,0,-12),1.12),bev=.06)
OT=[(-.44,.34),(-.42,.66),(-.10,.94),(.30,.86),(.47,.52),(.34,.20),(.06,.02),(0,-.18),(0,-.34)]
def otaznik(p,q):
    r=LAK(); c=CHROM(); tube([(x,0,z) for x,z in OT],.175,r,p); ball((-.44,0,.34),.175,r,p); ball((0,0,-.34),.175,r,p); ball((0,0,-.80),.20,c,p)
    e=sub(q,(.62,-.9,-.30),(0,16,-10),.50); w=BIELA(); tube([(x,0,z) for x,z in OT],.18,w,e); ball((-.44,0,.34),.18,w,e); ball((0,0,-.34),.18,w,e); ball((0,0,-.82),.21,w,e)
def noviny(p,q):
    r=LAK(); w=BIELA(); i=ink(); l=mat('riad',(.30,.30,.33,1),.6)
    for k in range(3): box((.05*k,.09*k,.03*k),(1.42,.05,1.72),w,p,.02,3,rot=(0,1.6*k,0))
    box((0,-.035,.66),(1.22,.03,.20),r,p,.02,3); box((-.30,-.035,.20),(.62,.03,.52),i,p,.02,3); logoD(p,w,.17,(-.30,-.055,.20),flat=.2)
    for k in range(5): box((.34,-.03,.40-.10*k),(.50 if k<4 else .32,.02,.042),l,p,.008)
    for k in range(5): box((-.30,-.03,-.20-.11*k),(.62 if k<4 else .40,.02,.042),l,p,.008); box((.34,-.03,-.20-.11*k),(.50 if k!=2 else .36,.02,.042),l,p,.008)
    e=sub(q,(.62,-.9,-.42),(0,14,-10)); poly([(-.13,.56),(.13,.56),(.09,-.12),(-.09,-.12)],.22,r,e,bev=.05); ball((0,0,-.34),.145,r,e)
def ziarovka(p,q):
    r=LAK(); c=CHROM(); g=GUMA(); a=np.linspace(math.pi*.5,-math.pi*.27,26); pf=[(.62*math.cos(t),.30+.62*math.sin(t)) for t in a]+[(.40,-.30),(.33,-.44),(.31,-.50)]
    pf[0]=(0,pf[0][1]); lathe(pf,r,p)
    for k in range(4): tor((0,0,-.55-.115*k),.27,.065,c,p)
    lathe([(.24,-.46),(.24,-.98),(.13,-1.08),(0,-1.09)],g,p); tube([(-.20,-.61,.12),(-.12,-.63,.34),(-.04,-.64,.14),(.04,-.64,.34),(.12,-.63,.14),(.20,-.61,.34)],.035,BIELA(),p)
    poly([(.10,.62),(-.34,-.06),(-.04,-.06),(-.14,-.62),(.34,.10),(.04,.10)],.18,BIELA(),sub(q,(.66,-.9,.42),(0,0,-14),.80),bev=.045)
def dokument(p,q):
    r=LAK(); w=BIELA(); i=ink(); l=mat('riad',(.30,.30,.33,1),.6)
    for k in range(3): box((-.07*k,.10*k,-.05*k),(1.26,.05,1.68),(w,i,r)[k],p,.03,4,rot=(0,-4*k,0))
    logoD(p,r,.26,(-.36,-.05,.48),flat=.2)
    for k in range(6): box((-.02 if k else .22,-.035,.46-.19*k if k else .56),(.96 if k not in (0,3,5) else (.42 if k==0 else .66),.02,.055),r if k==0 else l,p,.01) if k else box((.22,-.035,.52),(.46,.02,.07),r,p,.01)
    e=sub(q,(.56,-.9,-.40),(0,0,-12)); poly([(-.13,.52),(-.13,.02),(-.34,.02),(0,-.42),(.34,.02),(.13,.02),(.13,.52)],.22,r,e,bev=.05)
def ohnivko(p,m,loc,rot,w=.40,h=.34,t=.135):
    e=sub(p,loc,rot); pts=[(w*math.cos(a),0,h+w*math.sin(a)) for a in np.linspace(0,math.pi,13)]+[(-w,0,h*k) for k in (.4,-.4)]+[(w*math.cos(a),0,-h+w*math.sin(a)) for a in np.linspace(math.pi,2*math.pi,13)]+[(w,0,h*k) for k in (-.4,.4)]; tube(pts,t,m,e,True)
def retaz(p,q):
    ohnivko(p,LAK(),(-.30,0,.36),(0,-42,0)); ohnivko(p,CHROM(),(.30,0,-.30),(74,0,0) if False else (0,-42,78))
    poly([(-.20,.30),(-.20,-.26),(-.06,-.13),(.03,-.34),(.13,-.30),(.04,-.09),(.22,-.09)],.12,BIELA(),sub(q,(.62,-.9,.40),(0,0,-10),1.35),bev=.03)
def listok(p,q):
    r=LAK(); w=BIELA(); i=ink(); W,H,k=.98,.56,.15; o=[(-W,-H),(W,-H)]+[(W-k*math.sin(a),-k*math.cos(a)) for a in np.linspace(0,math.pi,12)]+[(W,H),(-W,H)]+[(-W+k*math.sin(a),k*math.cos(a)) for a in np.linspace(0,math.pi,12)]
    poly(o,.13,w,p,(.10,.16,.10),(0,-7,0),bev=.03); poly(o,.15,r,p,bev=.035); logoD(p,w,.34,(-.42,-.09,0),flat=.2)
    for z in np.linspace(-.42,.42,6): cyl((.18,-.075,z),.030,.03,i,p,rot=(90,0,0))
    for k,wd in enumerate((.44,.34,.44)): box((.54,-.085,.20-.20*k),(wd,.02,.075),w,p,.01)
    hviezda(q)
def usb(p,q):
    r=LAK(); c=CHROM(); g=GUMA(); w=BIELA(); i=ink()
    box((0,0,-.36),(.94,.36,1.34),r,p,.16,8); box((0,0,.38),(.74,.30,.20),g,p,.06,5); box((0,0,.80),(.64,.24,.66),c,p,.03,4)
    for s in (-1,1): box((s*.15,-.115,.90),(.14,.03,.14),i,p,.008)
    tor((0,0,-1.10),.15,.045,c,p,rot=(90,0,0)); logoD(p,w,.20,(0,-.185,-.36),flat=.16)
    nota(sub(q,(.74,-.9,.50),(2,8,-14),.92),w)
S=lambda f,a: (lambda p,q:(f(p),a(q)))
ALL={'hacik':(hacik,(2,0,-16),.88),'zubac':(zubac,(4,-6,-22),1.02),'fajka':(fajka,(4,-6,-20),.94),'otaznik':(otaznik,(4,-4,-22),.96),'noviny':(noviny,(4,-7,-22),.96),'ziarovka':(ziarovka,(4,-10,-10),.90),'dokument':(dokument,(4,-6,-22),.96),'retaz':(retaz,(4,0,-18),.92),'listok':(listok,(6,-14,-20),.92),'usb':(usb,(4,-16,-24),.94),
'robot':(robot,(4,-6,-22),.92),'megafon':(megafon,(-4,-14,26),1.0),'cip':(cip,(16,6,-24),.96),'klapka':(klapka,(4,-6,-20),.90),'bublina':(bublina,(4,4,-10),.93),'lupa':(lupa,(4,2,-12),1.0),'mikrofon':(mikrofon,(4,0,-14),.98),'planeta':(planeta,(0,0,0),.90),
'kocka':(kocka,(26,0,-36),.92),'medaila':(medaila,(2,4,-20),1.0),'stit':(stit,(2,-6,-18),.92),'kufrik':(kufrik,(8,-4,-24),1.0),'semafor':(semafor,(4,-4,-24),.98),'majak':(majak,(10,0,0),1.0),'domcek':(domcek,(12,0,-30),.94),'bateria':(bateria,(6,0,-14),.96),'banan':(banan,(0,-8,-14),1.0),'kazeta':(kazeta,(6,-8,-20),1.02),'oko':(oko,(2,0,-18),.96),
'gamepad':(S(objs.gamepad,pixsrdce),objs.ALL['gamepad'][1],1.06),'sluchadla':(S(objs.sluchadla,lambda q:nota(sub(q,(.02,-1.0,-.22),(0,6,-10),.86),BIELA())),(8,0,-28),1.0),'zamok':(S(shop.zamok,kluc),(6,-6,-26),1.04),
'telefon':(S(objs.telefon,lambda q:bubble(sub(q,(.60,-.8,.60),(0,0,-10),.94),.86,.56,.18,BIELA(),LAK(),tail=-1)),(4,-8,-26),.96),'koleso':(S(objs.koleso,lambda q:kuzel(sub(q,(.62,-.95,-.50),(6,0,20),1.05),LAK(),BIELA())),(0,0,-34),.94),'sprej':(S(objs.sprej,farba),(8,-12,14),.98),
'stopky':(S(shop.stopky,lambda q:poly([(.10,.62),(-.34,-.06),(-.04,-.06),(-.14,-.62),(.34,.10),(.04,.10)],.18,BIELA(),sub(q,(.62,-.95,.52),(0,0,-14),.74),bev=.045)),(4,8,22),.96),'darcek':(S(shop.darcek,hviezda),(24,-4,32),.90),
'skate':(S(objs.skate,hviezda),(-62,-38,-8),.98),'vysielacka':(S(objs.vysielacka,lambda q:arcs(sub(q,(-.10,-.6,.74),(0,-90,0),.9),NEON(s=1.6),3,.24,.18,44,.034)),(6,8,26),.92),'okno':(S(shop.okno,lambda q:poly([(-.20,.30),(-.20,-.26),(-.06,-.13),(.03,-.34),(.13,-.30),(.04,-.09),(.22,-.09)],.12,BIELA(),sub(q,(.52,-.8,-.46),(0,0,-10),1.35),bev=.03)),(4,-7,-24),.98)}
if __name__=='__main__':
    a=sys.argv; res,n,out=int(a[1]),int(a[2]),a[3]
    for k in a[4:] or ALL:
        f,rot,s=ALL[k]; reset(res,res,n,True); studio(); sky(); dz={'vysielacka':-.24,'robot':-.10,'klapka':-.12,'hacik':-.14,'ziarovka':.06}.get(k,0); P=empty((0,0,dz),rot,s); Q=empty((0,0,dz),tuple(v*.5 for v in rot) if k not in('sprej','skate','darcek','kocka','gamepad') else (0,0,0),s); f(P,Q)
        def fam(e): return [c for c in e.children_recursive if c.type!='EMPTY']
        A,B=fam(P),fam(Q); cam((0,-7.2,.5),(0,0,0),92)
        for t,(on,off) in (('a',(A,B)),('b',(B,A))):
            for o in on: o.visible_camera=True
            for o in off: o.visible_camera=False
            render(f'{out}{k}_{t}.png')
    print('NOVEDONE',flush=True)
