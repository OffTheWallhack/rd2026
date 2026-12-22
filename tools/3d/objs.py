from lib import *
def ink(): return mat('ink',(.01,.01,.013,1),.35,coat=.6,coat_r=.1)
def logoD(par,m,s,loc,rot=(0,0,0),flat=.12):
    e=empty(loc,rot,s); e.scale=(s,s*flat,s); e.parent=par; mesh('D',m,e,Dc); return e
def sprej(p):
    k=LAK(); c=CHROM(); g=GUMA(); w=BIELA()
    lathe([(0,-1),(.36,-1),(.385,-.985),(.39,-.96),(.375,-.94),(.372,-.92),(.372,.42),(.39,.44),(.39,.475),(.372,.49)],k,p)
    lathe([(.39,-1.0),(.40,-.985),(.40,-.955),(.378,-.935)],c,p)
    lathe([(.372,.49),(.35,.56),(.29,.64),(.20,.69),(.17,.70),(.17,.735),(.185,.75),(.17,.765),(.10,.765),(.06,.75),(.0,.75)],c,p)
    cyl((0,0,.86),.115,.2,w,p,r2=.095,bev=.02); cyl((0,0,.77),.05,.06,g,p); cyl((0,-.11,.89),.035,.05,ink(),p,rot=(90,0,0),bev=.004)
    # white band + D on the front
    lathe([(.374,-.62),(.3755,-.62),(.3755,-.56),(.374,-.56)],w,p); lathe([(.374,.26),(.3755,.26),(.3755,.32),(.374,.32)],w,p)
    e=logoD(p,w,.36,(0,-.375,-.13),flat=.14)
def sluchadla(p):
    g=GUMA(); r=LAK(); c=CHROM(); n=NEON(s=3)
    a=[(.78*math.cos(t),0,.10+.86*math.sin(t)) for t in np.linspace(math.radians(-2),math.radians(182),25)]
    tube(a,.055,c,p)
    b=[(.80*math.cos(t),0,.10+.89*math.sin(t)) for t in np.linspace(math.radians(38),math.radians(142),17)]
    o=tube(b,.10,g,p); o.scale=(1,1.7,1)
    for s in (-1,1):
        x=s*.74; cyl((x+s*.03,0,-.15),.36,.17,r,p,rot=(0,90,0),bev=.05); cyl((x+s*.13,0,-.15),.27,.06,ink(),p,rot=(0,90,0),bev=.02)
        tor((x+s*.115,0,-.15),.30,.016,n,p,rot=(0,90,0)); tor((x-s*.13,0,-.15),.24,.115,g,p,rot=(0,90,0))
        box((x+s*.02,0,.20),(.09,.17,.24),g,p,.03)
        e=logoD(p,BIELA(),.19,(x+s*.165,0,-.15),(0,0,90*s),.14)
def skate(p):
    import bmesh
    m=LAK(); gr=mat('grip',(.012,.012,.014,1),.95,bump=.9,bscale=260); wd=mat('w',(.55,.32,.15,1),.5)
    nx,ny=120,24; Lh,Wh=1.15,.29
    def pt(u,v):
        x=u*Lh; r=Wh; hx=Lh-r; w=Wh*math.sqrt(max(0,1-max(0,(abs(x)-hx)/r)**2)); y=v*w
        k=max(0,abs(x)-.72); return x,y,.62*k*k*1.3+.05*k+.16*(v*w/Wh)**2*.35
    for off,mm in ((0,m),(.017,wd),(.034,gr)):
        bm=bmesh.new(); th=.017
        G=[[[bm.verts.new((pt(-1+2*i/nx,-1+2*j/ny)[0],pt(-1+2*i/nx,-1+2*j/ny)[1],pt(-1+2*i/nx,-1+2*j/ny)[2]+off+th*t)) for j in range(ny+1)] for i in range(nx+1)] for t in (0,1)]
        for i in range(nx):
            for j in range(ny):
                a,b=G; bm.faces.new((a[i][j],a[i][j+1],a[i+1][j+1],a[i+1][j])); bm.faces.new((b[i][j],b[i+1][j],b[i+1][j+1],b[i][j+1]))
            for j,fl in ((0,0),(ny,1)):
                q=(G[0][i][j],G[0][i+1][j],G[1][i+1][j],G[1][i][j]); bm.faces.new(q[::-1] if fl else q)
        bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.0004)
        me=bpy.data.meshes.new('d'); bm.to_mesh(me); me.materials.append(mm); me.shade_smooth(); o=link(bpy.data.objects.new('d',me),p); e=o.modifiers.new('e','EDGE_SPLIT'); e.split_angle=.7
    c=CHROM(); w=BIELA()
    for s in (-1,1):
        x=s*.62; box((x,0,-.02),(.2,.13,.05),c,p,.015); box((x,0,-.085),(.09,.1,.11),c,p,.02); cyl((x,0,-.13),.024,.52,c,p,rot=(90,0,0)); 
        for q in (-1,1): cyl((x,q*.235,-.13),.095,.11,w,p,rot=(90,0,0),bev=.03); cyl((x,q*.292,-.13),.035,.01,c,p,rot=(90,0,0))
    # logo on the bottom, facing down
    e=empty((0,0,-.004),(0,0,0),.21); e.parent=p; e.scale=(.23,.03,.23); e.rotation_euler=(math.radians(90),0,math.radians(90)); mesh('D',w,e,Dc)
