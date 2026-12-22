# layers.py mode pct samples out : the hero scene rendered as separate transparent layers (same camera, so they fit together exactly)
from lib import *
import objs
mode,pct,n,out=sys.argv[1],float(sys.argv[2]),int(sys.argv[3]),sys.argv[4]; only=sys.argv[5].split(',') if len(sys.argv)>5 else None
W0,H0={'tall':(1000,2160),'wide':(2000,1125)}[mode]
reset(round(W0*pct),round(H0*pct),n,True); wa,fl=wall_floor(); G={'stena':[wa],'zem':[fl]}
def grp(k,f):
    a=set(bpy.data.objects); f(); G.setdefault(k,[]).extend([o for o in bpy.data.objects if o not in a and o.type!='EMPTY'])
def put(fn,loc,rot,s): e=empty(loc,rot,s); fn(e)
def robo(loc,hh,rz=0):
    m=bpy.data.materials.new('robo'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; t=img(nt,'robo.webp')
    nt.links.new(t.outputs[0],b.inputs['Base Color']); nt.links.new(t.outputs[1],b.inputs['Alpha']); b.inputs['Roughness'].default_value=1; b.inputs['Specular IOR Level'].default_value=0
    nt.links.new(t.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=.36
    bpy.ops.mesh.primitive_plane_add(size=1); o=bpy.context.object; o.scale=(hh*373/1288,hh,1); o.rotation_euler=(math.pi/2,0,math.radians(rz)); o.location=(loc[0],loc[1],hh/2-.015); o.data.materials.append(m)
PS=POSUN()
if mode=='tall':
    grp('logo',lambda:word(LAK(),NEON(s=5),PS,empty((0,.05,3.0),(0,0,-6),.80)))
    grp('robo',lambda:robo((-.02,-2.9),2.2,-3))
    grp('zadne',lambda:(put(objs.skate,(1.35,.05,.86),(-78,-78,0),.80),put(objs.koleso,(-1.16,.02,.60),(-10,0,-16),.60)))
    grp('veci',lambda:(put(objs.sprej,(-.98,-2.5,.44),(0,0,16),.44),put(objs.sluchadla,(.92,-2.7,.30),(-60,0,-24),.38)))
    cam((-.5,-10.6,1.25),(.0,0,1.42),43,f=5.6,focus=9.2)
else:
    grp('logo',lambda:word(LAK(),NEON(s=5),PS,empty((-.62,-.35,1.17),(0,0,-7))))
    grp('robo',lambda:robo((2.18,-2.35),2.14,-6))
    grp('zadne',lambda:(put(objs.skate,(2.10,.05,1.02),(-78,-104,0),.95),put(objs.koleso,(4.10,.0,.70),(-10,0,-22),.70)))
    grp('veci',lambda:(put(objs.sprej,(1.12,-2.0,.165),(90,0,62),.42),put(objs.sluchadla,(3.02,-1.7,.33),(-60,0,-30),.40)))
    cam((-.5,-9.4,.72),(.42,0,1.42),39,f=5.6,focus=8.4)
area((-4.8,-5,5.2),(0,0,1.2),2.2,640,(1,.96,.92)); area((5.6,-2.4,3.0),(1,0,1),.7,330,(.84,.91,1),sy=4); area((.5,-.9,6.2),(0,.6,1.5),6,150,sy=.4)
for k in only or G:
    for g,os_ in G.items():
        for o in os_: o.visible_camera=(g==k)
    wa.is_holdout=(k=='zem'); wa.visible_camera=(k in('stena','zem'))
    render(f'{out}{mode}_{k}.png')
print('LAYERSDONE',mode,flush=True)
