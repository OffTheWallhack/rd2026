# ikony.py size samples out/ [names] : objects for the app icons (robOS, linky). si/ apps = red lacquer + white D; games and apps with their own name keep their own colours.
# Two layers like in nove.py: _a is the thing, _b the small companion in front. ikony_web.py puts them on the wall and saves every size.
import base64,json
from lib import *
import nove,objs
from nove import poly,ball,sub,rrect,krivka,kruh,nota,pixsrdce,hviezda,arcs
from objs import ink,logoD
GAME=R+'../../appky/event-car-drift/model/'
def col(h,rough=.28,coat=1,**k):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]; c=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]
    return mat('c'+h,(*c,1),rough,coat=coat,coat_r=.05,**k)
def glow(h,s=3):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]; c=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]; return mat('g'+h,(*c,1),.35,emit=(*c,1),es=s)
def text(par,s,size,d,m,loc,rot=(0,0,0),bev=.02,sx=1):
    cu=bpy.data.curves.new('t','FONT'); cu.body=s; cu.font=bpy.data.fonts.load(R+'BigShoulders-Black.ttf',check_existing=True); cu.size=size; cu.align_x='CENTER'; cu.align_y='CENTER'
    cu.extrude=d/2; cu.bevel_depth=bev; cu.bevel_resolution=3; cu.materials.append(m); o=link(bpy.data.objects.new('t',cu),par); o.location=loc; o.rotation_euler=[math.radians(a) for a in (90+rot[0],rot[1],rot[2])]; o.scale=(sx,1,1); return o
def star(n,R1,r1): return [((R1 if k%2==0 else r1)*math.cos(t),(R1 if k%2==0 else r1)*math.sin(t)) for k,t in enumerate(np.linspace(math.pi/2,math.pi/2+2*math.pi,2*n+1)[:-1])]
def srdce(par,m,k,loc,d=.05):
    poly([(k*16*math.sin(a)**3*.72,k*(13*math.cos(a)-5*math.cos(2*a)-2*math.cos(3*a)-math.cos(4*a))*.72) for a in np.linspace(0,2*math.pi,49)[:-1]],d,m,par,loc,bev=.012)
# ---- si/ apps
def strelil(p,q):
    r=LAK(); c=CHROM(); w=BIELA(); poly(star(5,1.0,.50),.16,c,p,(0,.04,-.04),bev=.05); poly(star(5,.90,.445),.22,r,p,(0,0,-.04),bev=.05)
    for k in range(5): a=math.pi/2+2*math.pi*k/5; ball((1.0*math.cos(a),0,-.04+1.0*math.sin(a)),.13,c,p)
    tor((0,-.12,-.04),.375,.03,c,p,rot=(90,0,0)); logoD(p,w,.27,(0,-.14,-.04),flat=.2)
    e=sub(q,(.62,-.95,-.50),(0,16,-14),1.0); poly(rrect(.66,.94,.09),.05,w,e,bev=.015); srdce(e,r,.024,(0,-.04,-.03)); text(e,'A',.24,.03,r,(-.22,-.035,.33),bev=.004); text(e,'A',.24,.03,r,(.22,-.035,-.33),(0,180,0),bev=.004)
def stvoril(p,q):
    r=LAK(); w=BIELA(); i=ink(); g=mat('zem',(.035,.03,.033,1),.5,coat=.4); s=.25
    def v(x,y,z,m,e=p): box((x*s,y*s,z*s),(s*.985,)*3,m,e,.022,3)
    for x in range(-3,4):
        for y in range(-3,4):
            v(x,y,-3,r if (x,y) not in ((2,-2),(3,-2),(2,-3),(3,-3),(1,-3)) else w)
            for z,mm in ((-4,i),(-5,g)):
                if max(abs(x),abs(y))==3 and not(z==-5 and (abs(x)==3 and abs(y)==3)): v(x,y,z,mm)
    for z in range(-2,1): v(-1,0,z,w)
    for x in range(-3,2):
        for y in range(-2,3):
            for z in (1,2,3):
                d=abs(x+1)+abs(y); 
                if (z<3 and d<4) or (z==3 and d<2): v(x,y,z,r)
    e=sub(q,(.72,-1.0,.56),(0,0,0),.95); lathe([(0,.40),(.03,.30),(.10,.13),(.19,-.04),(.235,-.18),(.21,-.32),(.12,-.41),(0,-.44)],CHROM(),e)
