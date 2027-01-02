import bpy,sys,json,math,numpy as np
from mathutils import Vector,Matrix
from scipy.ndimage import gaussian_filter,distance_transform_edt,gaussian_filter1d
from scenes import SC
name=sys.argv[1];pct=float(sys.argv[2]);spp=int(sys.argv[3]);S=SC[name]
W,H=S.get('size',(390,844));U=50.
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def srgb(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in(0,2,4)]
    return tuple(x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c)
# ---- kamera
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co
tilt=math.radians(S.get('tilt',14));D=30
cen=Vector((0,0,0));co.location=(0,-D*math.cos(tilt),D*math.sin(tilt));co.rotation_euler=(math.pi/2-tilt,0,0)
cam.sensor_fit='VERTICAL';cam.sensor_height=24;vh=H/U;cam.lens=24/(vh/D)
sc.render.resolution_x=W*2;sc.render.resolution_y=H*2;sc.render.resolution_percentage=int(pct)
bpy.context.view_layer.update()
CM=np.array(co.matrix_world)
def ray(px,py):
    d=np.array([(px-W/2)/U/D,-(py-H/2)/U/D,-1.]);d=CM[:3,:3]@d;return CM[:3,3],d/np.linalg.norm(d)
def proj(p):
    q=np.linalg.inv(CM)@np.array([*p,1.]);return [W/2+q[0]/-q[2]*D*U,H/2-q[1]/-q[2]*D*U]
rng=np.random.default_rng(S.get('seed',3))
def noise(sh,cell,seed):
    r=np.random.default_rng(seed).standard_normal(sh);n=gaussian_filter(r,cell,mode='reflect');return n/n.std()
def sm(x):x=np.clip(x,0,1);return x*x*(3-2*x)
# ---- malzeme
def mat(nm,col=None,rough=.5,sss=.12,trans=0,coat=0,attr=False,bump=0,bscale=30,emit=0,metal=0,ior=1.45):
    m=bpy.data.materials.new(nm);m.use_nodes=True;n=m.node_tree;b=n.nodes['Principled BSDF']
    b.inputs['Roughness'].default_value=rough;b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=(.25,.12,.1);b.inputs['Subsurface Scale'].default_value=.3
    b.inputs['Transmission Weight'].default_value=trans;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.12;b.inputs['Metallic'].default_value=metal;b.inputs['IOR'].default_value=ior
    if col:b.inputs['Base Color'].default_value=(*srgb(col),1)
    if emit:b.inputs['Emission Color'].default_value=(*srgb(col),1);b.inputs['Emission Strength'].default_value=emit
    if attr:
        a=n.nodes.new('ShaderNodeVertexColor');a.layer_name='Col';n.links.new(a.outputs['Color'],b.inputs['Base Color'])
        g=n.nodes.new('ShaderNodeMath');g.operation='MULTIPLY_ADD';g.inputs[1].default_value=-(rough-S.get('grough',.2));g.inputs[2].default_value=rough
        n.links.new(a.outputs['Alpha'],g.inputs[0]);n.links.new(g.outputs[0],b.inputs['Roughness'])
    if bump:
        t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=bscale;t.inputs['Detail'].default_value=5
        c=n.nodes.new('ShaderNodeTexCoord');n.links.new(c.outputs['Object'],t.inputs['Vector'])
        k=n.nodes.new('ShaderNodeBump');k.inputs['Strength'].default_value=bump;k.inputs['Distance'].default_value=.03
        n.links.new(t.outputs['Fac'],k.inputs['Height']);n.links.new(k.outputs['Normal'],b.inputs['Normal'])
        if attr:
            mu=n.nodes.new('ShaderNodeMath');mu.operation='MULTIPLY_ADD';mu.inputs[1].default_value=-bump*.93;mu.inputs[2].default_value=bump
            n.links.new(a.outputs['Alpha'],mu.inputs[0]);n.links.new(mu.outputs[0],k.inputs['Strength'])
    return m