def vysielacka(p):
    g=GUMA(); r=LAK(); c=CHROM(); w=BIELA(); i=ink()
    box((0,0,-.3),(.62,.32,1.3),g,p,.07,5); box((0,-.155,-.62),(.5,.05,.56),i,p,.04)
    for k in range(6): box((0,-.185,-.42-.075*k),(.36,.02,.028),g,p,.008)
    box((0,-.165,.08),(.44,.03,.24),i,p,.02); box((0,-.182,.08),(.38,.006,.18),NEON((1,0,0,1),1.0),p,.004)
    for x in (-.12,0,.12): box((x,-.17,-.17),(.09,.05,.06),w if x else r,p,.015)
    lathe([(0,0),(.085,0),(.085,.10),(.055,.16),(.05,.7),(.06,.86),(.045,.9),(0,.9)],g,p,(-.19,0,.34)); cyl((.13,0,.40),.075,.13,r,p); cyl((.13,0,.47),.03,.03,w,p)
    box((-.33,0,-.02),(.05,.17,.36),r,p,.02); box((0,.2,-.2),(.2,.06,.7),c,p,.02)
def koleso(p):
    g=mat('pneu',(.012,.012,.013,1),.75,bump=.15,bscale=90); c=CHROM(); r=LAK()
    lathe([(.60,-.26),(.72,-.30),(.90,-.27),(.965,-.2),(.98,-.1),(.98,.1),(.965,.2),(.90,.27),(.72,.30),(.60,.26)],g,p,rot=(90,0,0))
    n=56
    for i in range(n):
        a=2*math.pi*i/n
        for s in (-1,1):
            b=box((.985*math.cos(a),s*.11,.985*math.sin(a)),(.035,.15,.062),g,p,.006,1); b.rotation_euler=(0,-a,math.radians(0)); 
    lathe([(.60,-.27),(.635,-.285),(.64,-.26),(.60,-.22),(.56,-.05),(.56,.27)],r,p,rot=(90,0,0))
    for i in range(6):
        a=math.pi*2*i/6; q=empty((0,-.17,0),(0,0,0)); q.rotation_euler=(0,a,0); q.parent=p
        for t in (-7,7): box((.33+0,0,.33*math.tan(math.radians(t))),(.52,.07,.085),r,q,.02,rot=(-0,-t,0))
    cyl((0,-.2,0),.15,.12,r,p,rot=(90,0,0),bev=.03); cyl((0,-.265,0),.09,.03,c,p,rot=(90,0,0))
    for i in range(5): a=2*math.pi*i/5; cyl((.115*math.cos(a),-.262,.115*math.sin(a)),.017,.03,c,p,rot=(90,0,0),v=6,bev=.003)
    cyl((0,.02,0),.42,.03,mat('disk',(.4,.4,.42,1),.25,metal=1),p,rot=(90,0,0))
