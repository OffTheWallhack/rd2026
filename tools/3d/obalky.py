# obalky.py width samples out/ [slugs] : article pictures. Every picture is one small 3D scene rendered as two layers:
#   <slug>_b.png  wall and floor (with the shadows and reflections of the things)      <slug>_f.png  the things alone, transparent
# The layers are 15.6 % larger than the final picture, so things may stick out of the frame. Then run obalky_web.py.
from nove import *
FONT=os.path.join(R,'BigShoulders-Black.ttf')
ALL['fixka']=(lambda p,q:objs.fixka(p),(4,22,16),1.12)
def _go(name,part,loc,s,rot):
    f,r0,s0=ALL[name]; r=rot or r0; P=empty(loc,r,s*s0); Q=empty(loc,tuple(v*.5 for v in r) if rot is None and name not in('sprej','skate','darcek','kocka','gamepad') else (0,0,0),s*s0); f(P,Q)
    for e in ((Q,) if part=='a' else (P,) if part=='b' else ()):
        for c in list(e.children_recursive): bpy.data.objects.remove(c,do_unlink=True)
def T(name,x,y,z,s=1,rot=None): _go(name,'a',(x,y,z),s,rot)          # the thing
def TD(name,x,y,z,s=1,rot=None): _go(name,'ab',(x,y,z),s,rot)        # the thing with its companion
def DD(name,x,y,z,s=1,rot=None): _go(name,'b',(x,y,z),s,rot)         # companion alone
G=lambda x,y,z,rot=(0,0,0),s=1: empty((x,y,z),rot,s)
def napis(par,t,h,m,d=.28,loc=(0,0,0)):
    cu=bpy.data.curves.new('t','FONT'); cu.body=t; cu.size=h/.8; cu.extrude=d/2; cu.bevel_depth=.035; cu.bevel_resolution=4; cu.align_x='CENTER'; cu.space_character=1.12; cu.font=bpy.data.fonts.load(FONT,check_existing=True); cu.materials.append(m); o=link(bpy.data.objects.new('t',cu),par); o.rotation_euler=(math.pi/2,0,0); o.location=(loc[0],loc[1],loc[2]-h/2)
def strom(p):
    g=mat('ihl',(.018,.018,.022,1),.5,coat=.5); w=BIELA(); r=LAK(); c=CHROM()
    cyl((0,0,.18),.13,.36,mat('kmen',(.10,.03,.02,1),.7),p)
    for z,R0,h in ((.34,.98,.86),(.86,.80,.78),(1.34,.60,.70),(1.78,.40,.62)):
        o=lathe([(0,z+h),(.03,z+h-.02),(R0,z+.05),(R0-.03,z),(0,z+.10)],g,p,n=9); o.data.shade_flat() if hasattr(o,'data') and hasattr(o.data,'shade_flat') else None
        for k in range(6): a=k*math.pi/3+z*3; ball((R0*.88*math.cos(a),R0*.88*math.sin(a),z+.04),.075,(r,w,c)[k%3],p)
    a=np.linspace(math.pi/2,math.pi/2+2*math.pi,11)[:-1]; poly([((.26 if k%2==0 else .115)*math.cos(t),(.26 if k%2==0 else .115)*math.sin(t)) for k,t in enumerate(a)],.10,w,p,(0,0,2.52),bev=.03)
def prepinac(p,on=False):
    L=1.7;H=.86; poly(rrect(L,H,H/2-.001,24),.30,LAK() if on else mat('off',(.07,.07,.08,1),.35,coat=.8),p,bev=.07); poly(rrect(L-.2,H-.2,(H-.2)/2-.001,24),.06,mat('vnutro',(.02,.02,.025,1) if not on else (.45,.002,.002,1),.5),p,(0,-.15,0),bev=.02); cyl(((.42 if on else -.42),-.20,0),.33,.24,BIELA(),p,rot=(90,0,0),bev=.05)