FLAT=dict(pink='#f2adc8',gum='#f48fbb',choc='#6a3824',cook='#d79a58',ice='#b9b8f4',neon='#5a2aa0',jell='#57c23c')
def texmat(m,tx,bstr,tile,gl,flc):
    n=m.node_tree;b=n.nodes['Principled BSDF'];L=n.links
    at=n.nodes.new('ShaderNodeVertexColor');at.layer_name='Uv';a=n.nodes.new('ShaderNodeVertexColor');a.layer_name='Col'
    def img(f,cs):
        i=n.nodes.new('ShaderNodeTexImage');i.image=bpy.data.images.load('/home/claude/climb/t/'+f);i.image.colorspace_settings.name=cs;L.new(at.outputs['Color'],i.inputs['Vector']);return i
    c=img(tx+'.png','sRGB');h=img(tx+'_h.png','Non-Color')
    mu=n.nodes.new('ShaderNodeMixRGB');mu.blend_type='MULTIPLY';mu.inputs[0].default_value=1;fl=n.nodes.new('ShaderNodeMixRGB');fl.inputs[1].default_value=(*srgb(FLAT[tx]),1);L.new(at.outputs['Alpha'],fl.inputs[0]);L.new(c.outputs[0],fl.inputs[2]);L.new(fl.outputs[0],mu.inputs[1]);L.new(a.outputs['Color'],mu.inputs[2])
    mx=n.nodes.new('ShaderNodeMixRGB');L.new(a.outputs['Alpha'],mx.inputs[0]);L.new(mu.outputs[0],mx.inputs[1]);sp=n.nodes.new('ShaderNodeSeparateColor');L.new(at.outputs['Color'],sp.inputs[0]);gm=n.nodes.new('ShaderNodeMixRGB');gm.inputs[1].default_value=(*srgb(gl),1);gm.inputs[2].default_value=(*srgb(flc),1);L.new(sp.outputs[2],gm.inputs[0]);L.new(gm.outputs[0],mx.inputs[2]);L.new(mx.outputs[0],b.inputs['Base Color'])
    k=n.nodes.new('ShaderNodeBump');k.inputs['Distance'].default_value=.05;L.new(h.outputs[0],k.inputs['Height']);q=n.nodes.new('ShaderNodeMath');q.operation='MULTIPLY_ADD';q.inputs[1].default_value=-bstr;q.inputs[2].default_value=bstr;L.new(a.outputs['Alpha'],q.inputs[0]);q2=n.nodes.new('ShaderNodeMath');q2.operation='MULTIPLY';L.new(q.outputs[0],q2.inputs[0]);L.new(at.outputs['Alpha'],q2.inputs[1]);L.new(q2.outputs[0],k.inputs['Strength']);L.new(k.outputs['Normal'],b.inputs['Normal'])
    ct=n.nodes.new('ShaderNodeMath');ct.operation='MULTIPLY';ct.inputs[1].default_value=S.get('gcoat',.25);L.new(a.outputs['Alpha'],ct.inputs[0]);L.new(ct.outputs[0],b.inputs['Coat Weight'])
def obj(nm,V,F,m,smooth=True,col=None,uv=None):
    me=bpy.data.meshes.new(nm);V=np.asarray(V,np.float32);F=np.asarray(F,np.int32);k=F.shape[1]
    me.vertices.add(len(V));me.vertices.foreach_set('co',V.ravel());me.loops.add(F.size);me.loops.foreach_set('vertex_index',F.ravel())
    me.polygons.add(len(F));me.polygons.foreach_set('loop_start',np.arange(0,F.size,k,dtype=np.int32))
    if col is not None:
        a=me.color_attributes.new('Col','FLOAT_COLOR','POINT');a.data.foreach_set('color',col.astype(np.float32).ravel())
    if uv is not None:
        a=me.color_attributes.new('Uv','FLOAT_COLOR','POINT');a.data.foreach_set('color',uv.astype(np.float32).ravel())
    me.update(calc_edges=True);me.polygons.foreach_set('use_smooth',np.full(len(F),smooth));me.materials.append(m)
    o=bpy.data.objects.new(nm,me);sc.collection.objects.link(o);return o