def editoval(p,q):
    r=LAK(); w=BIELA(); i=ink(); c=CHROM(); box((0,.02,0),(1.62,.12,1.62),w,p,.05,4); box((0,-.05,.0),(1.38,.04,1.38),i,p,.02,3); n=11
    for a in range(n):
        for b in range(n):
            x,z=(a-(n-1)/2)*.122,(b-(n-1)/2)*.122; d=math.hypot(x+.0,z-.0); k=max(0,1-d/.70); rr=.060*k**.62
            if rr>.012: ball((x,-.075,z),rr,r if z<.21-.35*x else w,p,(1,.6,1))
    e=sub(q,(.56,-.95,-.34),(0,38,-8),.98); lathe([(0,1.05),(.05,1.04),(.085,.98),(.10,.70),(.075,.30),(.085,.22)],r,e); lathe([(.088,.22),(.105,.20),(.115,-.06),(.11,-.08)],c,e)
    lathe([(.105,-.08),(.15,-.20),(.15,-.32),(.10,-.48),(.03,-.62),(0,-.66)],w,e); lathe([(.152,-.28),(.150,-.34),(.104,-.48),(.034,-.62),(0,-.665)],r,e)
def pozeral(p,q):
    r=LAK(); c=CHROM(); i=ink(); w=BIELA(); g=GUMA(); box((0,0,-.12),(1.78,.62,1.30),r,p,.20,8); box((-.20,-.29,-.12),(1.20,.10,1.02),i,p,.14,6)
    bw=1.06/7; H=.88
    for k,m in enumerate(('#ffffff','#ffd400','#19d3e6','#22c55e','#e635c8','#f01414','#2148e8')): box((-.20+(k-3)*bw,-.345,-.12),(bw*1.01,.03,H*(1 if 0<k<6 else .94)),glow(m,.55),p,.004,2)
    for z in (.20,-.08): cyl((.66,-.32,z),.095,.10,c,p,rot=(90,0,0),bev=.02); box((.66,-.375,z),(.03,.03,.15),i,p,.006,2,rot=(0,30 if z>0 else -40,0))
    for k in range(4): box((.66,-.31,-.33-.075*k),(.24,.02,.030),i,p,.008,2)
    for s in (-1,1): cyl((s*.36,.0,.80),.020,.80,c,p,rot=(0,s*38,0)); ball((s*.61,0,1.12),.055,r,p); box((s*.52,0,-.84),(.16,.36,.18),g,p,.04,3)
    box((0,0,.55),(.42,.30,.08),g,p,.03,3)
    e=sub(q,(.58,-1.0,-.60),(0,0,-12),.95); cyl((0,0,0),.36,.16,w,e,rot=(90,0,0),bev=.05); poly([(-.11,-.18),(-.11,.18),(.19,0)],.10,r,e,(0,-.09,0),bev=.03)
def pocuval(p,q):
    r=LAK(); c=CHROM(); i=ink(); w=BIELA(); g=GUMA(); box((0,0,-.12),(1.86,.50,1.18),r,p,.16,8); box((0,-.24,.20),(1.56,.06,.34),w,p,.05,4)
    for k in range(17): x=-.68+.085*k; box((x,-.275,.27 if k%4 else .245),(.016,.02,.08 if k%4 else .13),i,p,.003,2)
    box((-.18,-.285,.20),(.030,.03,.32),glow('#ff1414',2.2),p,.006,2)
    for s in (-1,1): cyl((s*.56,-.27,-.36),.215,.12,c,p,rot=(90,0,0),bev=.035); cyl((s*.56,-.335,-.36),.15,.04,i,p,rot=(90,0,0),bev=.01); box((s*.56,-.36,-.29),(.035,.03,.12),w,p,.006,2,rot=(0,s*0,0))
    logoD(p,w,.145,(0,-.265,-.36),flat=.2)
    tube([(-.66,.05,.40),(-.66,.05,.66),(-.52,.05,.76),(.52,.05,.76),(.66,.05,.66),(.66,.05,.40)],.045,g,p); cyl((-.52,.14,.86),.018,.80,c,p,rot=(0,-24,0)); ball((-.69,.14,1.24),.045,c,p)
    for s in (-1,1): box((s*.6,0,-.74),(.22,.34,.08),g,p,.03,3)
    nota(sub(q,(.66,-.95,.66),(0,8,-12),.90),w)
