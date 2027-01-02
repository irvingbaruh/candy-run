import numpy as np,json,os,sys,base64
from PIL import Image
from scipy.ndimage import distance_transform_edt,gaussian_filter
OV=24;L=json.load(open('level.json'));B='/home/claude/cg/b2/';G='g/a/'
NX,NY=120,188;buf=[];full={}
def fill(D,ok):
    i=distance_transform_edt(~ok,return_distances=True,return_indices=True);return D[i[1][0],i[1][1]]-np.minimum(i[0]*.004,1.5)
def ring(D,x,y,a=100,b=68):
    q=np.linspace(0,6.28,24);return float(np.median([D[min(max(int(y+b*np.sin(t)),0),1547),min(max(int(x+a*np.cos(t)),0),959)] for t in q]))
T=[t for t in range(20) if os.path.exists(B+f'w{t}.png') and os.path.exists(B+f'd{t}.npz')]
HO=[n for n in L['nodes'] if n['k'] not in('camp','donut','drop','jelly')]+[dict(L['chest'],k='x')]
for t in T:
    z=np.load(B+f'd{t}.npz');D=fill(z['D'],z['ok']);full[t]=(D,z['ok']);D=D.copy()
    for n in HO:
        y=OV+1500-(n['v']-t*15)*100;x=480+n['u']*100
        if -120<y<1670:
            yy,xx=np.ogrid[:D.shape[0],:960];q=((xx-x)/92)**2+((yy-y)/58)**2<1;D[q]=np.maximum(D[q],ring(D,x,y)-.85)
    D=gaussian_filter(D,1.6)
    ys=np.clip(np.round(OV+np.linspace(0,1500,NY+1)).astype(int),0,D.shape[0]-1);xs=np.clip(np.round(np.linspace(0,960,NX+1)).astype(int),0,959)
    buf.append(np.round(D[ys][:,xs]*4000).clip(-32767,32767).astype('<i2'))
    Image.open(B+f'w{t}.png').convert('RGBA').crop((0,OV,960,OV+1500)).save(G+f'r{t}.webp',quality=86,method=6)
json.dump(dict(d=base64.b64encode(np.concatenate([b.ravel() for b in buf]).tobytes()).decode()),open(G+'rock.json','w'))
def at(u,v):
    t=int(v//15)
    if t not in full or v<0:return 2.3
    D,ok=full[t];x=int(480+u*100);y=int(OV+1500-(v-t*15)*100);return float(D[min(max(y,0),1547),min(max(x,0),959)])
for n in L['nodes']:
    if n['k']=='camp':n['w']=round(max(at(u,n['v']-.18) for u in(-.6,0,.6)),3);n['wb']=round(float(np.median([at(u,n['v']+.9) for u in(-1,-.5,0,.5,1)])),3);continue
    a=np.linspace(0,6.28,24);rx,ry=(.98,.66) if n['k'] not in('drop','jelly') else (.3,.25);n['w']=round(float(np.median([at(n['u']+rx*np.cos(q),n['v']+ry*np.sin(q)) for q in a])),3)
c=L['chest'];c['w']=round(float(np.median([at(c['u']+.95*np.cos(q),c['v']+.8*np.sin(q)) for q in np.linspace(0,6.28,24)])),3)
# duvar derinliği ızgarası (0.25 birim): eller, ayaklar, toplar
gv=np.arange(0,len(T)*15,.25);gu=np.arange(-4,4.01,.25);L['gw']=[[round(float(np.median([at(u+a,v+b) for a in(-.1,0,.1) for b in(-.1,0,.1)])),2) for u in gu] for v in gv]
if T:json.dump(dict(L=L,NX=NX,NY=NY,T=T),open('src/data.json','w'),separators=(',',':'))
print(T,os.path.getsize('src/data.json'),os.path.getsize(G+'rock.json'),[os.path.getsize(G+f'r{t}.webp')//1000 for t in T],[(n['i'],n['w'],n.get('wb')) for n in L['nodes'] if n['k']=='camp'])
for v in np.arange(112,116.6,.3):print(round(v,1),[round(at(u,v),2) for u in(-1.5,-.8,0,.8,1.5)],end=' ')
