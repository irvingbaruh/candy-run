# altı karakterin uzuvları + renk maskeleri: a/p_<ad>.webp, a/p_<ad>_m.webp, src/chars.json
from PIL import Image,ImageDraw,ImageFilter
import numpy as np,json,re
exec(open('parts.py').read().split("P=dict(")[0])
C='/home/claude/candy-run/a/';J={};FH={'boy':432,'man':477,'girl':468,'c4':355,'c5':380,'c6':365}
HJ=json.loads(re.search(r'const D=(\{.*?\}),N=',open('/home/claude/candy-run/world/hats.js').read(),re.S)[1])
def frame(n,s,i):
    im=Image.open(f'{C}{n}{s}.webp').convert('RGBA');h=FH[n];k=im.width/2048
    c=im.crop((round(i%8*256*k),round(i//8*h*k),round((i%8*256+256)*k),round((i//8*h+h)*k)));return c.resize((256,h),Image.LANCZOS) if k!=1 else c
def hatpos(n,i,f,cx,ys):
    d=HJ[n]['b'];u=d[3];x=d[0]/2+d[5][i*2]-1.2*u;y=d[5][i*2+1]+d[4]-1.7*u;s=2.4*u;return[129+(x-cx)*f,173+(y-ys)*f,s*f]
def sheet(n,P,Pm,meta):
    W=Image.new('RGBA',(640,300),(0,0,0,0));M=Image.new('RGB',(640,300));x=2;o={}
    for k,(im,org) in P.items():
        W.paste(im,(x,2));M.paste(Pm[k],(x,2));o[k]=dict(r=[x,2,im.width,im.height],o=[round(org[0],1),round(org[1],1)]);x+=im.width+6
    print(n,x);assert x<=640
    M=Image.fromarray((np.array(M)*(np.array(W)[...,3:]>0)).astype(np.uint8))
    W.save(f'g/a/p_{n}.webp',quality=92);M.resize((320,150),Image.LANCZOS).save(f'g/a/p_{n}_m.webp',quality=90);J[n]={**o,**meta};return W
S=[]
# --- boy: eldeki kesim, maskesiyle
Am=frame('boy','_b_m',3);Bm=frame('boy','_a_m',3)
def rgb(m):return m.convert('RGB')
def part(im,mk,b):return(im.crop(b),(b[0],b[1])),rgb(mk).crop(b)
am=rgb(Am).rotate(15.9,Image.BICUBIC,center=(166,160));
pc={'head':part(head,Am,(50,0,184,162)),'tor':part(tor,Bm,(80,146,176,318)),'legL':part(legL,Bm,(76,296,124,412)),'legR':part(legR,Bm,(130,296,178,412)),'arm':((armc,(136,24)),am.crop((136,24,196,184)))}
S.append(sheet('boy',{k:v[0] for k,v in pc.items()},{k:v[1] for k,v in pc.items()},dict(shd=[[95,173],[163,173]],hip=[[101,302],[154,302]],hp=[128,157],leg=98,hat=hatpos('boy',3,1,129,173))))
# --- ötekiler
CF=dict(
 man=dict(i=0,f=.97,cx=130,ys=172,neck=150,tx=(89,169),wa=312,hip=(107,151,290),shd=(97,162),feet=446,hx=(68,186)),
 girl=dict(i=0,f=1.0,cx=128,ys=176,neck=150,tx=(90,166),wa=312,hip=(107,149,290),shd=(99,157),feet=443,hx=(60,182)),
 c4=dict(i=1,f=1.3,cx=128,ys=175,neck=157,tx=(101,155),wa=246,hip=(113,143,240),shd=(105,151),feet=341,hx=(50,200)),
 c5=dict(i=1,f=1.28,cx=128,ys=183,neck=165,tx=(99,157),wa=265,hip=(113,145,257),shd=(104,152),feet=364,hx=(70,190)),
 c6=dict(i=1,f=1.3,cx=126.5,ys=181,neck=161,tx=(98,155),wa=258,hip=(111,142,250),shd=(103,150),feet=350,hx=(70,190)))
def armof():
    im=frame('c6','_b',5);mk=rgb(frame('c6','_b_m',5));q=4
    poly=[(56,8),(96,8),(96,30),(91,46),(94,60),(97.5,75),(100.5,90),(106,102),(112,110),(113,121),(106,125),(98,121),(90,105),(81,90),(75,70),(72,46),(56,28)]
    m=Image.new('L',(im.width*q,im.height*q),0);ImageDraw.Draw(m).polygon([(x*q,y*q) for x,y in poly],fill=255);m=m.resize(im.size,Image.LANCZOS)
    z=np.array(im);z[...,3]=(z[...,3].astype(float)*np.array(m)/255).astype(np.uint8);im=Image.fromarray(z)
    px,py=102.5,112;ang=np.degrees(np.arctan2(px-79,py-34));k=104/np.hypot(px-79,py-34)
    def go(t,mode):
        t=t.rotate(-ang,Image.BICUBIC,center=(px,py));x0=px-30/k;y0=py-136/k;t=t.transform((60,160),Image.AFFINE,(1/k,0,x0,0,1/k,y0),Image.BICUBIC);return t.transpose(Image.FLIP_LEFT_RIGHT)
    return go(im,0),go(mk,0)
def recolor(a,m,sleeve,skin):
    p=np.array(a).astype(float);al=p[...,3];yy,xx=np.mgrid[0:160,0:60];g=np.clip((yy-45)/3,0,1)   # bilekten aşağısı kol
    l=(p[...,:3]@[.299,.587,.114]);on=(al>200)
    sk=np.median(l[on&(yy<40)]);rs=np.clip(l/sk,.55,1.25)[...,None]*np.array(skin) if skin else p[...,:3]
    x0=np.array([np.nonzero(r>60)[0].min() if (r>60).any() else 0 for r in al]);x1=np.array([np.nonzero(r>60)[0].max() if (r>60).any() else 1 for r in al])
    t=(xx-x0[:,None])/np.maximum(1,(x1-x0)[:,None]);sh=.74+.36*np.sin(np.clip(t*.86+.12,0,1)*np.pi);fold=1+.02*np.sin(yy*.33+xx*.1);cuff=np.where((yy>46)&(yy<53),.88,1)
    sl=(sh*fold*cuff)[...,None]*np.array(sleeve);p[...,:3]=np.clip(rs*(1-g[...,None])+sl*g[...,None],0,255)
    M=np.array(m).astype(float);M=M*(1-g[...,None])*0+g[...,None]*np.array([0,255,0]);return Image.fromarray(p.astype(np.uint8)),Image.fromarray(M.astype(np.uint8))
for n,c in CF.items():
    im=frame(n,'_b',c['i']);mk=rgb(frame(n,'_b_m',c['i']));a=np.array(im);m=np.array(mk).astype(int);H=im.height;yy,xx=np.mgrid[0:H,0:256];f=c['f']
    hair=np.clip(m[...,0]-np.minimum(m[...,0],m[...,2]),0,255)
    hm=(yy<c['neck'])&(xx>c['hx'][0])&(xx<c['hx'][1])
    if n=='man':hm&=~((xx>167)&(yy>132))
    if n=='girl':hm=(hm&~((yy>150)))|((hair>60)&(yy<266))
    tm=(yy>=c['neck']-6)&(yy<c['wa'])&(xx>=c['tx'][0])&(xx<=c['tx'][1])
    if n!='girl':tm&=~((hair>90)&(yy<c['neck']))
    mid=(c['hip'][0]+c['hip'][1])/2;l0=(yy>=c['hip'][2]-8)&(yy<c['feet'])
    def soft(k):return np.array(Image.fromarray((k*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.7)))/255.
    P={};Pm={}
    for k,q in(('head',hm),('tor',tm),('legL',l0&(xx<mid)),('legR',l0&(xx>=mid))):
        z=a.copy();z[...,3]=(z[...,3]*soft(q)*(q|True)).astype(np.uint8);al=z[...,3]>12
        ys=np.nonzero(al.any(1))[0];xs=np.nonzero(al.any(0))[0];b=(int(xs[0])-1,int(ys[0])-1,int(xs[-1])+2,int(ys[-1])+2)
        pi=Image.fromarray(z).crop(b);s=(round(pi.width*f),round(pi.height*f));P[k]=(pi.resize(s,Image.LANCZOS),(129+(b[0]-c['cx'])*f,173+(b[1]-c['ys'])*f));Pm[k]=mk.crop(b).resize(s,Image.LANCZOS)
    r,mm=armof();SL=dict(man=((250,160,22),(132,74,48)),girl=((136,76,224),(240,178,150)),c4=((226,104,66),(122,68,48)),c5=((198,196,50),(244,200,182)),c6=((34,134,84),None))[n]
    r,mm=recolor(r,mm,*SL)
    P['arm']=(r,(0,0));Pm['arm']=mm
    X=lambda x:129+(x-c['cx'])*f;Y=lambda y:173+(y-c['ys'])*f
    S.append(sheet(n,P,Pm,dict(shd=[[X(c['shd'][0]),173],[X(c['shd'][1]),173]],hip=[[X(c['hip'][0]),Y(c['hip'][2])],[X(c['hip'][1]),Y(c['hip'][2])]],hp=[129,Y(c['neck'])],leg=(c['feet']-14-c['hip'][2])*f,hat=hatpos(n,c['i'],f,c['cx'],c['ys']))))
json.dump(J,open('src/chars.json','w'))
V=Image.new('RGB',(1280,900),(120,150,190))
for i,w in enumerate(S):V.paste(w,(i%2*640,i//2*300),w)
V.save('/tmp/s/p.jpg')
# arkadan şapkalar
h=Image.open('/home/claude/candy-run/world/k/hats2.webp').convert('RGBA');W=Image.new('RGBA',(576,144),(0,0,0,0))
for i,k in enumerate(['cowboy','party','crown','wizard']):W.paste(h.crop((0,(i*2+1)*144,144,(i*2+1)*144+144)),(i*144,0))
W.save('g/a/hatsb2.webp',quality=90);W2=Image.new('RGB',W.size,(120,150,190));W2.paste(W,(0,0),W);W2.save('/tmp/s/q.jpg')