def tmgc(p,q):
    r=LAK(); c=CHROM(); i=ink(); w=BIELA(); ball((0,0,-.04),.90,r,p,(.90,.40,1.0)); lathe([(.0,0),(.0,0)],r,p) if 0 else None
    o=tor((0,-.02,-.04),.90,.028,c,p,rot=(90,0,0),sc=(.905,1.0,1)); o.scale=(.905,1.005,1)
    box((0,-.33,.16),(.98,.14,.86),w,p,.10,6); box((0,-.40,.16),(.82,.03,.70),i,p,.07,5); s=.066
    for z,row in enumerate((".XX....XX.","XXXX..XXXX","XOOX..XOOX","XXXXXXXXXX",".XXXXXXXX.",".X.XXXX.X.",".XXXOOXXX.","..XXXXXX..")):
        for x,t in enumerate(row):
            if t!='.': box(((x-4.5)*s,-.425,.16+(3.5-z)*s*1.02),(s*.96,.025,s*.98),glow('#ffffff',.7) if t=='X' else glow('#ff1a1a',1.4),p,.004,1)
    for x in (-.30,0,.30): cyl((x,-.33,-.50 if x else -.58),.085,.12,w if x else c,p,rot=(90,0,0),bev=.03)
    tor((0,0,.98),.11,.035,c,p,rot=(90,0,0)); pixsrdce(sub(q,(.14,0,.12),(0,0,0),.92))
# ---- games and apps with their own name
def zine(p,q):
    o=col('#ff6a13',.42,.35); k=ink(); b=mat('pap',(.86,.84,.78,1),.7); 
    for j,(m,a) in enumerate(((o,0),(b,1.2),(b,2.2),(o,3.4))): e=sub(p,(-.62,.02+.055*j,0),(0,0,a*1.6)); box((.66,0,-.012*j),(1.32,.035 if m is b else .045,1.78),m,e,.012,3)
    krivka(k,[[(-.46,.56),(.46,.56),(.46,.27),(-.10,-.28),(.46,-.28),(.46,-.56),(-.46,-.56),(-.46,-.27),(.10,.28),(-.46,.28)]],.06,p,(.04,-.03,0),bev=.012)
    for z in (-.5,.5): box((-.625,-.01,z),(.03,.07,.20),CHROM(),p,.01,2)
    e=sub(q,(.60,-.95,-.52),(0,42,-6),.90); r=k; tor((-.15,0,-.44),.145,.042,o,e,rot=(90,0,0),sc=(1,1.25,1)); tor((.15,0,-.44),.145,.042,o,e,rot=(90,0,0),sc=(1,1.25,1)); m=mat('cep',(.86,.86,.89,1),.22,metal=1)
    for s in (-1,1): f=sub(e,(0,s*.02,-.05),(0,s*13,0)); poly([(-.055,-.26),(.055,-.26),(.045,.72),(-.02,.80)] if s>0 else [(-.055,-.26),(.055,-.26),(.02,.80),(-.045,.72)],.035,m,f,bev=.01)
    cyl((0,0,-.05),.045,.12,o,e,rot=(90,0,0))
def gtb(p,q):
    y=col('#ffc21a',.3); k=ink(); w=col('#f2ead8',.5,.3); g=mat('med',(.10,.42,.30,1),.45,coat=.4); z=col('#f3c94b',.5,.3)
    t=sub(p,(0,.45,.20),(0,0,24),.86); box((0,0,-.25),(.62,.62,1.15),z,t,.02,2); box((0,0,.34),(.72,.72,.07),w,t,.015,2); cyl((0,0,.55),.32,.36,z,t,v=8); cyl((0,0,.74),.36,.05,w,t,v=8)
    lathe([(.36,.76),(.33,.86),(.20,.96),(.15,1.02),(.17,1.10),(.10,1.20),(.03,1.42),(0,1.50)],g,t,n=8)
    for a in (0,90): e=sub(t,(0,0,0),(0,0,-a)); cyl((0,-.315,.12),.17,.03,w,e,rot=(90,0,0)); box((0,-.335,.16),(.022,.02,.11),k,e,.003,1); box((.04,-.335,.12),(.09,.02,.022),k,e,.003,1); box((0,-.315,-.32),(.16,.03,.28),k,e,.03,3)
    text(p,'GTB',1.50,.26,k,(0,-.16,-.56),bev=.065,sx=1.16); text(p,'GTB',1.50,.34,y,(0,-.20,-.56),bev=.018,sx=1.16)