def telefon(p):
    c=CHROM(); i=ink(); r=LAK()
    box((0,0,0),(.98,.11,1.98),c,p,.05,6); 
    def rr(w,h,rad,y,m,x=0,z=0):
        cu=bpy.data.curves.new('s','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=.004
        pts=[(sx*(w/2-rad)+rad*math.cos(a),sz*(h/2-rad)+rad*math.sin(a)) for sx,sz,a0 in ((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)) for a in np.radians(np.linspace(a0,a0+90,14))]
        s=cu.splines.new('POLY'); s.points.add(len(pts)-1)
        for q,t in zip(s.points,pts): q.co=(*t,0,1)
        s.use_cyclic_u=True; cu.materials.append(m); o=link(bpy.data.objects.new('s',cu),p); o.location=(x,y,z); o.rotation_euler=(math.pi/2,0,0); return o
    rr(.93,1.93,.13,-.054,i); rr(.22,.055,.027,-.064,GUMA(),0,.86)
    # chat bubbles: AI on the phone
    w=mat('bub',(.93,.93,.94,1),.35,emit=(1,1,1,1),es=.25); d=mat('bub2',(.16,.16,.18,1),.35)
    for z,x,ww,hh,m in ((.60,-.12,.58,.17,d),(.36,.16,.50,.17,w),(-.42,-.10,.62,.17,d),(-.72,0,.8,.14,d)): o=rr(ww,hh,.07,-.085,m,x,z); o.data.extrude=.022; o.data.bevel_depth=.006
    e=logoD(p,r,.24,(-.0,-.12,-.03),flat=.5); mesh('Dl',NEON(s=3),e,Dc)
    box((.50,0,.35),(.03,.05,.3),c,p,.01)
def gamepad(p):
    g=GUMA(); r=LAK(); w=BIELA(); i=ink()
    mb=bpy.data.metaballs.new('m'); mb.resolution=.03; mb.render_resolution=.025; o=link(bpy.data.objects.new('m',mb)); 
    def el(x,z,a,b,c,rot=0):
        e=mb.elements.new(type='ELLIPSOID'); e.co=(x,0,z); e.size_x,e.size_y,e.size_z=a,b,c; e.radius=1.35; from mathutils import Quaternion; e.rotation=Quaternion((0,1,0),math.radians(rot))
    el(0,.12,.62,.17,.30); el(-.5,.10,.36,.19,.32); el(.5,.10,.36,.19,.32); el(-.70,-.28,.20,.17,.42,14); el(.70,-.28,.20,.17,.42,-14); el(-.62,-.05,.26,.18,.36,10); el(.62,-.05,.26,.18,.36,-10)
    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o)
    print('pad',np.array([v.co[:] for v in me.vertices]).min(0),np.array([v.co[:] for v in me.vertices]).max(0))
    me.materials.clear(); me.materials.append(r); me.shade_smooth(); b=link(bpy.data.objects.new('pad',me),p); s=b.modifiers.new('s','SMOOTH'); s.iterations=12
    Y=np.array([v.co[1] for v in me.vertices]).min()
    for x,z in ((-.25,-.12),(.25,-.12)): cyl((x,Y+.02,z),.15,.08,i,p,rot=(90,0,0)); cyl((x,Y-.05,z),.06,.12,g,p,rot=(90,0,0)); cyl((x,Y-.12,z),.115,.05,g,p,rot=(90,0,0),bev=.022)
    for a,bb in ((.27,.09),(.09,.27)): box((-.55,Y+.02,.10),(a,.10,bb),i,p,.02)
    for x,z in ((0,.11),(0,-.11),(.11,0),(-.11,0)): cyl((.55+x,Y+.02,.10+z),.052,.10,w,p,rot=(90,0,0),bev=.02)
    e=logoD(p,w,.115,(0,Y-.0,.16),flat=.5)
    for s in (-1,1): box((s*.50,.02,.30),(.36,.16,.10),i,p,.04)
def fixka(p):
    r=LAK(); w=BIELA(); g=GUMA(); c=CHROM()
    lathe([(0,-1.0),(.15,-1.0),(.17,-.98),(.17,.32),(.165,.34)],w,p); lathe([(.172,-.72),(.174,-.72),(.174,.12),(.172,.12)],r,p)
    lathe([(.165,.34),(.165,.40),(.135,.46),(.12,.62),(.10,.64),(0,.64)],g,p); box((0,0,.71),(.15,.09,.2),mat('hrot',(.55,.003,.003,1),.8,bump=.4,bscale=140),p,.03,4,rot=(0,28,0))
    lathe([(0,0),(.17,0),(.19,.02),(.19,.52),(.175,.54),(.16,.54),(.16,.1),(0,.1)],r,p,(.46,0,-.98)); 
    e=logoD(p,w,.22,(0,-.172,-.3),flat=.14)
ALL=dict(sprej=(sprej,(8,-10,14),1),sluchadla=(sluchadla,(8,0,-32),1.05),skate=(skate,(-62,-38,-8),1.0),vysielacka=(vysielacka,(6,8,28),.98),koleso=(koleso,(0,0,-38),.98),telefon=(telefon,(4,-10,-30),1),gamepad=(gamepad,(-16,10,-16),1.12),fixka=(fixka,(4,22,16),1.12))
if __name__=='__main__':
    a=sys.argv; res,n,out=int(a[1]),int(a[2]),a[3]; names=a[4:] or list(ALL)
    for k in names:
        reset(res,res,n,True); studio(); sky(); f,rot,s=ALL[k]; e=empty((0,0,-.22 if k=='vysielacka' else 0),rot,s); f(e); cam((0,-7.2,.5),(0,0,0),100); render(f'{out}{k}.png')