# ---- dağ
mts=[]
class Mt:
    def __init__(s,c):
        s.c=c;s.cx=(c['x']-W/2)/U;s.zb=-(H/2)/U-2.2;s.peak=c.get('peak')
        s.z1=(H/2)/U+2 if s.peak is None else (H/2-s.peak)/U/math.cos(tilt)
        s.flat=c.get('flat',.7)
    def r(s,z):
        c=s.c
        if s.peak is None:
            py=H/2-z*U*math.cos(tilt);f=(H-py)/H;return np.maximum(.1,(c['r0']+(c['r1']-c['r0'])*f)/U)
        t=np.clip((z-s.zb)/(s.z1-s.zb),0,1);return c['r0']/U*(1-t**c.get('p',1.5))**c.get('q',.72)+.0
    def base(s,th,z):
        r=s.r(z);return np.stack([s.cx+r*np.sin(th),-r*np.cos(th)*s.flat+0*z,z+0*th],-1)
    def uv(s,px,py):
        o,d=ray(px,py);t=np.linspace(15,45,6000);P=o+t[:,None]*d;r=s.r(P[:,2]);q=((P[:,0]-s.cx)/r)**2+(P[:,1]/(r*s.flat))**2
        ok=np.where((q<1)&(P[:,2]<s.z1))[0]
        if not len(ok):return None
        p=P[ok[0]];return math.atan2((p[0]-s.cx)/s.r(p[2]),-p[1]/(s.r(p[2])*s.flat)),p[2]
    def build(s,i):
        c=s.c;q=max(.35,pct/100);nu=int(820*q);nv=int(1250*q)
        th=np.linspace(-1.9,1.9,nu);w=np.linspace(0,1,nv)
        if s.peak is not None:w=1-(1-w)**1.6
        z=s.zb+w*(s.z1-s.zb)*(1 if s.peak is None else .9995)
        Z,T=np.meshgrid(z,th,indexing='ij');P=s.base(T,Z)
        Rm=c['r0']/U*.85;du=3.8*Rm/nu;dz=(s.z1-s.zb)/nv;cell=(du+dz)/2
        gu=np.gradient(P,axis=1);gv=np.gradient(P,axis=0);N=np.cross(gu,gv);N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-9
        pr=(np.linalg.inv(CM)@np.concatenate([P,np.ones((*P.shape[:2],1))],-1).reshape(-1,4).T).T.reshape(*P.shape[:2],4)
        PX=W/2+pr[...,0]/-pr[...,2]*D*U;PY=H/2-pr[...,1]/-pr[...,2]*D*U
        fade=np.ones_like(Z) if s.peak is None else sm((s.z1-Z)/1.2)
        sd=S.get('seed',3)*10+i
        d=(noise(Z.shape,1.1/cell,sd)*.17+noise(Z.shape,.45/cell,sd+1)*.06)*fade*c.get('lump',1)
        d+=noise(Z.shape,.10/cell,sd+2)*.012+noise(Z.shape,.045/cell,sd+3)*.008
        col=np.zeros((*Z.shape,4));A=np.array(c.get('sh',((.9,.84,.9),(1.06,1.05,1.05)))[0]);B=np.array(c.get('sh',((.9,.84,.9),(1.06,1.05,1.05)))[1])
        band=sm(.5+.9*np.sin(Z*1.5+noise(Z.shape,1./cell,sd+4)*.5));col[...,:3]=A+(B-A)*band[...,None]
        
        if c.get('crack'):
            r1=np.random.default_rng(sd+9).standard_normal(Z.shape);ck=gaussian_filter(r1,(.045/cell,.2/cell));ck/=ck.std();pt=noise(Z.shape,.6/cell,sd+8);ck=sm((ck-1.35-.5*(pt<0))/.35);d-=ck*.07;col[...,:3]*=(1-.45*ck)[...,None]
        # oyuklar
        cav=np.zeros_like(Z)
        for (x,y,a,b) in c.get('cav',[]):
            u=s.uv(x,y)
            if not u:continue
            an=np.arctan2((Z-u[1]),(T-u[0])*s.r(u[1]))
            rho=np.hypot((T-u[0])*s.r(u[1])/(a/U),(Z-u[1])/(b/U))*(1+.05*np.sin(3*an+x)+.03*np.sin(5*an+y))
            k=sm((1.12-rho)/.42);d+=-min(.95,a/U*1.0)*k+.10*np.exp(-((rho-1.15)/.16)**2);cav=np.maximum(cav,sm((1.05-rho)/.2))
        col[...,:3]*=(1-.35*cav)[...,None]
        # krema rafları
        M=np.zeros(Z.shape,bool)
        for L in c.get('ledge',[]):
            y,ln=L[0],L[1];step=L[2] if len(L)>2 else .3;u=s.uv(s.c['x'],y) or (0,s.z1)
            r0=np.random.default_rng(sd*100+int(y));n1=gaussian_filter1d(r0.standard_normal(nu),nu*.09,mode='reflect');n1/=n1.std()
            line=u[1]+n1*.28
            x=th*Rm;dr=np.zeros(nu);p=x[0]
            while p<x[-1]:
                wd=r0.uniform(.2,.36)*c.get('dw',1);l=r0.uniform(.12,1)**1.3*ln/U;dr=np.maximum(dr,np.where(abs(x-p)<wd,l-wd+np.sqrt(np.maximum(0,wd**2-(x-p)**2)),0));p+=wd*r0.uniform(1.5,2.3)
            dr+=.16
            d+=step*sm((line-Z)/.16+.5)-step*sm((line-Z)/2.6)
            M|=(Z<line+.22)&(Z>line-dr)
        cap=c.get('cap')
        if cap:
            r0=np.random.default_rng(sd+77);zc=s.uv(s.c['x'],cap[0])[1];x=th*Rm;dr=np.zeros(nu);p=x[0]
            while p<x[-1]:
                wd=r0.uniform(.16,.3)*cap[2];l=r0.uniform(.1,1)**1.3*cap[1]/U;dr=np.maximum(dr,np.where(abs(x-p)<wd,l-wd+np.sqrt(np.maximum(0,wd**2-(x-p)**2)),0));p+=wd*r0.uniform(1.5,2.2)
            M|=Z>zc-dr
        FL=np.zeros(Z.shape,bool)
        for (pts,wd) in c.get('flow',[]):   # akan karamel / buz yolu
            uv=[s.uv(*p) for p in pts];uv=[q for q in uv if q];uv.sort(key=lambda q:q[1]);zs=[q[1] for q in uv]
            cx_=np.interp(Z,zs,[q[0] for q in uv]);hw=wd/U*(1+.18*np.sin(Z*2.2))
            q_=(abs(T-cx_)*Rm<hw*np.sqrt(np.clip((Z-zs[0])/.9,0,1)))&(Z>zs[0])&(Z<zs[-1]+.3);M|=q_;FL|=q_
        M&=~(cav>.55)
        dt=distance_transform_edt(M)*cell;rr=.2;th_=np.where(M,.19*np.sqrt(np.clip(1-(1-np.minimum(dt/rr,1))**2,0,1)),0)
        if c.get('smooth_under',1):
            ds=gaussian_filter(d,.07/cell);mk=gaussian_filter(M.astype(float),.05/cell);d=d*(1-mk)+ds*mk
        if c.get('fold'):th_=th_+np.where(M,.016*np.sin((dt+.05*noise(Z.shape,.25/cell,sd+6))*2*np.pi/.13)*np.exp(-((dt-.2)/.22)**2)*sm(dt/.1),0)
        d+=th_;g=np.array(srgb(c['glaze']));mk=sm(dt/.03)[...,None]
        FLs=gaussian_filter(FL.astype(float),1.);col[...,3]=mk[...,0]
        P=P+N*d[...,None]
        idx=np.arange(nu*nv).reshape(nv,nu);F=np.stack([idx[:-1,:-1],idx[:-1,1:],idx[1:,1:],idx[1:,:-1]],-1).reshape(-1,4)
        m=mat('mt%d'%i,rough=c.get('rough',.8),sss=c.get('sss',.12),attr=True);tl=c.get('tile',3.2);uvv=np.stack([T*Rm/tl+.13*i,Z/tl,FLs,1-sm(cav*1.0)*.92],-1).reshape(-1,4);texmat(m,c['tex'],c.get('bump',.8),tl,c['glaze'],c.get('flowc',c['glaze']))
        s.o=obj('mt%d'%i,P.reshape(-1,3),F,m,col=col.reshape(-1,4),uv=uvv)
        # sprinkles
        if c.get('chips'):
            J,I=np.where((~M)&(abs(T)<1.5)&(cav<.02));pw=s.r(z)[J];k=rng.choice(len(J),c['chips'],replace=False,p=pw/pw.sum());gu=np.gradient(P,axis=1);gv=np.gradient(P,axis=0);V=[];F=[];cn=0;ms=14;rs=8
            for j,i2 in zip(J[k],I[k]):
                n_=np.cross(gu[j,i2],gv[j,i2]);n_/=np.linalg.norm(n_);a=rng.standard_normal(3);a-=n_*a.dot(n_);a/=np.linalg.norm(a);b=np.cross(n_,a);q=rng.uniform(.07,.17)*c.get('csz',1);o=P[j,i2]-n_*q*.25;e1,e2=rng.uniform(.8,1.3,2)
                for e in range(rs+1):
                    ph=math.pi*e/rs
                    for v in range(ms):
                        an=2*math.pi*v/ms;V.append(o+q*(a*math.sin(ph)*math.cos(an)*e1+b*math.sin(ph)*math.sin(an)*e2+n_*math.cos(ph)*.62))
                F+=[[cn+e*ms+v,cn+e*ms+(v+1)%ms,cn+(e+1)*ms+(v+1)%ms,cn+(e+1)*ms+v] for e in range(rs) for v in range(ms)];cn+=(rs+1)*ms
            obj('chips%d'%i,V,F,mat('chp%d'%i,c.get('chipc','#4a2415'),.35,.05,coat=.3))
        n=int(c.get('sprk',0)*.17)
        if n:
            J,I=np.where((dt>.15)&(abs(T)<1.5)&(cav<.1));pw=s.r(z)[J]*(~FL[J,I]);pw=pw/pw.sum();k=rng.choice(len(J),min(n,len(J)),replace=False,p=pw)
            gu=np.gradient(P,axis=1);gv=np.gradient(P,axis=0);N2=np.cross(gu,gv);N2/=np.linalg.norm(N2,axis=-1,keepdims=True)+1e-9
            pal=[mat('sp%d'%q,h,.3,0,coat=.5) for q,h in enumerate(c.get('sprc',['#ff4f9a','#ffd23f','#3cc8f0','#7a4ce0','#57cf5a','#ff8a3c']))]
            vs=[[] for _ in pal];fs=[[] for _ in pal];cnt=[0]*len(pal);m,rg=8,6
            for j,i2 in zip(J[k],I[k]):
                n_=N2[j,i2];a=rng.standard_normal(3);a-=n_*a.dot(n_);a/=np.linalg.norm(a);b=np.cross(n_,a);sz=c.get('ssz',1)*rng.uniform(.85,1.1);o=P[j,i2]+n_*.03*sz;q=rng.integers(len(pal));V=[]
                for e,(h,rd) in enumerate([(-.13*sz,.012*sz),(-.122*sz,.036*sz),(-.095*sz,.047*sz),(.095*sz,.047*sz),(.122*sz,.036*sz),(.13*sz,.012*sz)]):
                    for v in range(m):
                        an=2*math.pi*v/m;V.append(o+a*h+(b*math.cos(an)+n_*math.sin(an))*rd)
                F=[[e*m+v,e*m+(v+1)%m,(e+1)*m+(v+1)%m,(e+1)*m+v] for e in range(rg-1) for v in range(m)]
                vs[q]+=V;fs[q]+=[[y+cnt[q] for y in f] for f in F];cnt[q]+=len(V)
            for q in range(len(pal)):
                if vs[q]:obj('spr%d_%d'%(i,q),vs[q],fs[q],pal[q])