def zubor(par,m,mw,mt):
    d=json.load(open(GAME+'zubor.json')); b=base64.b64decode(d['bin'])
    def mk(g,mm,off=(0,0,0)):
        v=np.frombuffer(b,'<f4',g['pos'][1],g['pos'][0]).reshape(-1,3)+np.array(off); f=np.frombuffer(b,'<u2',g['idx'][1],g['idx'][0]).reshape(-1,3).astype(np.int32)
        me=bpy.data.meshes.new('z'); me.from_pydata([(float(x),float(-zz),float(y)) for x,y,zz in v],[],f.tolist()); me.materials.append(mm)
        import bmesh; bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.002); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); me.shade_smooth()
        o=link(bpy.data.objects.new('z',me),par); e=o.modifiers.new('e','EDGE_SPLIT'); e.split_angle=math.radians(28); return o
    mk(d['body'],m); wr=d.get('wr',.42)
    for w in d['wheels']:
        cx,_,cz=w['center']; mk(w,mw,(cx,wr,cz)); a=sub(par,(cx,-cz,wr)); lathe([(.29,-.15),(.33,-.17),(.415,-.15),(.43,-.09),(.43,.09),(.415,.15),(.33,.17),(.29,.15)],mt,a,rot=(0,90,0),n=48)
def drift(p,q):
    m=mat('lakc',(.010,.012,.020,1),.22,coat=1,coat_r=.02); g=GUMA(); c=sub(p,(.0,.10,-.42),(12,0,-38),.425); s=sub(c,(0,0,0)); zubor(s,m,mat('disk',(.55,.55,.58,1),.3,metal=1),g)
    for k in (-1,1): box((k*.60,-2.66,1.02),(.34,.16,.075),glow('#ffd76a',2.2),s,.03,3,rot=(0,0,k*16))
    e=sub(q,(.66,-1.05,-.58),(6,0,16),.86); nove.kuzel(e,col('#ff4b12'),BIELA())
def uoe(p,q,two=False):
    zl=mat('zlato',(.95,.58,.16,1),.16,metal=1,bump=.05,bscale=6); f=col('#0f4a3c' if not two else '#1f3f86',.35); k=mat('zel',(.45,.46,.50,1),.25,metal=1); d=mat('drv',(.24,.10,.035,1),.55,coat=.3,bump=.3,bscale=20); r=col('#a81616',.35)
    for s in (-1,1):
        e=sub(p,(0,.20,.10),(0,s*42,0)); cyl((0,0,0),.055,2.2,d,e); lathe([(.06,-1.08),(.075,-1.08),(.075,-.92),(.06,-.92)],zl,e)
        if s>0: poly([(.12,1.02),(.12,.74),(-.10,.72),(-.34,.52),(-.52,.62),(-.60,.88),(-.52,1.14),(-.34,1.24),(-.10,1.04)],.12,k,e,bev=.035)
        else: box((0,0,.92),(.62,.22,.28),k,e,.05,4)
    S=[(-.66,.70),(-.33,.62),(0,.78),(.33,.62),(.66,.70),(.66,.05),(.46,-.50),(0,-.92),(-.46,-.50),(-.66,.05)]
    poly(S,.22,zl,p,bev=.06,smooth=True); poly([(x*.85,z*.85-.01) for x,z in S],.27,f,p,bev=.05,smooth=True)
    if two:
        for x in (-.17,.17): box((x,-.17,.08),(.15,.12,.66),zl,p,.025,3)
        for z in (-.27,.43): box((0,-.17,z),(.74,.13,.12),zl,p,.025,3)
    else:
        box((0,-.16,-.22),(.62,.10,.30),zl,p,.02,3)
        for x in (-.24,0,.24): box((x,-.16,-.01),(.15,.10,.18),zl,p,.018,3)
        box((0,-.16,.10),(.26,.10,.42),zl,p,.02,3); [box((x,-.16,.36),(.075,.10,.12),zl,p,.012,3) for x in (-.093,0,.093)]; box((0,-.215,-.27),(.15,.03,.20),k if 0 else ink(),p,.05,4); box((0,-.215,.13),(.055,.03,.12),ink(),p,.015,3)
    e=sub(q,(0,-.62,-.66),(0,0,0),.92); pts=[(-.92,.10),(-.5,-.02),(0,-.07),(.5,-.02),(.92,.10),(.92,-.16),(.5,-.28),(0,-.33),(-.5,-.28),(-.92,-.16)]; poly(pts,.09,r,e,bev=.02,smooth=False)
    for s in (-1,1): poly([(s*.78,.16),(s*1.16,.28),(s*1.06,.13),(s*1.16,-.02),(s*.78,-.13)],.06,col('#6d0c0c',.4),e,(0,.10,0),bev=.015)
    hv=poly(star(5,.115,.05),.05,zl,e,(0,-.06,-.19),bev=.012)
    if not two:
        fl=sub(p,(0,.05,.98),(0,0,0),.92)
        for m,sc,y in ((glow('#ff4a05',.9),1,0),(glow('#ffc21a',1.0),.58,-.07)): poly([(0*sc,.50*sc),(.10*sc,.26*sc),(.25*sc,.10*sc),(.23*sc,-.12*sc),(0,-.24*sc),(-.23*sc,-.12*sc),(-.22*sc,.10*sc),(-.10*sc,.16*sc)],.10,m,fl,(0,y,0 if sc==1 else -.07),bev=.04,smooth=True)
