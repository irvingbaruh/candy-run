import numpy as np
from PIL import Image
N=512;rng=np.random.default_rng(7)
def fbm(beta,lo=1,hi=256):
    f=np.fft.fftfreq(N)*N;r=np.hypot(*np.meshgrid(f,f));a=np.where((r>=lo)&(r<=hi),1/np.maximum(r,1)**beta,0)
    x=np.real(np.fft.ifft2(np.fft.fft2(rng.standard_normal((N,N)))*a));return (x-x.mean())/(x.std()+1e-9)
def spots(n,r0,r1,soft=1.5):
    m=np.zeros((N,N));yy,xx=np.mgrid[0:N,0:N]
    for _ in range(n):
        cx,cy=rng.uniform(0,N,2);r=r0+(r1-r0)*rng.random()**2;k=int(r+3)
        ix=(np.arange(-k,k+1)+int(cx))%N;iy=(np.arange(-k,k+1)+int(cy))%N
        dx=np.arange(-k,k+1)+int(cx)-cx;dy=np.arange(-k,k+1)+int(cy)-cy
        d=np.hypot(*np.meshgrid(dx,dy));v=np.clip((r-d)/soft,0,1)*np.sqrt(np.clip(1-(d/(r+1))**2,0,1))
        m[np.ix_(iy,ix)]=np.maximum(m[np.ix_(iy,ix)],v)
    return m
def hexc(h):return np.array([int(h[i:i+2],16) for i in (1,3,5)],float)
def mix(a,b,t):t=np.clip(t,0,1)[...,None];return a*(1-t)+b*t
def save(name,col,h,strength):
    gy=(np.roll(h,-1,0)-np.roll(h,1,0));gx=(np.roll(h,-1,1)-np.roll(h,1,1))
    n=np.dstack([-gx*strength,gy*strength,np.ones_like(h)]);n/=np.linalg.norm(n,axis=2,keepdims=True)
    Image.fromarray(np.clip(col,0,255).astype(np.uint8)).save(f'a/t_{name}.webp',quality=86)
    Image.fromarray(((n*.5+.5)*255).astype(np.uint8)).save(f'a/t_{name}_n.webp',quality=88)
def base(c): return np.ones((N,N,3))*hexc(c)
# bisküvi: pişmiş renk lekeleri, gözenekler, kırıntılar
def biscuit(name,mid,dark,light,pores,crumbs):
    big=fbm(2.2,2,40);fine=fbm(1.0,20,200);p=spots(pores,2,9);c=spots(crumbs,1.5,5)
    col=mix(base(mid),hexc(dark),big*.45+.1);col=mix(col,hexc(light),-big*.4+fine*.22);col=mix(col,hexc(dark)*.55,p*.85);col=mix(col,hexc(light)*1.08,c*.7)
    h=fine*.35+big*.5-p*3+c*2.2;save(name,col,h,.9)
biscuit('biscuit','#b8762f','#7a4214','#e5ad5c',420,500)
biscuit('dough','#e2a04a','#a9631f','#ffd68a',260,120)
# kurabiye: çatlaklar
big=fbm(2.4,3,30);fine=fbm(1.1,16,180);ridge=np.abs(fbm(2.0,5,60));crack=np.clip(1-ridge*6,0,1)*(fbm(2,2,14)>-.3);p=spots(300,2,8);c=spots(700,1.5,5)
col=mix(base('#d2954c'),hexc('#8f5620'),big*.5+fine*.15);col=mix(col,hexc('#f3c47c'),-big*.45+c*.6);col=mix(col,hexc('#6a3a12'),crack*.85+p*.5)
save('cookie',col,big*1.6+fine*.4-crack*3.5-p*2+c*1.6,1.0)
# waffle: çıtır ızgara gözenekleri
big=fbm(2.2,2,40);fine=fbm(.9,30,220);p=spots(900,1,5)
col=mix(base('#dd9436'),hexc('#9a540f'),big*.55+.05);col=mix(col,hexc('#ffc766'),-big*.4+fine*.28);col=mix(col,hexc('#7c3f08'),p*.7)
save('waffle',col,fine*.6+big*.7-p*2,.9)
# oreo: kakao tanesi
fine=fbm(.7,30,220);mid=fbm(1.6,8,80);p=spots(900,1,4.5);c=spots(500,1,3.5)
col=mix(base('#33190f'),hexc('#150805'),mid*.4+p*.7);col=mix(col,hexc('#6d4130'),fine*.38+c*.65-.05)
save('oreo',col,fine*.8+mid*.7-p*2.4+c*1.8,1.0)
# şeker tozlu marshmallow / pudra yüzeyi (renk malzemeden çarpılır)
soft=fbm(2.6,2,20);fine=fbm(.6,40,230);c=spots(1500,.8,2.8,1)
col=mix(base('#e9e6e4'),hexc('#c9c4c4'),soft*.28+.05);col=mix(col,hexc('#ffffff'),c*.9+fine*.2)
save('sugar',col,soft*.8+fine*.25+c*1.3,.8)
# macaron kabuğu: ince gözenekli
p=spots(1600,.8,3.2,1);fine=fbm(1.2,20,200);soft=fbm(2.4,2,24)
col=mix(base('#eeeaea'),hexc('#b9b2b2'),p*.75+soft*.2);col=mix(col,hexc('#ffffff'),fine*.25)
save('shell',col,-p*2+fine*.5+soft*.4,.8)
# krema / glazür: hafif dalga (renk malzemeden)
a=fbm(2.8,2,18);b=fbm(2.2,6,50)
col=mix(base('#f4f2f2'),hexc('#cfcaca'),a*.25);col=mix(col,hexc('#ffffff'),b*.3)
save('glaze',col,a*3+b*.7,.55)