def chips(s,i,n):
    pass
for i,c in enumerate(S['mt']):
    m=Mt(c);m.build(i);mts.append(m)
bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get()
def hit(px,py):
    o,d=ray(px,py);h,l,n,_,ob,_=sc.ray_cast(dg,Vector(o),Vector(d))
    return (l,n) if h else None
# ---- çıkıntılar
MT={};HE=[]
def M_(k,*a,**w):
    if k not in MT:MT[k]=mat(k,*a,**w)
    return MT[k]
def last():return bpy.context.object
def finish(o,m,parent,bev=0,sub=0):
    o.data.materials.clear();o.data.materials.append(m)
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=5;b.limit_method='ANGLE'
    if sub:s=o.modifiers.new('s','SUBSURF');s.levels=s.render_levels=sub
    for p in o.data.polygons:p.use_smooth=True
    o.parent=parent;return o
def cyl(r,h,**k):bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,vertices=48,**k);return last()
def sph(r,loc,sc_=(1,1,1)):bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=loc,segments=32,ring_count=20);o=last();o.scale=sc_;return o
def cube(s,loc=(0,0,0)):bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=last();o.scale=s;bpy.ops.object.transform_apply(location=False,scale=True);return o
def tor(R,r,loc=(0,0,0),**k):bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=loc,major_segments=64,minor_segments=24,**k);return last()
def stripe(c1,c2,sc_=3.,):
    k='st'+c1+c2+str(sc_)
    if k in MT:return MT[k]
    m=mat(k,c1,.25,.1,coat=.6);n=m.node_tree;b=n.nodes['Principled BSDF'];a=n.nodes.new('ShaderNodeVertexColor');a.layer_name='Col';n.links.new(a.outputs['Color'],b.inputs['Base Color']);MT[k]=m;return m