def acid(p,q):
    k=mat('box',(.030,.032,.036,1),.38,coat=.5,coat_r=.2); o=glow('#ff4a10',.55); d=mat('pad',(.085,.09,.10,1),.45,coat=.3); c=CHROM(); b=glow('#1f9dff',1.2); box((0,0,0),(1.76,.30,1.76),k,p,.12,7); G=("X..X.",".X..X","X.X.X")
    for z,row in enumerate(G):
        for x,t in enumerate(row): box(((x-2)*.295,-.165,.60-.295*z),(.245,.11,.245),o if t=='X' else d,p,.035,4)
    box((0,-.15,-.52),(1.46,.04,.46),ink(),p,.05,4); pts=[(-.64,-.12),(-.42,.10),(-.20,-.12),(.02,.14),(.24,-.10),(.44,.06),(.64,-.10)]
    for (x0,z0),(x1,z1) in zip(pts,pts[1:]): cyl(((x0+x1)/2,-.19,-.52+(z0+z1)/2),.026,math.hypot(x1-x0,z1-z0),b,p,rot=(0,math.degrees(math.atan2(x1-x0,z1-z0)),0),bev=.005)
    for x,z in pts: ball((x,-.19,-.52+z),.028,b,p)
    e=sub(q,(.62,-.85,-.60),(-10,0,-16),1.0); cyl((0,.04,0),.36,.14,c,e,rot=(90,0,0),bev=.03); cyl((0,-.12,0),.27,.24,k,e,rot=(90,0,0),bev=.05); f=sub(e,(0,-.25,0),(0,40,0)); box((0,0,.13),(.05,.03,.22),o,f,.01,2)
def led(p,q):
    k=mat('box',(.022,.022,.026,1),.35,coat=.6,coat_r=.1); off=mat('off',(.05,.045,.04,1),.4,coat=.4); a=glow('#ff9a0a',1.25); box((0,0,0),(1.86,.26,1.62),k,p,.10,6)
    G=("..X.....","..XX....","..XXX...","..XXXX..","..XXX...","..XX....","..X.....")
    for z,row in enumerate(G):
        for x,t in enumerate(row): ball(((x-3.5)*.212,-.135,(3-z)*.205),.086 if t=='X' else .066,a if t=='X' else off,p,(1,.6,1))
    for s in (-1,1): box((s*.66,.05,-.88),(.14,.22,.18),CHROM(),p,.03,3)
    arcs(sub(q,(.60,-.95,-.10),(0,0,-10),1.0),glow('#ff9a0a',1.0),3,.20,.17,42,.036)
def wall(p,q):
    import colorsys
    def g(t,s=.32): c=[a+(b-a)*t for a,b in zip((1.0,.03,.38),(1.0,.28,.01))]; return mat('w',(*c,1),.25,coat=1,emit=(*c,1),es=s*.55)
    P=[(-.92,.58),(-.66,-.52),(-.40,.18),(-.14,-.52),(.12,.58)]
    for j,((x0,z0),(x1,z1)) in enumerate(zip(P,P[1:])):
        for h in range(6):
            t0,t1=h/6,(h+1)/6; X0,Z0,X1,Z1=x0+(x1-x0)*t0,z0+(z1-z0)*t0,x0+(x1-x0)*t1,z0+(z1-z0)*t1; tube([(X0,0,Z0),((X0+X1)/2,0,(Z0+Z1)/2),(X1,0,Z1)],.125,g((j+t0)/6.5),p); ball((X1,0,Z1),.125,g((j+t0)/6.5),p)
    ball((-.92,0,.58),.125,g(0),p)
    for n,(x,h) in enumerate(((.40,1.12),(.66,.72),(.92,.40))): box((x,0,-.645+h/2),(.19,.24,h),g(.70+.14*n),p,.06,5)
