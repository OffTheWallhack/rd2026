import bpy,numpy as np,math,sys,os
from mathutils import Vector
R=os.path.dirname(os.path.abspath(__file__))+'/'
os.makedirs(R+'r',exist_ok=True)
_z=np.load(R+'logo3d.npz'); Z={}   # letters of the duriica logo; points are stored as 16-bit numbers inside each letter's box
for _n in [k[:-2] for k in _z.files if k.endswith('_q')]: _b=_z[_n+'_b']; Z[_n+'_v']=(_b[0]+_z[_n+'_q'].astype(np.float32)/65535*(_b[1]-_b[0])); Z[_n+'_f']=_z[_n+'_f'].astype(np.int32)
RED=(.835,.0013,.0018,1)   # linear of #ec0406
def reset(w,h,samples=96,alpha=False):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=samples
    s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=.03
    s.cycles.use_denoising=True; s.cycles.denoiser='OPENIMAGEDENOISE'
    s.cycles.max_bounces=8; s.cycles.transmission_bounces=8; s.cycles.sample_clamp_indirect=4
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.film_transparent=alpha
    s.view_settings.view_transform='Khronos PBR Neutral'; s.view_settings.look='None'
    s.render.threads_mode='AUTO'; s.render.use_persistent_data=os.environ.get("KEEP","1")=="1"
    s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA' if alpha else 'RGB'
    W=bpy.data.worlds.new('w'); s.world=W; W.use_nodes=True
    b=W.node_tree.nodes['Background']; b.inputs[0].default_value=(.02,.02,.025,1); b.inputs[1].default_value=1
    return s
def render(p): 
    s=bpy.context.scene; s.render.filepath=p; import time; t=time.time(); bpy.ops.render.render(write_still=True); print('DONE',p,round(time.time()-t),flush=True)
def cam(loc,to,lens=50,f=None,focus=None):
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o)
    o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); c.lens=lens
    if f: c.dof.use_dof=True; c.dof.aperture_fstop=f; c.dof.focus_distance=focus or (Vector(to)-Vector(loc)).length
    bpy.context.scene.camera=o; return o
def area(loc,to,size,power,color=(1,1,1),sy=None,cam_vis=False):
    l=bpy.data.lights.new('l','AREA'); l.energy=power; l.color=color; l.size=size
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('l',l); bpy.context.collection.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=cam_vis; return o
def mat(name,color=(.8,.8,.8,1),rough=.5,metal=0,coat=0,coat_r=.03,trans=0,ior=1.5,emit=None,es=0,bump=0,bscale=60,bdetail=4,spec=.5):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; I=b.inputs
    I['Base Color'].default_value=color; I['Roughness'].default_value=rough; I['Metallic'].default_value=metal
    I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=coat_r; I['Transmission Weight'].default_value=trans; I['IOR'].default_value=ior
    I['Specular IOR Level'].default_value=spec
    if emit: I['Emission Color'].default_value=emit; I['Emission Strength'].default_value=es
    if bump:
        n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=bscale; n.inputs['Detail'].default_value=bdetail
        c=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(c.outputs['Object'],n.inputs['Vector'])
        bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.01
        nt.links.new(n.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],I['Normal'])
        if coat: nt.links.new(bp.outputs[0],I['Coat Normal'])
    return m
def img(nt,p,non=False):
    t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(R+p,check_existing=True)
    if non: t.image.colorspace_settings.name='Non-Color'
    return t
