import bpy,sys,json,math,os,numpy as np
from mathutils import Vector,Matrix
from scipy.ndimage import gaussian_filter,distance_transform_edt,gaussian_filter1d
W0=open('/home/claude/climb/wall.py').read();S={'grough':.35,'gcoat':.35,'cane':'#ff3f6e'};name='x';pct=100
L=json.load(open('level.json'));TAU=math.radians(14);cT,sT=math.cos(TAU),math.sin(TAU);PX=100
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
def cut(a,b):i=W0.index(a);return W0[i:W0.index(b,i)]
exec(cut("def srgb(","# ---- kamera"));exec(cut("def sm(","# ---- malzeme"))
os.chdir('/home/claude/cg')
exec(cut("def mat(","FLAT="))
def texmat3(m):
    n=m.node_tree;b=n.nodes['Principled BSDF'];K=n.links;N=n.nodes.new
    def at(k):a=N('ShaderNodeVertexColor');a.layer_name=k;return a
    uv,col,gl,zo=at('Uv'),at('Col'),at('Gl'),at('Zo')
    def img(f,cs):
        i=N('ShaderNodeTexImage');i.image=bpy.data.images.load('/home/claude/climb/t/'+f);i.image.colorspace_settings.name=cs;K.new(uv.outputs['Color'],i.inputs['Vector']);return i.outputs[0]
    def mix(f,a,c):
        x=N('ShaderNodeMixRGB');K.new(f,x.inputs[0]);K.new(a,x.inputs[1]);K.new(c,x.inputs[2]);return x.outputs[0]
    sp=N('ShaderNodeSeparateColor');K.new(zo.outputs['Color'],sp.inputs[0])
    def tri(suf,cs):return mix(sp.outputs[1],mix(sp.outputs[0],img('pink'+suf,cs),img('choc'+suf,cs)),img('ice'+suf,cs))
    c=tri('.png','sRGB');h=tri('_h.png','Non-Color')
    fl=N('ShaderNodeMixRGB');K.new(uv.outputs['Alpha'],fl.inputs[0]);bl=N('ShaderNodeRGB')
    f1=N('ShaderNodeMixRGB');f1.inputs[1].default_value=(*srgb('#f2adc8'),1);f1.inputs[2].default_value=(*srgb('#6a3824'),1);K.new(sp.outputs[0],f1.inputs[0])
    f2=N('ShaderNodeMixRGB');f2.inputs[2].default_value=(*srgb('#b9b8f4'),1);K.new(f1.outputs[0],f2.inputs[1]);K.new(sp.outputs[1],f2.inputs[0]);K.new(f2.outputs[0],fl.inputs[1]);K.new(c,fl.inputs[2])
    mu=N('ShaderNodeMixRGB');mu.blend_type='MULTIPLY';mu.inputs[0].default_value=1;K.new(fl.outputs[0],mu.inputs[1]);K.new(col.outputs['Color'],mu.inputs[2])
    K.new(mix(col.outputs['Alpha'],col.outputs['Color'],gl.outputs['Color']),b.inputs['Base Color'])
    def ma(op,a,x,y=None):
        q=N('ShaderNodeMath');q.operation=op
        for i,v in enumerate((a,x,y)):
            if v is None:continue
            if isinstance(v,(int,float)):q.inputs[i].default_value=v
            else:K.new(v,q.inputs[i])
        return q.outputs[0]
    k=N('ShaderNodeBump');k.inputs['Distance'].default_value=.028;K.new(h,k.inputs['Height']);K.new(ma('MULTIPLY',ma('MULTIPLY_ADD',col.outputs['Alpha'],-.6,.6),uv.outputs['Alpha']),k.inputs['Strength']);K.new(k.outputs['Normal'],b.inputs['Normal'])
    # parlaklık: krema .35, çikolata/buz .1
    K.new(ma('SUBTRACT',.8,ma('MULTIPLY',col.outputs['Alpha'],gl.outputs['Alpha'])),b.inputs['Roughness']);K.new(ma('MULTIPLY',col.outputs['Alpha'],ma('SUBTRACT',gl.outputs['Alpha'],.35)),b.inputs['Coat Weight'])