def bg(p,q):
    w=BIELA(); box((0,.02,0),(1.70,.14,1.50),w,p,.10,6); s=mat('neb',rough=.35,coat=.8); nt=s.node_tree; b=nt.nodes['Principled BSDF']; tc=nt.nodes.new('ShaderNodeTexCoord'); se=nt.nodes.new('ShaderNodeSeparateXYZ'); r=nt.nodes.new('ShaderNodeValToRGB'); e=r.color_ramp
    nt.links.new(tc.outputs['Generated'],se.inputs[0]); nt.links.new(se.outputs[2],r.inputs[0]); nt.links.new(r.outputs[0],b.inputs['Base Color']); nt.links.new(r.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=.35
    e.elements[0].color=(1,.42,.03,1); e.elements[1].color=(.10,.02,.45,1); x=e.elements.new(.5); x.color=(.95,.03,.42,1)
    box((0,-.05,0),(1.46,.05,1.26),s,p,.03,4); poly([(-.73,-.62),(-.73,-.30),(-.34,.12),(-.06,-.18),(.24,.16),(.73,-.34),(.73,-.62)],.06,col('#2a0b4f',.4),p,(0,-.09,0),bev=.01); poly([(-.73,-.62),(-.73,-.44),(-.40,-.26),(.05,-.48),(.40,-.28),(.73,-.46),(.73,-.62)],.06,col('#120424',.4),p,(0,-.13,0),bev=.01); ball((.36,-.09,.30),.15,glow('#fff0c8',1.6),p,(1,.4,1))
    e=sub(q,(.60,-.95,-.50),(0,0,-10),.95); 
    for k,(t,m) in enumerate(((-.12,'#ff2d78'),(.16,'#ffb01f'),(-.02,'#8a4dff'))): z=.24-.24*k; box((0,0,z),(.86,.09,.07),w,e,.03,3); cyl((t*2,-.03,z),.105,.16,col(m),e,rot=(90,0,0),bev=.03)
ALL={'strelil':(strelil,(4,-8,-18),.90),'stvoril':(stvoril,(26,0,-38),.86),'editoval':(editoval,(4,-6,-22),.94),'pozeral':(pozeral,(6,-5,-22),.90),'pocuval':(pocuval,(6,-6,-20),.92),'tmgc':(tmgc,(4,-10,-16),.98),
'zine':(zine,(6,-6,-24),1.0),'gtb':(gtb,(6,0,-12),.96),'drift':(drift,(0,0,0),1.0),'uoe':(uoe,(4,0,-12),.96),'uoe2':(lambda p,q:uoe(p,q,True),(4,0,-12),.96),'acid':(acid,(10,-8,-24),.94),'led':(led,(4,-5,-24),.96),'wall':(wall,(2,-6,-16),.98),'bg':(bg,(4,-6,-22),.96)}
DZ={'stvoril':.06,'pozeral':-.12,'pocuval':-.10,'uoe':-.12,'gtb':-.06,'strelil':-.02}
if __name__=='__main__':
    a=sys.argv; res,n,out=int(a[1]),int(a[2]),a[3]
    for k in a[4:] or ALL:
        f,rot,s=ALL[k]; reset(res,res,n,True); studio(); sky(); dz=DZ.get(k,0); P=empty((0,0,dz),rot,s); Q=empty((0,0,dz),tuple(v*.5 for v in rot) if k!='stvoril' else (0,0,0),s); f(P,Q)
        fam=lambda e:[c for c in e.children_recursive if c.type!='EMPTY']; A,B=fam(P),fam(Q); cam((0,-7.2,.5),(0,0,0),92)
        for t,on,off in (('a',A,B),('b',B,A)):
            if not on: continue
            for o in on: o.visible_camera=True
            for o in off: o.visible_camera=False
            render(f'{out}{k}_{t}.png')