def tube(path,r,c1,c2,parent,tw=5.,nm='cane'):
    P=np.array(path,float);seg=24
    L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];s=np.linspace(0,L[-1],140);P=np.stack([np.interp(s,L,P[:,k]) for k in range(3)],1);P=np.stack([gaussian_filter1d(P[:,k],2.5,mode='nearest') for k in range(3)],1)
    t=np.gradient(P,axis=0);t/=np.linalg.norm(t,axis=1,keepdims=True);n=np.cross(t[0],[.3,.9,.2]);V=[];C=[];a,b=np.array(srgb(c1)),np.array(srgb(c2))
    for i in range(140):
        n=n-t[i]*n.dot(t[i]);n/=np.linalg.norm(n);bn=np.cross(t[i],n);e=min(s[i],L[-1]-s[i]);rr=r*min(1,math.sqrt(max(0,1-(1-min(e/r,1))**2))+.02)
        for v in range(seg):
            an=2*math.pi*v/seg;V.append(P[i]+(n*math.cos(an)+bn*math.sin(an))*rr);f=(an/(2*math.pi)*2+s[i]*tw/1.0)%1;C.append([*(a if f<.5 else b),1])
    F=[[i*seg+v,i*seg+(v+1)%seg,(i+1)*seg+(v+1)%seg,(i+1)*seg+v] for i in range(139) for v in range(seg)]
    o=obj(nm,V,F,stripe(c1,c2),col=np.array(C));o.parent=parent;return o
