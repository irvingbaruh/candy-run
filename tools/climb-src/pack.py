import numpy as np,json,os,sys
from PIL import Image
from scipy.ndimage import distance_transform_edt,gaussian_filter
OV=24;L=json.load(open('level.json'));B='/home/claude/cg/b/';G='g/a/'
NX,NY=96,150;buf=[];full={}
def fill(D,ok):
    i=distance_transform_edt(~ok,return_distances=True,return_indices=True);return D[i[1][0],i[1][1]]-np.minimum(i[0]*.004,1.5)
def wallw0(D,x,y):
    a=np.linspace(0,6.28,24);return float(np.median([D[min(max(int(y+82*np.sin(q)),0),1547),min(max(int(x+95*np.cos(q)),0),959)] for q in a]))
T=[t for t in range(20) if os.path.exists(B+f'w{t}.png') and os.path.exists(B+f'd{t}.npz')]
for t in T:
    z=np.load(B+f'd{t}.npz');D=fill(z['D'],z['ok']);full[t]=(D,z['ok']);D=D.copy()
    for n in L['nodes']+[dict(u=2.3,v=34.78,k='x')]:
        if n['k'] in('camp','donut'):continue
        y=OV+1500-(n['v']-t*15)*100;x=480+n['u']*100
        if -120<y<1670:
            yy,xx=np.ogrid[:D.shape[0],:960];q=((xx-x)/95)**2+((yy-y)/82)**2<1;D[q]=np.maximum(D[q],wallw0(D,x,y)-.72)
    D=gaussian_filter(D,2.5)
    ys=np.clip(np.round(OV+np.linspace(0,1500,NY+1)).astype(int),0,D.shape[0]-1);xs=np.clip(np.round(np.linspace(0,960,NX+1)).astype(int),0,959)
    buf.append(np.round(D[ys][:,xs]*4000).clip(-32767,32767).astype('<i2'))
    if not os.path.exists(G+f'w{t}.webp') or '-f' in sys.argv:Image.open(B+f'w{t}.png').convert('RGBA').crop((0,OV,960,OV+1500)).save(G+f'w{t}.webp',quality=84,method=6)
import base64;json.dump(dict(d=base64.b64encode(np.concatenate([b.ravel() for b in buf]).tobytes()).decode()),open(G+'wall.json','w'))
def wallw(u,v):
    t=int(v//15)
    if t not in full:return 2.3
    D,ok=full[t];x=int(480+u*100);y=int(OV+1500-(v-t*15)*100);return float(D[min(max(y,0),1547),min(max(x,0),959)])
for n in L['nodes']:
    a=np.linspace(0,6.28,24);n['w']=round(float(np.median([wallw(n['u']+.95*np.cos(q),n['v']+.8*np.sin(q)) for q in a])),3)
# kaba derinlik ızgarası: karakter ve toplar için (0.5 birim)
gv=np.arange(0,len(T)*15,.5);gu=np.arange(-4,4.01,.5);L['gw']=[[round(float(np.median([wallw(u+a,v+b) for a in(-.3,0,.3) for b in(-.2,.2)])),2) for u in gu] for v in gv]
M={}
for k in('cookie','choco','wafer','jelly','gum','cane','donut','marsh'):
    im=Image.open(B+f'h_{k}.png').convert('RGBA');z=np.load(B+f'h_{k}.npz');D=fill(z['D'],z['ok']);w,h=im.size;nx=34 if k=='marsh' else 24;ny=max(8,round(nx*h/w));al=np.asarray(im.getchannel('A'),float)/255
    xs=np.clip(np.round(np.linspace(0,w,nx+1)).astype(int),0,w-1);ys=np.clip(np.round(np.linspace(0,h,ny+1)).astype(int),0,h-1);d=gaussian_filter(D,2)[ys][:,xs]
    big=gaussian_filter((al>.1).astype(float),5)>.02;M[k]=dict(w=w/200,h=h/200,nx=nx,ny=ny,d=[round(float(x),3) for x in d.ravel()],m=[int(big[min(h-1,int((j+.5)*h/ny))-0 if 0 else max(0,int(j*h/ny)):int((j+1)*h/ny)+1,int(i*w/nx):int((i+1)*w/nx)+1].any()) for j in range(ny) for i in range(nx)])
    im.save(G+f'h_{k}.webp',quality=90)
    a=(al>.5).astype(float);pad=40;a=np.pad(a,pad);e=np.clip(gaussian_filter(a,4)*3.2,0,1);hl=np.clip(gaussian_filter(a,16)*2,0,1);ed=np.clip(e-a,0,1);op=np.clip(ed+hl*.7*(1-a)+.16*a,0,1);o=np.zeros((*a.shape,4));ww=np.where(a>0,1,ed/np.maximum(op,1e-4))[...,None].clip(0,1);o[...,:3]=255*ww+np.array([255,226,60])*(1-ww);o[...,3]=op*255
    Image.fromarray(o.astype(np.uint8)).resize((o.shape[1]//2,o.shape[0]//2),Image.LANCZOS).save(G+f'g_{k}.webp',quality=85)
json.dump(dict(L=L,H=M,NX=NX,NY=NY,T=T),open('src/data.json','w'),separators=(',',':'));print(T,os.path.getsize('src/data.json'),[os.path.getsize(G+f'w{t}.webp')//1000 for t in T],[n['w'] for n in L['nodes']][:20])