def obj(nm,V,F,m,smooth=True,col=None,ex={}):
    me=bpy.data.meshes.new(nm);V=np.asarray(V,np.float32);F=np.asarray(F,np.int32);k=F.shape[1]
    me.vertices.add(len(V));me.vertices.foreach_set('co',V.ravel());me.loops.add(F.size);me.loops.foreach_set('vertex_index',F.ravel())
    me.polygons.add(len(F));me.polygons.foreach_set('loop_start',np.arange(0,F.size,k,dtype=np.int32))
    for q,v in dict(ex,**({'Col':col} if col is not None else {})).items():
        a=me.color_attributes.new(q,'FLOAT_COLOR','POINT');a.data.foreach_set('color',v.astype(np.float32).ravel())
    me.update(calc_edges=True);me.polygons.foreach_set('use_smooth',np.full(len(F),smooth));me.materials.append(m)
    o=bpy.data.objects.new(nm,me);sc.collection.objects.link(o);return o
# kamera: dik izdüşüm, 14 derece yukarıdan
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co;cam.type='ORTHO';cam.clip_end=200
EU=np.array((1.,0,0));EV=np.array((0,sT,cT));EW=np.array((0,-cT,sT))
def setcam(u,v,w,h):
    cam.ortho_scale=max(w,h)/PX;co.rotation_euler=(math.pi/2-TAU,0,0);co.location=EU*u+EV*v+EW*40;r=sc.render;r.resolution_x=w;r.resolution_y=h;r.resolution_percentage=100
def setup(spp):
    r=sc.render;r.engine='CYCLES';r.film_transparent=True;cy=sc.cycles;cy.samples=spp;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=5;cy.device='CPU';cy.use_adaptive_sampling=True;cy.adaptive_threshold=.04;cy.sample_clamp_indirect=4;sc.view_settings.view_transform='Standard'
    def sun(rot,e,col,ang):
        l=bpy.data.lights.new('s','SUN');l.energy=e;l.color=srgb(col);l.angle=math.radians(ang);o=bpy.data.objects.new('s',l);o.rotation_euler=[math.radians(x) for x in rot];sc.collection.objects.link(o)
    sun((48,-4,-38),3.1,'#fff0d8',4);sun((60,0,70),.8,'#ffc4e6',30)
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(*srgb('#bfdcff'),1);w.node_tree.nodes['Background'].inputs[1].default_value=.75
def shot(f):
    r=sc.render;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA';r.filepath=f;bpy.ops.render.render(write_still=True)
def depth(f,v):
    # tek örnekli derinlik: W - V*tan
    m=bpy.data.materials.new('dep');m.use_nodes=True;n=m.node_tree;n.nodes.clear();e=n.nodes.new('ShaderNodeEmission');c=n.nodes.new('ShaderNodeCameraData');o=n.nodes.new('ShaderNodeOutputMaterial')
    q=n.nodes.new('ShaderNodeMath');q.operation='DIVIDE';q.inputs[1].default_value=100;n.links.new(c.outputs['View Z Depth'],q.inputs[0]);n.links.new(q.outputs[0],e.inputs['Color']);n.links.new(e.outputs[0],o.inputs[0])
    vl=sc.view_layers[0];vl.material_override=m;cy=sc.cycles;s,d=cy.samples,cy.use_denoising;cy.samples=1;cy.use_denoising=False;r=sc.render;pf=cy.filter_width;cy.filter_width=.01
    r.image_settings.file_format='OPEN_EXR';r.image_settings.color_mode='RGBA';r.image_settings.color_depth='32';r.filepath=f;bpy.ops.render.render(write_still=True)
    vl.material_override=None;cy.samples=s;cy.use_denoising=d;cy.filter_width=pf
    im=bpy.data.images.load(f);im.colorspace_settings.name='Non-Color';a=np.array(im.pixels[:],np.float32).reshape(im.size[1],im.size[0],4)[::-1];h,w=a.shape[:2]
    V=v+(h/2-.5-np.arange(h))/PX;D=40-a[...,0]*100-V[:,None]*math.tan(TAU);ok=a[...,3]>.5;return D,ok