def texmat(name,c,h,strength=.6,dist=.03,rough=.85,box=None,wet=0,gain=1):
    m=mat(name,rough=rough); nt=m.node_tree; b=nt.nodes['Principled BSDF']
    a=img(nt,c); q=img(nt,h,True)
    if box:
        tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(box,)*3
        nt.links.new(tc.outputs['Object'],mp.inputs[0])
        for t in (a,q): t.projection='BOX'; t.projection_blend=.25; nt.links.new(mp.outputs[0],t.inputs[0])
    hs=nt.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Value'].default_value=gain
    nt.links.new(a.outputs[0],hs.inputs['Color']); nt.links.new(hs.outputs[0],b.inputs['Base Color'])
    bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=strength; bp.inputs['Distance'].default_value=dist
    nt.links.new(q.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
    return m
# ---- brand materials
def LAK(): return mat('lak',RED,.28,coat=1,coat_r=.03,bump=.10,bscale=9,bdetail=2)
def CHROM(): return mat('chrom',(.92,.92,.94,1),.045,metal=1,bump=.05,bscale=5,bdetail=1)
def BETON(g=1): return texmat('beton','tex/conc.webp','tex/conc_h.webp',.9,.03,.9,box=.55,gain=g)
def SKLO(): return mat('sklo',(1,.03,.03,1),.02,trans=1,ior=1.45)
def GUMA(): return mat('guma',(.012,.012,.015,1),.42,bump=.12,bscale=180)
def BIELA(): return mat('biela',(.9,.9,.9,1),.25,coat=1,coat_r=.04)
def NEON(c=(1,.93,.94,1),s=6): return mat('neon',c,.3,emit=c,es=s)
def POSUN():
    """white face, orange left sides, blue right sides: the logo's colour shift as real depth"""
    m=mat('posun',rough=.28,coat=1,coat_r=.05); nt=m.node_tree; b=nt.nodes['Principled BSDF']
    tc=nt.nodes.new('ShaderNodeTexCoord'); s=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Normal'],s.inputs[0])
    r=nt.nodes.new('ShaderNodeValToRGB'); e=r.color_ramp; e.interpolation='LINEAR'
    mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value=-1; mr.inputs[2].default_value=1; nt.links.new(s.outputs[0],mr.inputs[0])
    O=(1,.34,0,1); B=(0,.171,1,1); Wt=(.93,.93,.93,1)
    e.elements[0].position=0; e.elements[0].color=O; e.elements[1].position=1; e.elements[1].color=B
    for p,c in ((.17,O),(.27,Wt),(.73,Wt),(.83,B)): x=e.elements.new(p); x.color=c
    nt.links.new(mr.outputs[0],r.inputs[0]); nt.links.new(r.outputs[0],b.inputs['Base Color'])
    nt.links.new(r.outputs[0],b.inputs['Emission Color']); 
    # sides glow a little so colour holds in the dark
    mm=nt.nodes.new('ShaderNodeMath'); mm.operation='ABSOLUTE'; nt.links.new(s.outputs[0],mm.inputs[0])
    m2=nt.nodes.new('ShaderNodeMath'); m2.operation='MULTIPLY'; m2.inputs[1].default_value=.55; nt.links.new(mm.outputs[0],m2.inputs[0]); nt.links.new(m2.outputs[0],b.inputs['Emission Strength'])
    return m
def link(o,par=None):
    bpy.context.collection.objects.link(o)
    if par: o.parent=par
    return o
def mesh(n,m,par=None,off=(0,0,0)):
    """logo part standing upright: x right, z up, front faces -y"""
    v=Z[n+'_v']; f=Z[n+'_f']; q=np.stack([v[:,0]+off[0],-v[:,2]+off[1],v[:,1]+off[2]],1)
    me=bpy.data.meshes.new(n); me.vertices.add(len(q)); me.vertices.foreach_set('co',q.ravel().astype(np.float32))
    me.loops.add(f.size); me.loops.foreach_set('vertex_index',f.ravel()); me.polygons.add(len(f))
    me.polygons.foreach_set('loop_start',np.arange(0,f.size,3)); me.polygons.foreach_set('use_smooth',np.ones(len(f),bool))
    me.update(); me.validate(); me.materials.append(m); return link(bpy.data.objects.new(n,me),par)
def empty(loc=(0,0,0),rot=(0,0,0),s=1):
    o=bpy.data.objects.new('e',None); o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]; o.scale=(s,)*3; return link(o)
Dc=(-(Z['D_v'][:,0].max()+Z['D_v'][:,0].min())/2,0,-(Z['D_v'][:,1].max()+Z['D_v'][:,1].min())/2)
def D(m,n,par): mesh('D',m,par,Dc); mesh('Dl',n,par,Dc)
Wx=-(Z['D_v'][:,0].min()+Z['A_v'][:,0].max())/2
def word(red,neon,white,par):
    o=(Wx,0,1)
    for k in 'DA': mesh(k,red,par,o); mesh(k+'l',neon,par,o)
    for i in range(7): mesh(f'W{i}',white,par,o)
def box(loc,size,m,par=None,bev=.02,seg=3,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1); o=bpy.context.object; o.scale=size; bpy.ops.object.transform_apply(scale=True,location=False,rotation=False)
    o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]
    b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg; bpy.ops.object.shade_smooth()
    o.modifiers.new('w','WEIGHTED_NORMAL'); o.data.materials.append(m); o.parent=par; return o
def cyl(loc,r,h,m,par=None,rot=(0,0,0),bev=.012,r2=None,v=96):
    bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r if r2 is None else r2,depth=h); o=bpy.context.object
    o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]
    b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=4; b.limit_method='ANGLE'; b.angle_limit=math.radians(40); bpy.ops.object.shade_smooth(); o.modifiers.new('w','WEIGHTED_NORMAL')
    o.data.materials.append(m); o.parent=par; return o
