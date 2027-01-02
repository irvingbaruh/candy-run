# dokular: RG = normal, B = oyuk (gölge) ; ayrı renk dokusu gerekenler a/c_*.webp
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, map_coordinates
rng=np.random.default_rng(4);N=1024
def noise(sx,sy=None,n=N):
    sy=sy or sx;f=gf(rng.standard_normal((n,n)),(sy,sx),mode='wrap');return (f-f.mean())/f.std()
def warp(h,dx,dy):
    y,x=np.mgrid[0:N,0:N];return map_coordinates(h,[(y+dy)%N,(x+dx)%N],order=1,mode='grid-wrap')
def save(name,h,k,cav=1.,cs=6,n=N,q=90):
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))*k;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*k;z=1/np.sqrt(gx*gx+gy*gy+1)
    c=h-gf(h,cs,mode='wrap');c=np.clip(.72+c/(c.std()*4+1e-6)*cav*.28,0,1)
    a=np.stack([-gx*z*.5+.5,gy*z*.5+.5,c],-1);Image.fromarray((np.clip(a,0,1)*255).astype('uint8')).resize((n,n),3).save(f'a/{name}.webp',quality=q)
# krema: spatula izleri, kabarcık delikleri
st=noise(30,5);dx,dy=noise(85)*120,noise(85)*120
h=warp(st,dx,dy)*.55+warp(noise(70,13),dx,dy)*1.5+noise(30)*1.1+noise(1.2)*.03
pit=np.zeros((N,N));
for _ in range(260):
    x,y=rng.integers(0,N,2);r=rng.uniform(1.5,5);yy,xx=np.mgrid[-12:13,-12:13];g=np.exp(-(xx**2+yy**2)/r**2);pit[np.ix_((y+np.arange(-12,13))%N,(x+np.arange(-12,13))%N)]+=g
save('n_frost',h-pit*.9,.5,.8)
# fondan karo yüzeyi: hafif dalga, şeker tozu
g=noise(1.3);grain=np.where(g>1.5,g-1.5,0);save('n_sugar',noise(22)*.35+gf(grain,.7)*3+noise(5)*.06,.5,.5,3)
# sert şeker / sır: hafif dalga ve minik kabarcık
save('n_glaze',noise(34)*.9+noise(12)*.16+noise(.9)*.012,.6,.4,10,512)
# sünger kek
por=np.zeros((N,N))
for r,c in((9,420),(5,1900),(2.6,6500)):
    p=np.zeros((N,N));p[rng.integers(0,N,c),rng.integers(0,N,c)]=1;b=gf(p,(r*.8,r),mode='wrap');por+=np.clip(b/b.max()*2.4,0,1)*(r/9)**.5
h=-por*2.2+noise(2)*.28+noise(7)*.35;save('n_sponge',h,.55,1.15,7)
c=np.clip(.62+gf(h,1,mode='wrap')*.13+noise(40)*.03,0,1)[...,None];col=np.array([.55,.3,.12])*(1-c)+np.array([1,.83,.52])*c
Image.fromarray((np.clip(col,0,1)*255).astype('uint8')).save('a/c_sponge.webp',quality=86)
# gofret: derin kareler, kızarmış kenarlar
M=128;y,x=np.mgrid[0:N,0:N];u=np.abs((x%M)/M-.5)*2;v=np.abs((y%M)/M-.5)*2;e=np.maximum(u,v);wall=1/(1+np.exp(-(e-.72)*16))
h=wall*16+noise(3)*.35+noise(1)*.16;save('n_waffle',h,.28,1.2,14)
t=np.clip(.35+wall*.4+noise(30)*.07+noise(2)*.05-np.exp(-((e-.72)/.1)**2)*.22,0,1)[...,None];col=np.array([.5,.24,.07])*(1-t)+np.array([1,.74,.34])*t
Image.fromarray((np.clip(col,0,1)*255).astype('uint8')).save('a/c_waffle.webp',quality=86)
# hamur: kızarmış donut
h=noise(3)*.5+noise(14)*.8+noise(1)*.2;save('n_dough',h,.4,.8,8,512)
t=np.clip(.55+noise(36)*.13+noise(4)*.06,0,1)[...,None];col=np.array([.62,.33,.11])*(1-t)+np.array([.99,.74,.4])*t
Image.fromarray((np.clip(col,0,1)*255).astype('uint8')).resize((512,512),3).save('a/c_dough.webp',quality=86)
T=Image.new('RGB',(1600,540))
for i,n in enumerate(['n_frost','n_sugar','n_glaze','n_sponge','c_sponge','n_waffle','c_waffle','c_dough']):T.paste(Image.open(f'a/{n}.webp').convert('RGB').resize((396,268)),(i%4*400,i//4*270))
T.save('/home/claude/t/tx.png')
