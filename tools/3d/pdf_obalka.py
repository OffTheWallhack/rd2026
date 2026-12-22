# pdf_obalka.py meno sirka vzorky vystup.png : obálky na výšku (A4) pre PDF na stiahnutie
from obalky import *
def prirucka():
    T('robot',.42,-1.25,1.30,1.62,(4,-4,-20)); T('ziarovka',-1.28,-.9,2.62,.98,(6,-12,16)); T('dokument',-1.22,-.85,.98,.98,(6,-8,22)); T('bublina',1.40,-.55,3.02,.80,(4,4,-14)); T('zubac',1.62,-.35,2.10,.50,(4,-6,-26))
def bezpecne():
    T('stit',2.05,-1.1,1.42,1.34,(2,-6,12)); T('zamok',3.72,-1.0,1.02,1.04,(4,-6,-26))
def checklist():
    T('fajka',2.05,-1.05,1.36,1.32,(4,-6,12)); T('stopky',3.74,-.95,1.12,.98,(4,6,-22))
O={'prirucka':(prirucka,6.1,2.72,1754/1240,'t'),'bezpecne':(bezpecne,2.95,1.34,.31,'c'),'checklist':(checklist,2.95,1.34,.31,'b')}
if __name__=='__main__':
    k,w,n,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]; f,H,z,ar,mood=O[k]; reset(w,round(w*ar),n,False); wa,fl=wall_floor(); kk={'b':1,'t':.55,'c':.62}[mood]
    if mood=='c':
        m=texmat('w2','tex/wall.webp','tex/wall_h.webp',.55,.04,.75); nt=m.node_tree; b=nt.nodes['Principled BSDF']; lk=b.inputs['Base Color'].links[0]; src=lk.from_socket; mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=.96; gn=nt.nodes.new('ShaderNodeBrightContrast'); gn.inputs[1].default_value=.25
        nt.links.new(src,gn.inputs[0]); nt.links.new(gn.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=(.50,.003,.003,1); nt.links.new(mx.outputs[2],b.inputs['Base Color']); wa.data.materials.clear(); wa.data.materials.append(m)
    f(); d=11; cam((0,-d,z+.15),(0,0,z),50,f=3.6,focus=d-1); c=bpy.context.scene.camera.data; big=max(H,H/ar); c.lens=36*(d-.9)/big
    area((-4.6,-6,z+3.4),(0,-.6,z),2.4,760*kk,(1,.96,.92)); area((5.4,-3.2,z+1.4),(.4,-.6,z),.9,360,(.84,.91,1),sy=4); area((.3,-1.4,z+4.4),(0,-.4,z),4,200,sy=.6)
    if mood=='t': area((-4.4,.0,1.2),(0,-.8,1.6),.6,420,(1,.05,.04),sy=4.4)
    render(out); print('OK')