def tor(loc,R1,r,m,par=None,rot=(0,0,0),sc=(1,1,1)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R1,minor_radius=r,major_segments=128,minor_segments=32); o=bpy.context.object
    o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]; o.scale=sc; bpy.ops.object.shade_smooth(); o.data.materials.append(m); o.parent=par; return o
def lathe(prof,m,par=None,loc=(0,0,0),rot=(0,0,0),n=128):
    import bmesh
    bm=bmesh.new(); rings=[[bm.verts.new((r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n),z)) for i in range(n)] for r,z in prof]
    for a,b in zip(rings,rings[1:]):
        for i in range(n): bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
    me=bpy.data.meshes.new('l'); bm.to_mesh(me); me.materials.append(m); me.shade_smooth(); o=link(bpy.data.objects.new('l',me),par); o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]
    e=o.modifiers.new('e','EDGE_SPLIT'); e.split_angle=math.radians(50); return o
def tube(pts,r,m,par=None,cyc=False):
    c=bpy.data.curves.new('t','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=8; c.resolution_u=24; c.use_fill_caps=True
    s=c.splines.new('NURBS'); s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts): p.co=(*q,1)
    s.use_endpoint_u=not cyc; s.use_cyclic_u=cyc; s.order_u=4; c.materials.append(m); return link(bpy.data.objects.new('t',c),par)
def sky(top=.42,mid=.10,low=.02,hz=.5):
    W=bpy.context.scene.world; nt=W.node_tree; tc=nt.nodes.new('ShaderNodeTexCoord'); s=nt.nodes.new('ShaderNodeSeparateXYZ'); r=nt.nodes.new('ShaderNodeValToRGB'); m=nt.nodes.new('ShaderNodeMapRange'); m.inputs[1].default_value=-1
    nt.links.new(tc.outputs['Generated'],s.inputs[0]); nt.links.new(s.outputs[2],m.inputs[0]); nt.links.new(m.outputs[0],r.inputs[0]); nt.links.new(r.outputs[0],nt.nodes['Background'].inputs[0])
    e=r.color_ramp; e.elements[0].color=(low*1.6,low,low,1); e.elements[1].color=(top,top,top*1.05,1)
    for p,c in ((hz-.04,(low,low,low*1.2,1)),(hz+.02,(top*.9,)*3+(1,)),(hz+.12,(mid,mid,mid*1.1,1))): x=e.elements.new(p); x.color=c
def studio(k=1):
    """softboxes for objects on transparent ground; front is -y"""
    area((-3.2,-3.6,3.4),(0,0,0),2.4,300*k); area((3.8,-1.4,1.2),(0,0,0),.7,170*k,sy=4)
    area((0,2.8,3.6),(0,0,0),3,260*k); area((-3.4,1.8,-.6),(0,0,0),.6,120*k,(1,.12,.1),sy=4); area((0,-5,-2.4),(0,0,0),3,40*k)
def wall_floor(wet=True):
    m=texmat('wall','tex/wall.webp','tex/wall_h.webp',.8,.05,.8)
    bpy.ops.mesh.primitive_plane_add(size=1); w=bpy.context.object; w.scale=(16,9,1); w.rotation_euler=(math.pi/2,0,0); w.location=(0,.5,2.9); w.data.materials.append(m)
    f=mat('floor',(.02,.02,.022,1),.6); nt=f.node_tree; b=nt.nodes['Principled BSDF']; tc=nt.nodes.new('ShaderNodeTexCoord')
    n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=.55; n.inputs['Detail'].default_value=5; nt.links.new(tc.outputs['Object'],n.inputs[0])
    r=nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.46; r.color_ramp.elements[1].position=.60; r.color_ramp.elements[0].color=(.025,)*3+(1,); r.color_ramp.elements[1].color=(.62,)*3+(1,)
    nt.links.new(n.outputs[0],r.inputs[0]); nt.links.new(r.outputs[0],b.inputs['Roughness'])
    g=nt.nodes.new('ShaderNodeTexVoronoi'); g.inputs['Scale'].default_value=38; nt.links.new(tc.outputs['Object'],g.inputs[0])
    mu=nt.nodes.new('ShaderNodeMath'); mu.operation='MULTIPLY'; nt.links.new(g.outputs[0],mu.inputs[0]); nt.links.new(r.outputs[0],mu.inputs[1])
    bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.7; bp.inputs['Distance'].default_value=.03; nt.links.new(mu.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
    bpy.ops.mesh.primitive_plane_add(size=1); o=bpy.context.object; o.scale=(30,14,1); bpy.ops.object.transform_apply(scale=True); o.location=(0,-5,0); o.data.materials.append(f)
    return w,o