def papier(p,x=False):
    w=BIELA(); l=mat('riad',(.32,.32,.35,1),.6); r=LAK()
    for k in range(5): box((.05*k-.1,.10*k,-.03*k),(1.28,.035,1.70),w,p,.014,3,rot=(0,2.2*k-3,0))
    e=sub(p,(-.1,-.03,0),(0,-3,0))
    for k,wd in enumerate((.62,.94,.86,.94,.70,.90)): box((-.47+wd/2,-.02,.56-.19*k),(wd,.02,.055),r if k==0 else l,e,.01)
    if x:
        for a in (45,-45): box((0,-.12,-.05),(1.5,.12,.26),r,e,.05,4,rot=(0,a,0))
def minca(p,loc,rot,s=1):
    e=sub(p,loc,rot,s); cyl((0,0,0),.42,.10,CHROM(),e,rot=(90,0,0),bev=.03); cyl((0,-.035,0),.34,.06,LAK(),e,rot=(90,0,0),bev=.015); napis(e,'€',.54,BIELA(),.05,(0,-.07,0))
def stupne(p):
    for k,m in enumerate((mat('st1',(.10,.10,.115,1),.3,coat=.6),mat('st2',(.10,.10,.115,1),.3,coat=.6),LAK())): h=.42+.40*k; box((-1.35+1.15*k,0,h/2),(1.12,1.1,h),m,p,.05,5)
def mesto(p):
    d=mat('dom',(.03,.03,.037,1),.3,coat=.7); o1=mat('ok1',(1,.75,.5,1),.5,emit=(1,.62,.32,1),es=2.4); o2=mat('ok2',(1,.05,.04,1),.5,emit=(1,.03,.02,1),es=2.2); rng=np.random.RandomState(4)
    for x,y,wd,h in ((-2.5,.0,.8,1.7),(-1.75,-.15,.62,2.5),(-1.0,.05,.78,1.95),(-.2,-.05,.70,2.85),(.62,.05,.82,2.1),(1.42,-.1,.62,2.6),(2.2,.0,.86,1.8),(2.95,-.05,.6,2.3)):
        box((x,y,h/2),(wd,.6,h),d,p,.03,3); nx=int(wd/.17); nz=int(h/.2)
        for i in range(nx):
            for j in range(1,nz-0):
                if rng.rand()<.55: box((x-wd/2+(i+.5)*wd/nx,y-.305,j*h/nz),(.075,.02,.095),o2 if rng.rand()<.22 else o1,p,.004,1)
def kruh_hviezd(p,R0=1.35):
    w=mat('hv',(1,1,1,1),.35,emit=(1,1,1,1),es=.55); a=np.linspace(math.pi/2,math.pi/2+2*math.pi,11)[:-1]
    for k in range(12): t=k*math.pi/6; poly([((.15 if j%2==0 else .062)*math.cos(q),(.15 if j%2==0 else .062)*math.sin(q)) for j,q in enumerate(a)],.06,w,p,(R0*math.cos(t),0,R0*math.sin(t)),bev=.015)
def znacka(p,t):
    cyl((0,0,0),.86,.12,LAK(),p,rot=(90,0,0),bev=.03,v=128); cyl((0,-.05,0),.66,.08,BIELA(),p,rot=(90,0,0),bev=.015,v=128); napis(p,t,.74,ink(),.05,(0,-.10,0)); cyl((0,.10,-1.2),.06,1.6,CHROM(),p)
def listy(p):
    for k,m in enumerate((mat('l1',(.10,.10,.115,1),.3,coat=.6),LAK(),BIELA())): box((.16*k,-.18*k,.40*k),(1.7,1.7,.05),m,p,.03,3,rot=(0,0,45))
def bub(x,y,z,w,h,m,dots=None,lines=None,tail=1,rot=(0,0,0)): bubble(G(x,y,z,rot),w,h,.30,m,dots,tail,lines)
def noty(x,y,z,m,s=1,rot=(0,0,0)): nota(G(x,y,z,rot,s),m)
def srd(x,y,z,s=1,rot=(0,0,0)): srdce(G(x,y,z,rot,s),LAK(),1.0)
def vlna(x,y,z,s=1,hs=(.26,.52,.86,.60,1.02,.44,.72,.30),rot=(0,0,0)): bars(G(x,y,z,rot,s),hs,LAK(),BIELA(),.10,.19)
def hviezdy(n=26):
    r=np.random.RandomState(7); m=NEON(s=5)
    for k in range(n): ball((r.uniform(-3.6,3.6),.35,r.uniform(.5,3.3)),r.uniform(.008,.022),m,None)