def hold(k,px,py,s=1.,rot=0.,out_=0.):
    h=hit(px,py) if mts else (Vector((0,0,0)),Vector((0,-1,0)))
    if not h:print('yok',k,px,py);return
    l,n=h;e=bpy.data.objects.new('e',None);sc.collection.objects.link(e)
    f=(Vector((n.x*.5,min(n.y,-.75),n.z*.15)) if name in('climb','pop') else Vector((n.x,n.y,n.z*.25))).normalized();up=Vector((0,0,1));ax=(f*math.cos(math.radians(38))+up*math.sin(math.radians(38))).normalized()
    if k in('donut','lolly'):ax=f
    xr=up.cross(f).normalized();yr=ax.cross(xr)   # yerel z=dışarı, x=sağ
    R=Matrix((xr,yr,ax)).transposed().to_4x4();R=R@Matrix.Rotation(math.radians(rot),4,'Z')
    l=l+f*out_;HE.append(e);e.matrix_world=Matrix.Translation(l)@R@Matrix.Scale(s,4);dk=.16
    if k=='cookie':
        finish(cyl(.52,.3,location=(0,0,.08)),M_('ck','#d99a4e',.7,.1,bump=.6,bscale=9),e,.11)
        r=np.random.default_rng(int(px*7+py))
        for i in range(9):
            a=i*2.4+r.uniform(0,.5);q=.42*math.sqrt((i+.4)/9);finish(sph(.07,(q*math.cos(a),q*math.sin(a),.225),(1,1,.6)),M_('chip','#4a2415',.35,0,coat=.3),e)
    elif k=='choco':
        b=finish(cube((1.05,.72,.26),(0,0,.06)),M_('ch','#6b3518',.28,.05,coat=.45),e,.07)
        for x in(-.34,0,.34):
            for y in(-.17,.17):finish(cube((.28,.28,.12),(x,y,.2)),M_('ch'),e,.045)
    elif k=='wafer':
        for i in range(5):finish(cube((1.1-.02*(i%2),.7,.085 if i%2==0 else .07),(0,0,-.08+i*.085)),M_('wf','#e8b36a',.7,.1,bump=.3) if i%2==0 else M_('wc','#ff9ec4',.45,.2),e,.02)
        for i in range(6):finish(cube((.025,.68,.03),(-.42+i*.168,0,.305)),M_('wf2','#c98a44',.7,.1),e,.008)
        for i in range(4):finish(cube((1.06,.025,.03),(0,-.24+i*.16,.305)),M_('wf2'),e,.008)
    elif k=='jelly':
        finish(sph(.5,(0,0,0),(1.1,.85,.8)),M_('jl','#5fe03c',.06,.0,trans=.75,ior=1.3,coat=.6),e)
        finish(sph(.16,(-.05,.05,.1)),M_('jb','#e8ffc8',.3,.3),e)
    elif k=='gum':
        for x,y,r in((-.28,0,.3),(.05,.06,.4),(.36,-.04,.28),(.1,-.28,.26)):finish(sph(r,(x,y,.03),(1,.9,.75)),M_('gm','#ff5fb0',.18,.25,coat=.7),e)
    elif k=='marsh':
        for i,(x,cx) in enumerate(((-.95,'#ffffff'),(0,'#ffd3e6'),(.95,'#fff3c8'))):
            o=cyl(.46,.8,location=(x,.1,.12),rotation=(math.pi/2+.55,0,0));finish(o,M_('ms%d'%i,cx,.75,.35,bump=.15,bscale=30),e,.17)
    elif k=='donut':
        finish(tor(.42,.2,(0,0,.18)),M_('dn','#e0a050',.6,.15),e);g=finish(tor(.42,.205,(0,0,.235)),M_('dg','#ff6fb5',.2,.15,coat=.6),e);g.scale=(1,1,.8)
        r=np.random.default_rng(5)
        for i in range(26):
            a=r.uniform(0,6.28);q=.42+r.uniform(-.1,.1);o=cube((.1,.03,.03),(q*math.cos(a),q*math.sin(a),.405-abs(q-.42)*.5));o.rotation_euler=(0,0,r.uniform(0,3));finish(o,M_('dd%d'%(i%4),['#ffffff','#ffe14a','#54d4f5','#8a5cf0'][i%4],.3,0),e,.01)
    elif k=='cane':
        # duvara çakılmış baston şeker: dışarı ve yukarı
        W3=e.matrix_world.to_3x3().inverted();F3=np.array((W3@Vector((f.x*.75+(.28 if px<195 else -.28),f.y*.75,.62))).normalized());U3=np.array((W3@Vector((0,0,1))).normalized());sd_=np.cross(F3,U3);U3=np.cross(sd_,F3);U3/=np.linalg.norm(U3)
        pts=[-F3*.3]+[F3*x for x in np.linspace(0,1.0,6)]+[F3*(1.0+.26*math.sin(a))+U3*(.26-.26*math.cos(a)) for a in np.linspace(.2,2.7,12)]
        tube(pts,.115,'#ffffff',S.get('cane','#ff3f6e'),e,tw=3.2)
    elif k=='rock':
        finish(sph(.5,(0,0,0),(1.1,.8,.6)),M_('rk',S.get('rock','#ffd0e2'),.6,.3,bump=.4),e)
    bpy.context.view_layer.update();c=e.matrix_world@Vector((0,0,.2));return [*proj(c),k]
out=[]
for h in S.get('holds',[]):out.append(hold(*h))
for (px,py,s,c1,c2) in S.get('balls',[]):   # havadaki dev sakızlar
    o,d=ray(px,py);p=o+d*(D-5.2);e=bpy.data.objects.new('e',None);sc.collection.objects.link(e);e.location=p;e.scale=(s,s,s)
    V=[];C=[];a,b=np.array(srgb(c1)),np.array(srgb(c2));nu,nv=96,64;A=Matrix.Rotation(.8,3,'X')@Matrix.Rotation(px,3,'Y')
    for j in range(nv+1):
        for i in range(nu):
            t=math.pi*j/nv;f=2*math.pi*i/nu;V.append(A@Vector((math.sin(t)*math.cos(f),math.sin(t)*math.sin(f),math.cos(t))));C.append([*(a if((f/(2*math.pi)*6+t*1.1)%1)<.5 else b),1])
    F=[[j*nu+i,j*nu+(i+1)%nu,(j+1)*nu+(i+1)%nu,(j+1)*nu+i] for j in range(nv) for i in range(nu)]
    o=obj('ball',V,F,stripe(c1,c2),col=np.array(C));o.parent=e;out.append([px,py,'ball'])
ic=S.get('icon')
def EM(rot=(0,0,0),loc=(0,0,0),sc_=1):
    e=bpy.data.objects.new('e',None);sc.collection.objects.link(e);e.rotation_euler=[math.radians(x) for x in rot];e.location=loc;e.scale=(sc_,)*3;return e
SIL=lambda:M_('sil','#8fa3c6',.3,0,metal=.35,coat=.8)
if ic=='hook':
    e=EM((8,-18,0),(-.1,0,-.05),1.15);tube([(0,0,.75),(0,0,-.35)],.1,'#dfe6f2','#dfe6f2',e).data.materials[0]=SIL()
    for a in(0,120,240):
        ca,sa=math.cos(math.radians(a+20)),math.sin(math.radians(a+20));P=[(0,0,-.2)]+[(ca*(.38-.38*math.cos(t)),sa*(.38-.38*math.cos(t)),-.25-.42*math.sin(t)) for t in np.linspace(.2,3.0,14)]
        o=tube(P,.085,'#ffffff','#ffffff',e);o.data.materials[0]=SIL()
    finish(tor(.17,.055,(0,0,.88),rotation=(math.pi/2,0,0)),SIL(),e)
    P=[(0,.02,.95),(.25,-.05,1.1),(.62,-.1,.95),(.78,-.1,.5),(.6,-.15,.1)]+[(.72+.34*math.cos(t),-.2-.012*t,-.3+.3*math.sin(t)) for t in np.linspace(1.9,15,60)]
    tube(P,.075,'#ff3f6e','#ffffff',e,tw=4)
if ic=='hammer':
    e=EM((10,32,0),(0,0,-.1),1.2);tube([(0,0,-1.05),(0,0,.5)],.1,'#ffffff','#ff3f6e',e,tw=3)
    finish(cyl(.34,1.05,location=(0,0,.62),rotation=(0,math.pi/2,0)),M_('hh','#8a4ff0',.18,.1,coat=.7),e,.08)
    for x in(-.5,.5):finish(cyl(.4,.2,location=(x,0,.62),rotation=(0,math.pi/2,0)),M_('hc','#ffcf33',.18,.1,coat=.7),e,.07)