def eur(p,m,loc=(0,0,0),s=1):   # znak eura z oblúka a dvoch priečok, čitateľnejší než z písma
    e=sub(p,loc,(0,0,0),s); a=np.radians(np.linspace(48,312,25)); poly([(.30*math.cos(t),.34*math.sin(t)) for t in a]+[(.195*math.cos(t),.235*math.sin(t)) for t in a[::-1]],.07,m,e,(.04,0,0),bev=.014)
    for z in (.055,-.055): box((-.115,-.004,z),(.42,.066,.058),m,e,.012,3)
def trezor(p,uhol=-118):   # otvorený trezor, dvere vpravo
    k=mat('oc',(.03,.03,.036,1),.32,coat=.7); r=LAK(); c=CHROM(); W=H=2.05; D_=1.25; t=.20
    for x in (-1,1): box((x*(W/2-t/2),0,0),(t,D_,H),k,p,.05,5); box((0,0,x*(H/2-t/2)),(W,D_,t),k,p,.05,5); box((x*(W/2-.13),-D_/2-.005,0),(.15,.07,H-.12),r,p,.025,4); box((0,-D_/2-.005,x*(H/2-.13)),(W-.12,.07,.15),r,p,.025,4); box((x*.75,0,-H/2-.06),(.32,.9,.16),ink(),p,.03); cyl((W/2+.03,-D_/2-.02,x*.7),.06,.34,c,p,bev=.02)
    box((0,D_/2-.06,0),(W-.1,.10,H-.1),mat('vn',(.055,.008,.008,1),.55),p,.02); box((0,.05,.02),(W-2*t+.02,D_-.35,.045),c,p,.012)
    h=sub(p,(W/2-.02,-D_/2-.04,0),(0,0,uhol)); box((-W/2,-.10,0),(W-.06,.22,H-.06),k,h,.06,6); box((-W/2,.035,0),(W-.42,.10,H-.42),r,h,.05,5)
    for z in (-.62,0,.62): cyl((-W-.01,-.08,z),.062,.22,c,h,rot=(0,90,0),bev=.02)
    e=sub(h,(-W/2,.12,0),(0,0,180)); cyl((0,0,0),.20,.16,c,e,rot=(90,0,0),bev=.04); tor((0,-.12,0),.46,.048,c,e,rot=(90,0,0)); cyl((0,-.14,0),.13,.10,BIELA(),e,rot=(90,0,0),bev=.03); logoD(e,r,.075,(0,-.20,0),flat=.3)
    for a in range(0,360,72): box((.25,0,0),(.44,.06,.07),c,sub(e,(0,-.12,0),(0,a,0)),.02)
def figurka(p,m): lathe([(0,0),(.36,0),(.385,.03),(.385,.10),(.35,.15),(.30,.18),(.235,.30),(.175,.52),(.15,.72),(.165,.76),(.235,.80),(.235,.84),(.15,.88),(0,.90)],m,p); ball((0,0,1.08),.255,m,p)
def rad_na_banku():   # figúrky v rade pred trezorom, v ktorom ostala jedna minca
    trezor(G(.86,-.50,1.10,(0,0,-19),.96)); e=G(.64,-.70,.56,(0,0,-8),.86); cyl((0,0,0),.42,.10,CHROM(),e,rot=(90,0,0),bev=.03); cyl((0,-.035,0),.345,.06,LAK(),e,rot=(90,0,0),bev=.015); eur(e,BIELA(),(-.01,-.075,0),.74)
    area((.55,-.75,1.75),(.8,-.2,.3),.5,16,(1,.10,.07)); area((.30,-1.9,1.3),(.66,-.6,.5),.35,9,(1,.93,.88))
    for x,y,s,m in ((-.66,-1.30,.88,LAK()),(-1.32,-1.50,.92,BIELA()),(-2.02,-1.74,.96,BIELA()),(-2.76,-2.0,1.0,BIELA()),(-3.55,-2.28,1.04,BIELA())): figurka(G(x,y,0,s=s),m)