if ic=='shoe':
    e=EM((6,0,-28),(.05,0,.05),1.1);R=M_('sr','#ff3f6e',.3,.1,coat=.5);Wt=M_('sw','#ffffff',.45,.1)
    b=cube((1.5,.56,.5),(0,0,-.2));finish(b,R,e,.22,1);b=cube((.66,.54,.95),(.4,0,.25));finish(b,R,e,.2,1)
    finish(tor(.27,.1,(.4,0,.72)),Wt,e).scale=(1.05,.9,1);finish(cube((1.66,.64,.16),(-.02,0,-.5)),Wt,e,.07)
    for i in range(3):finish(cyl(.045,.5,location=(.02-i*.17,0,.2-i*.09),rotation=(math.pi/2,0,0)),Wt,e,.02)
    for x in(-.62,-.3,.05,.4,.66):
        for y in(-.18,.18):
            bpy.ops.mesh.primitive_cone_add(radius1=.1,radius2=.0,depth=.36,vertices=4,location=(x,y,-.74),rotation=(math.pi,0,.78));o=last();finish(o,SIL(),e)
            for p in o.data.polygons:p.use_smooth=False
    for s_ in(-1,1):
        bpy.ops.mesh.primitive_cone_add(radius1=.1,radius2=0,depth=.42,vertices=4,location=(-1.0,s_*.14,-.52),rotation=(0,-math.pi/2,0));finish(last(),SIL(),e)
if ic=='cane':
    e=EM((10,22,0),(-.1,0,0),1.2)
    for x,y in((-.3,.15),(.25,-.1)):tube([(x,y,-.95),(x,y,.45)]+[(x+.28-.28*math.cos(t),y,.45+.34*math.sin(t)) for t in np.linspace(.2,3.3,14)],.13,'#ffffff','#ff3f6e' if x<0 else '#3fbf6a',e,tw=2.6)
if ic=='flag':
    e=EM((0,0,0),(-.9,0,0),1);tube([(0,0,-2.3),(0,0,1.9)],.1,'#ffffff','#ff3f6e',e,tw=2)
    finish(sph(.2,(0,0,2.05)),M_('fy','#ffcf33',.2,.1,coat=.7),e);V=[];F=[];nx,nz=50,30
    for j in range(nz):
        for i in range(nx):
            x=i/(nx-1);V.append((.08+x*1.95,.2*math.sin(x*6)*x,1.75-j/(nz-1)*1.25+.1*math.sin(x*5)))
    F=[[j*nx+i,j*nx+i+1,(j+1)*nx+i+1,(j+1)*nx+i] for j in range(nz-1) for i in range(nx-1)]
    o=obj('fl',V,F,M_('flg','#8a4ff0',.5,.1));o.parent=e;so=o.modifiers.new('s','SOLIDIFY');so.thickness=.05
    st=[];
    for k in range(10):
        a=math.pi/2+k*math.pi/5;q=.42 if k%2==0 else .19;st.append((1.0+q*math.cos(a),0,1.18+q*math.sin(a)))
    st=[(x,.2*math.sin((x-.08)/1.95*6)*(x-.08)/1.95-.06,z) for x,_,z in st];cx=(1.,.2*math.sin(.92/1.95*6)*.47-.06,1.18)
    V=[cx]+st;F=[[0,1+k,1+(k+1)%10] for k in range(10)];o=obj('st',V,F,M_('fy'),smooth=False);o.parent=e;so=o.modifiers.new('s','SOLIDIFY');so.thickness=.05
json.dump(out,open('r/%s.json'%name,'w'))
# ---- ışık
def sun(rot,e,col,ang):
    l=bpy.data.lights.new('s','SUN');l.energy=e;l.color=srgb(col);l.angle=math.radians(ang);o=bpy.data.objects.new('s',l);o.rotation_euler=[math.radians(x) for x in rot];sc.collection.objects.link(o)
L=S.get('light',{})
sun(L.get('rot',(48,-4,-38)),L.get('e',3.3),L.get('c','#fff0d8'),L.get('a',5));sun((60,0,70),L.get('e2',.7),L.get('c2','#ffc4e6'),30)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(*srgb(L.get('sky','#bfdcff')),1);w.node_tree.nodes['Background'].inputs[1].default_value=L.get('amb',.75)
r=sc.render;r.engine='CYCLES';r.film_transparent=True;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA';r.filepath='/home/claude/climb/r/%s.png'%name
cy=sc.cycles;cy.samples=spp;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=6;cy.device='CPU';cy.use_adaptive_sampling=True;cy.adaptive_threshold=.03;cy.sample_clamp_indirect=4
sc.view_settings.view_transform='Standard'
if len(sys.argv)>4:
    G=[HE[i] for i in S['glow']];cy.samples=6;cy.use_adaptive_sampling=False;cy.max_bounces=1
    for o in sc.objects:
        if o.type=='MESH' and o.parent not in G:o.is_holdout=True
    r.filepath='/home/claude/climb/r/%s_glow.png'%name
bpy.ops.render.render(write_still=True)