# mood: b concrete, t dark, s light, c red wall ------------------------------------------------------------------------------------------------
SC={'event-hub-appka-na-vlastnu-robotu':('t',lambda:(T('telefon',.05,-1.15,1.42,1.5,(2,-5,-14)),T('dokument',-1.72,-.65,1.42,.92,(4,-8,20)),T('vysielacka',1.80,-.75,1.10,.98,(4,8,-26)),bub(-1.05,-1.75,.52,.62,.42,BIELA(),LAK(),None,1,(0,0,8)))),
'zabi-chaos-zachranis-usage':('c',lambda:(T('bateria',-1.0,-1.0,1.36,1.42,(6,0,-14)),T('dokument',1.18,-.9,1.34,1.22,(4,-6,-22)))),
'pariz-tri-ai':('b',lambda:(T('robot',-1.72,-.7,.98,.98,(2,0,22)),T('robot',0,-1.25,.92,.94,(2,0,-4)),T('robot',1.72,-.7,.98,.98,(2,0,-30)),bub(.0,-.75,2.42,1.55,.86,LAK(),BIELA(),None,1,(0,0,-4)))),
'wef-future-of-jobs-2027':('s',lambda:(stupne(G(.95,-.25,0)),T('kufrik',-1.35,-1.05,1.0,1.18,(8,-4,18)))),

'muse-rozhovory-reklamy':('b',lambda:(bub(-1.35,-.9,1.78,1.75,1.12,LAK(),BIELA(),None,1,(0,0,10)),T('megafon',1.02,-1.15,1.25,1.42),bub(-.05,-1.75,.62,.74,.48,BIELA(),LAK(),None,1,(0,0,-8)))),
'1-iphone-0-pocitacov-tim-botov':('t',lambda:(T('telefon',0,-1.1,1.42,1.5,(2,-5,-16)),T('robot',-1.92,-.55,.66,.62,(2,0,18)),T('robot',-1.12,-1.75,.50,.48,(2,0,6)),T('robot',1.28,-1.75,.50,.48,(2,0,-22)),T('robot',2.02,-.55,.66,.62,(2,0,-34)))),
'ai-agenti-svadba-dcera':('b',lambda:(T('robot',-1.12,-.8,1.12,1.08,(2,0,24)),T('robot',1.12,-.8,1.12,1.08,(2,0,-28)),srd(0,-.75,2.45,1.0,(0,0,-4)),T('robot',.02,-1.75,.46,.44,(2,0,-4)))),
'ai-hracky-pod-stromcek':('b',lambda:(strom(G(-1.2,-.35,0)),T('darcek',.95,-1.0,.92,1.05),T('robot',.92,-.95,2.18,.50,(2,0,-16)),T('darcek',-.55,-1.75,.42,.46,(24,-4,-14)))),
'chatgpt-hlas-zivy-obraz':('t',lambda:(T('oko',-.95,-.9,1.34,1.36),T('mikrofon',1.5,-1.0,1.28,1.16),vlna(.42,-1.5,.70,.78))),
'ai-hra-za-par-mesiacov':('t',lambda:(mesto(G(0,-.1,0)),TD('gamepad',0,-1.9,1.02,1.18))),
'muse-video-2-ai-video-so-zvukom':('b',lambda:(TD('klapka',-.55,-.95,1.30,1.42),vlna(1.95,-.9,1.05,1.05))),
'vypni-ai-zhrnutia-vo-vyhladavani':('b',lambda:(T('okno',-.55,-.7,1.52,1.45),prepinac(G(1.05,-1.75,.68,(0,0,-14),.92)))),
'lyria-4-pesnicka-z-pohmkania':('c',lambda:(T('mikrofon',-1.0,-1.0,1.32,1.36),noty(.62,-.8,1.38,BIELA(),1.15,(0,0,-10)),noty(1.75,-.6,2.18,ink(),.82,(0,8,-14)),vlna(1.35,-1.5,.52,.62))),
'claude-certified-developer':('s',lambda:(stupne(G(-.1,-.6,0)),T('medaila',.98,-.75,1.98,.98))),
'ai-dokazy-kto-skontroluje':('b',lambda:(papier(G(-1.15,-.75,1.22,(0,0,16),1.12)),T('kocka',1.25,-1.0,1.18,1.12),DD('lupa',-.95,-1.35,1.15,1.05))),
'ai-vsimla-mozgovu-prihodu':('t',lambda:(T('telefon',-1.25,-.85,1.36,1.28),TD('majak',.98,-1.1,1.08,1.18))),
'je-obrazok-z-ai':('b',lambda:(TD('lupa',-.45,-.95,1.36,1.55),T('robot',1.72,-.35,1.30,.96,(2,0,-34)))),
'gemini-prepis-nahravok':('b',lambda:(T('mikrofon',-1.78,-.95,1.30,1.20),vlna(-.30,-1.0,1.28,1.02),bub(1.55,-.95,1.52,1.62,1.26,BIELA(),None,ink(),1,(0,0,-10)))),
'canva-cora-ai-dizajner':('b',lambda:(T('okno',.55,-.55,1.56,1.38),T('sprej',-1.62,-1.15,1.02,1.12),T('fixka',2.05,-1.5,.72,.62))),
'ai-nasla-trpaslicu-planetu':('t',lambda:(TD('planeta',.72,-.75,1.62,1.36),T('robot',-1.72,-1.2,.86,.84,(2,0,20)),hviezdy())),
'nano-banana-3-vrstvy':('s',lambda:(TD('banan',-.1,-1.0,1.22,1.42),)),
'meta-muse-agent-v-eu':('b',lambda:(kruh_hviezd(G(-.75,.2,1.62)),T('robot',-.75,-.9,1.20,1.18,(4,-6,-14)),T('kufrik',1.38,-1.2,.86,.96))),
'youtube-ai-hudba-bez-vyplat':('c',lambda:(T('kazeta',-.65,-.95,1.40,1.45),*[minca(G(0,0,0),l,r,s) for l,r,s in (((1.55,-1.2,.44),(0,0,-18),1.0),((2.15,-.7,1.25),(14,20,30),.86),((1.35,-.9,2.05),(-18,-12,-30),.74))])),
'zivy-preklad-do-sluchadiel':('b',lambda:(T('sluchadla',0,-1.0,1.40,1.46,(6,0,-10)),bub(-1.92,-.6,1.95,1.20,.80,LAK(),BIELA(),None,1,(0,0,16)),bub(1.95,-.6,1.95,1.20,.80,BIELA(),LAK(),None,-1,(0,0,-16)))),
'ai-sifrovanie-buducnost':('t',lambda:(T('zamok',-.62,-1.0,1.14,1.34),TD('cip',1.52,-.6,1.45,.98))),
'chatgpt-dots-asistent':('c',lambda:(bub(.62,-.8,1.62,2.30,1.44,BIELA(),LAK(),None,-1,(0,0,-8)),T('telefon',-1.62,-1.25,1.10,1.04,(4,-6,8)))),
'unity-spark-hra-z-vety':('b',lambda:(TD('kocka',.86,-1.0,1.24,1.26),bub(-1.32,-.85,1.72,1.72,1.16,BIELA(),None,ink(),1,(0,0,12)))),
'ask-family-link-ai-pre-rodicov':('b',lambda:(TD('domcek',-.78,-.75,1.16,1.34),T('telefon',1.42,-1.3,1.02,.98,(4,-6,-24)),T('zamok',.62,-1.95,.46,.50))),
'anthropic-rychlostny-limit-ai':('b',lambda:(T('semafor',-1.10,-.85,1.38,1.42),znacka(G(.98,-.9,1.72,(0,0,-12)),'AI'),kuzel(G(1.95,-1.6,.44,(0,0,14),.95),LAK(),BIELA()))),
'google-historia-bez-treningu-ai':('b',lambda:(T('okno',.42,-.6,1.56,1.42,(4,6,-14)),TD('zamok',-1.38,-1.5,.90,.98,(6,-6,20)))),
'ex-gamer':('t',lambda:(T('gamepad',-.62,-1.2,1.24,1.44),T('sluchadla',1.52,-.8,1.18,1.12))),
'rodinny-hub':('b',lambda:(T('domcek',0,-.8,1.22,1.50),srd(-1.86,-1.0,1.52,.80,(0,0,14)),srd(1.98,-.9,2.18,.62,(0,0,-16)),bub(1.95,-1.3,.92,.92,.62,BIELA(),LAK(),None,-1,(0,0,-12)))),
'ai-je-odteraz-si':('s',lambda:(napis(G(.72,-1.05,1.16,(0,0,-10)),'SI',2.28,LAK(),.56),napis(G(-1.55,-.75,.76,(0,-13,14)),'AI',1.35,ink(),.38))),
'co-ai-nikdy-nedavat':('c',lambda:(papier(G(-.82,-.75,1.30,(0,0,12),1.22),False),T('zamok',1.30,-1.35,.98,1.08))),
'prvych-30-minut-s-ai':('b',lambda:(T('stopky',-.72,-1.0,1.36,1.44),T('robot',1.52,-.9,1.04,1.02,(4,-4,-26)))),
'hacknuta-banka-vsetci-vyberu-peniaze':('t',rad_na_banku),
'ai-remixovanie-hier':('t',lambda:(TD('stit',-.80,-.95,1.28,1.32),T('kocka',1.50,-1.1,1.00,.98))),
}
def scena(slug,w,n,out):
    mood,f=SC[slug]; W0,H0=round(w*1.15625),round(w*1.15625*.5625); reset(W0,H0,n,True); wa,fl=wall_floor(); wa.location.x=(sum(map(ord,slug))%9-4)*.62
    k={'b':1,'t':.42,'s':.95,'c':.95}[mood]
    if mood in 'sc':
        cw=(.80,.795,.785,1) if mood=='s' else (.62,.004,.004,1); m=texmat('w2','tex/wall.webp','tex/wall_h.webp',.55,.04,.75); nt=m.node_tree; b=nt.nodes['Principled BSDF']; lk=b.inputs['Base Color'].links[0]; src=lk.from_socket
        mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=.55 if mood=='s' else .8; gn=nt.nodes.new('ShaderNodeBrightContrast'); gn.inputs[1].default_value=.38 if mood=='s' else .25; nt.links.new(src,gn.inputs[0]); mx.inputs[6].default_value=cw; nt.links.new(gn.outputs[0],mx.inputs[7]); nt.links.new(mx.outputs[2],b.inputs['Base Color']); wa.data.materials.clear(); wa.data.materials.append(m)
        if mood=='s': fl.data.materials.clear(); fl.data.materials.append(mat('fl2',(.62,.615,.60,1),.22,coat=.4,coat_r=.12))
    env={wa,fl}; f(); things=[o for o in bpy.data.objects if o not in env and o.type not in('EMPTY','LIGHT','CAMERA')]
    cam((0,-11,1.75),(0,0,1.30),53*1/1.0,f=3.2,focus=10.1); c=bpy.context.scene.camera.data; c.lens=36*10.1/(6.0*1.15625)
    area((-4.6,-6,5.4),(0,-.6,1.2),2.4,760*k,(1,.96,.92)); area((5.4,-3.2,3.0),(.6,-.6,1),.7,330*(1 if mood!='t' else .9),(.84,.91,1),sy=4); area((.3,-1.2,6.0),(0,-.4,1.4),5,170*(1 if mood!='t' else 1.5),sy=.5)
    if mood=='t': area((-4.4,.0,.9),(0,-.8,1.2),.5,260,(1,.05,.04),sy=3.4)
    for t in 'bf':
        for o in things: o.visible_camera=(t=='f')
        for o in env: o.visible_camera=(t=='b')
        render(f'{out}{slug}_{t}.png')
if __name__=='__main__':
    a=sys.argv
    for s in a[4:] or list(SC):
        if '=' in s:                                   # slug=vec+doplnok:nalada, e.g. novy-clanok=robot+mikrofon:t
            s,v=s.split('=',1); v,_,md=v.partition(':'); n=v.split('+')
            SC[s]=(md or 'b',lambda n=n:(T(n[0],-.72 if n[1:] else 0,-1.0,1.36,1.42),*((TD(n[1],1.46,-.9,1.14,1.02),) if n[1:] else ())))
        scena(s,int(a[1]),int(a[2]),a[3])
    print('OBALKYDONE',flush=True)
