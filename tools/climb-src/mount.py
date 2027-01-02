exec(open('bake2.py').read())
TOP=L['top'];Zs=lambda v:(v+0)/cT   # v ~ z*cosT + y*sinT; y=-r
DZ=.0145;R0=3.55
ZT=(TOP+.2)/cT+.1
def rad(z):
    r=R0-.35*(z/120);t=np.clip((z-(ZT-7))/7,0,1);r=r*(1-.36*t**1.6);return r*np.sqrt(np.clip(1-np.clip((z-(ZT-.75))/.75,0,1)**2,0,1))
nz=int((ZT+3)/DZ);z=np.linspace(-3,ZT*.99995,nz);nu=800;th=np.linspace(-1.75,1.75,nu);Rm=3.3;FL=.7
NP='hf2.npz'
def n2v(z,th):y=-rad(z)*np.cos(th)*FL;return z*cT+y*sT
def uv2(u,v):   # oyun (u,v) -> (th,z)
    zz=v/cT+R0*FL*sT/cT
    for _ in range(12):
        r=rad(np.array(zz))+1e-6;t=math.asin(max(-.97,min(.97,u/float(r))));zz+=(v-float(n2v(np.array(zz),t)))/cT
    return t,zz
if not os.path.exists(NP):
    rg=np.random.default_rng(5);cell=(z[1]-z[0]+3.5*Rm/nu)/2
    def noise(c,sd,ax=None):
        # kaba ızgarada üret, büyüt: hızlı
        from scipy.ndimage import zoom
        f=max(1,int(c/2.5));a=np.random.default_rng(sd).standard_normal((nz//f+2,nu//f+2)).astype(np.float32);a=gaussian_filter(a,c/f)
        if f>1:
            zi=np.linspace(0,a.shape[0]-1.01,nz);ui=np.linspace(0,a.shape[1]-1.01,nu);i=zi.astype(int);j=ui.astype(int);fi=(zi-i)[:,None].astype(np.float32);fj=(ui-j)[None].astype(np.float32)
            a=(a[i][:,j]*(1-fi)+a[i+1][:,j]*fi)*(1-fj)+(a[i][:,j+1]*(1-fi)+a[i+1][:,j+1]*fi)*fj
        else:a=a[:nz,:nu]
        return a/a.std()
    Z=z[:,None].astype(np.float32);T=th[None].astype(np.float32);fade=sm((ZT-Z)/1.5)
    d=(noise(1.5/cell,1)*.16+noise(.5/cell,2)*.03)*fade+noise(.13/cell,3)*.006
    CV=[L['nodes'][i]['v'] for i in L['camps']];zc=[uv2(0,v-.25)[1] for v in CV]
    zi=(np.arange(nz)*(z[1]-z[0])-3)[:,None].astype(np.float32);X=(th*Rm)[None].astype(np.float32)+noise(.9/cell,31)*.10;Y=Z+noise(.9/cell,32)*.09
    def vor(cw,ch,sd):
        gx=np.floor(X/cw).astype(np.int32);gy=np.floor(Y/ch).astype(np.int32);rg=np.random.default_rng(sd);NJ=int((ZT+12)/ch)+8;NI=64;jx=rg.uniform(.12,.88,(NJ,NI)).astype(np.float32);jy=rg.uniform(.12,.88,(NJ,NI)).astype(np.float32)
        f1=np.full((nz,nu),9e9,np.float32);f2=f1.copy();idx=np.zeros((nz,nu),np.int32);cx=np.zeros((nz,nu),np.float32);cy=cx.copy()
        for a_ in(-1,0,1):
            for b_ in(-1,0,1):
                i=(gx+a_+32)%NI;j=np.clip(gy+b_+int(5/ch)+2,0,NJ-1);px=(gx+a_+jx[j,i])*cw;py=(gy+b_+jy[j,i])*ch;q=np.hypot((X-px)/cw,(Y-py)/ch)*min(cw,ch)
                m=q<f1;f2=np.where(m,f1,np.minimum(f2,q));idx=np.where(m,j*NI+i,idx);cx=np.where(m,px,cx);cy=np.where(m,py,cy);f1=np.where(m,q,f1)
        R_=np.random.default_rng(sd+1);n=NJ*NI;return f1,f2-f1,X-cx,Y-cy,R_.random(n).astype(np.float32)[idx],R_.uniform(-1,1,n).astype(np.float32)[idx],R_.uniform(-1,1,n).astype(np.float32)[idx],R_.random(n).astype(np.float32)[idx]
    def rock(cw,ch,sd,off,tilt,bev,gr):
        f1,e,x_,y_,o,tx,ty,cc=vor(cw,ch,sd);k=sm(e/bev);return (off*o+tilt*(tx*x_+ty*y_)+.05)*k-gr*(1-sm(e/.13)),cc,1-sm(e/.16)
    def bars(w,h,sd):
        rw=np.floor(Y/h).astype(np.int32);xx=X/w+.5*(rw%2);cl_=np.floor(xx).astype(np.int32);fx=np.minimum(xx-cl_,1-(xx-cl_))*w;fy=np.minimum(Y/h-rw,1-(Y/h-rw))*h;e=np.minimum(fx,fy);R_=np.random.default_rng(sd);T_=R_.random(4096).astype(np.float32);hh=((rw*131+cl_*977)%4096);o=T_[hh];c2=T_[(hh*7+13)%4096]
        return .36*o*sm(e/.07)+.085*np.clip((e-.03)/.17,0,1)-.10*(1-sm(e/.05)),c2,1-sm(e/.08)
    w1=1-sm((Z-zc[1])/.1+.5);w2=sm((Z-zc[1])/.1+.5)*(1-sm((Z-zc[2])/.1+.5));w3=sm((Z-zc[2])/.1+.5)*(1-sm((Z-zc[3])/.1+.5));w4=sm((Z-zc[3])/.1+.5)*(1-sm((Z-zc[4])/.1+.5));ice=sm((Z-zc[4])/.1+.5);choc=w3+w4
    r1,c1,g1=rock(1.75,1.25,41,.34,.16,.34,.07);r2,c2,g2=rock(1.25,1.75,51,.38,.2,.24,.08);r3,c3,g3=bars(1.18,.84,61);r4,c4,g4=bars(.98,1.12,71)
    f1,e5,x5,y5,o5,_,_,c5=vor(2.3,1.9,81);r5=.42*np.sqrt(np.clip(1-(f1/1.25)**2,0,1))*(.6+.5*o5);g5=1-sm(e5/.3)
    mel=sm((noise(1.3/cell,33)-.55)/.35);   # eriyip düzleşmiş çikolata
    r3=r3*(1-mel)+.24*mel;r4=r4*(1-mel)+.24*mel;g3=g3*(1-mel);g4=g4*(1-mel)
    d=d+(w1*r1+w2*r2+w3*r3+w4*r4)*fade+ice*r5*fade
    def P3(a_,b_,c_):return [np.array(srgb(q),np.float32) for q in(a_,b_,c_)]
    def tone(pal,t):t=t[...,None];return np.where(t<.5,pal[0]+(pal[1]-pal[0])*t*2,pal[1]+(pal[2]-pal[1])*(t*2-1))
    shade=w1[...,None]*tone(P3('#f58bb4','#fba6c6','#ffc6da'),c1)+w2[...,None]*tone(P3('#6fcfae','#8fdfc0','#c0f2d8'),c2)+w3[...,None]*tone(P3('#7c4424','#945530','#ad6c40'),c3)+w4[...,None]*tone(P3('#4a2617','#5f3320','#74432b'),c4)+ice[...,None]*tone(P3('#a3a4f2','#b9b4f8','#d6ccff'),c5*.6+.4*sm(noise(.8/cell,34)*.5+.5))
    gv=w1*g1+w2*g2+w3*g3+w4*g4+ice*g5*.5;shade=shade*(1-.2*gv)[...,None]
    shade=shade.astype(np.float32)
    cav=np.zeros((nz,nu),np.float32);rr=rad(z)
    HO=[(n['u'],n['v']-.03,.78,.44) for n in L['nodes'] if n['k'] not in('camp','donut','drop','jelly')]+[(L['chest']['u'],L['chest']['v'],.74,.64)]
    for x,y,a,b in HO:
        t,zz=uv2(x,y);r=float(rad(np.array(zz)));i0=int((zz-1.3+3)/(z[1]-z[0]));i1=int((zz+1.3+3)/(z[1]-z[0]));s=slice(max(0,i0),i1);zl=z[s][:,None]
        du=(np.sin(T)-math.sin(t))*r;dv=(zl-zz);an=np.arctan2(dv,du);rho=np.hypot(du/a,dv/b)*(1+.05*np.sin(3*an+x)+.03*np.sin(5*an+y));k=sm((1.14-rho)/.34)
        d[s]+=(-1.0*k+.09*np.exp(-((rho-1.17)/.16)**2)).astype(np.float32);cav[s]=np.maximum(cav[s],sm((1.08-rho)/.2))
    shade*=(1-.42*cav)[...,None]
    M=np.zeros((nz,nu),bool);gl=np.zeros((nz,nu,4),np.float32);x=th*Rm
    def glz(zz):return ('#fff0e0',.55) if zz<zc[1]-1 else ('#ff86b4',.62) if zz<zc[2]-1 else ('#f5a930',.72) if zz<zc[3]-1 else ('#ee3f78',.7) if zz<zc[4]-1 else ('#f4f5ff',.55) if zz<zc[4]+15 else ('#fff3ea',.55)
    LE=[(q,70,.8) for q in zc]+[(zc[0]+9.2,45,.26),(zc[1]+7.1,50,.28),(zc[1]+16.5,45,.28),(zc[2]+12.6,45,.28),(zc[3]+15.2,50,.3)]
    LE.sort();edges=[-9]+[ (LE[i][0]+LE[i+1][0])/2 for i in range(len(LE)-1)]+[1e9]
    for (zl,ln,step),e0,e1 in zip(LE,edges,edges[1:]):
        h,g=glz(zl+.1);w=((z>=e0)&(z<e1));gl[w]=(*srgb(h),g)
        r0=np.random.default_rng(int(zl*10));n1=gaussian_filter1d(r0.standard_normal(nu),nu*.1,mode='reflect');n1/=n1.std();camp=any(abs(zl-q)<.01 for q in zc);line=zl+n1*(.07 if camp else .25)
        dr=np.zeros(nu);p=x[0]
        while p<x[-1]:
            wd=r0.uniform(.2,.36);l=r0.uniform(.12,1)**1.3*ln/50;dr=np.maximum(dr,np.where(abs(x-p)<wd,l-wd+np.sqrt(np.maximum(0,wd**2-(x-p)**2)),0));p+=wd*r0.uniform(1.5,2.3)
        dr+=.16;s=slice(max(0,int((zl-4+3)/(z[1]-z[0]))),int((zl+2+3)/(z[1]-z[0])));Zl=z[s][:,None]
        line=zl+n1*(.02 if camp else .22);prof=step*sm((line-Zl)/.10+.5)*(1-sm((line-Zl-.34)/.75)) if camp else step*sm((line-Zl)/.16+.5)-step*sm((line-Zl)/1.9);d[s]=d[s]*(1-(.85*np.exp(-((line-Zl)/.9)**2) if camp else 0))+prof.astype(np.float32);M[s]|=(Zl<line+.24)&(Zl>line-dr)
    # zirve kreması
    r0=np.random.default_rng(77);zcap=ZT-3.4;dr=np.zeros(nu);p=x[0]
    while p<x[-1]:
        wd=r0.uniform(.2,.36)*1.1;l=r0.uniform(.1,1)**1.3*2.2;dr=np.maximum(dr,np.where(abs(x-p)<wd,l-wd+np.sqrt(np.maximum(0,wd**2-(x-p)**2)),0));p+=wd*r0.uniform(1.5,2.2)
    M|=Z>zcap-dr;gl[z>zcap-3]=(*srgb('#f6ece6'),.5)
    # buz yolu
    i0,i1=[uv2(0,v)[1] for v in L['ice']];hw=1.45*(1+.07*np.sin(Z*1.7))*np.sqrt(np.clip((Z-i0+.3)/.9,0,1))*np.sqrt(np.clip((i1+.5-Z)/.5,0,1));cx=.28*np.sin(Z*.7);FLW=(abs(T*Rm-cx)<hw)&(Z>i0-.3)&(Z<i1+.5)
    d[FLW]*=.5;M|=FLW;ff=gaussian_filter(FLW.astype(np.float32),1.5)[...,None];gl=gl*(1-ff)+np.array((*srgb('#7fd4ff'),.78),np.float32)*ff
    M&=~(cav>.55);dt=(distance_transform_edt(M)*cell).astype(np.float32);q=np.where(M,.19*np.sqrt(np.clip(1-(1-np.minimum(dt/.2,1))**2,0,1)),0)
    soft=1-np.maximum(choc[:, :1]*0+((Z>zc[2]-.5)&(Z<zc[4]-.5)),0)
    q=q+np.where(M&~FLW,.016*soft*np.sin((dt+.05*noise(.25/cell,6))*2*np.pi/.13)*np.exp(-((dt-.2)/.22)**2)*sm(dt/.1),0)
    ds=gaussian_filter(d,.07/cell);mk=gaussian_filter(M.astype(np.float32),.05/cell);d=d*(1-mk)+ds*mk+q;al=sm(dt/.03)
    np.savez(NP,d=d.astype(np.float32),shade=shade,al=al.astype(np.float32),gl=gl,cav=cav,dt=dt,choc=(choc*np.ones((1,nu))).astype(np.float32),ice=(ice*np.ones((1,nu))).astype(np.float32),flw=FLW,zc=np.array(zc))
    print('hf',nz,nu,cell)
if __name__=='__main__' and len(sys.argv)>1:
    Q=np.load(NP);Q={k:Q[k] for k in Q.files};setup(int(sys.argv[2]));os.makedirs('b2',exist_ok=True)
    M3=mat('mt',rough=.8,sss=.12);texmat3(M3);TH=1500;OV=24;WP=960
    def part(v0,v1):
        a=max(0,int((v0/cT+R0*FL*sT-1.2+3)/(z[1]-z[0])));b=min(nz,int((v1/cT+R0*FL*sT+1.5+3)/(z[1]-z[0])));s=slice(a,b);zl=z[s];Z,T=np.meshgrid(zl,th,indexing='ij');r=rad(zl)[:,None]
        P=np.stack([r*np.sin(T),-r*np.cos(T)*FL,Z],-1);gu=np.gradient(P,axis=1);gv=np.gradient(P,axis=0);N=np.cross(gu,gv);N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-9;P=P+N*Q['d'][s][...,None]
        n=len(zl);idx=np.arange(n*nu).reshape(n,nu);F=np.stack([idx[:-1,:-1],idx[:-1,1:],idx[1:,1:],idx[1:,:-1]],-1).reshape(-1,4)
        o=1;one=np.ones_like(Z)
        ex=dict(Uv=np.stack([T*Rm/3.,Z/3.,0*Z,1-sm(Q['cav'][s])*.92],-1).reshape(-1,4),Gl=Q['gl'][s].reshape(-1,4),Zo=np.stack([Q['choc'][s],Q['ice'][s],0*Z,one],-1).reshape(-1,4))
        os_=[obj('m',P.reshape(-1,3),F,M3,col=np.concatenate([Q['shade'][s],Q['al'][s][...,None]],-1).reshape(-1,4),ex=ex)]
        # sprinkles: dağ boyunca sabit
        J,I=SP;k=(J>=a+2)&(J<b-2);J2,I2,K=J[k]-a,I[k],np.where(k)[0];gu=np.gradient(P,axis=1);gv=np.gradient(P,axis=0);VS=[[] for _ in PAL];FS=[[] for _ in PAL]
        for j,i,kk in zip(J2,I2,K):
            rg=np.random.default_rng(kk);n_=np.cross(gu[j,i],gv[j,i]);n_/=np.linalg.norm(n_);t=rg.standard_normal(3);t-=n_*t.dot(n_);t/=np.linalg.norm(t);bb=np.cross(n_,t);ch=Q['choc'][J[kk],0]>.5;sz=1.25*rg.uniform(.85,1.1)*(.8 if ch else 1);q=P[j,i]+n_*.03*sz;c=rg.integers(6,8) if ch else rg.integers(0,6);V=VS[c];base=len(V);m=8
            for h,rd in [(-.13*sz,.012*sz),(-.122*sz,.036*sz),(-.095*sz,.047*sz),(.095*sz,.047*sz),(.122*sz,.036*sz),(.13*sz,.012*sz)]:
                for v in range(m):an=2*math.pi*v/m;V.append(q+t*h+(bb*math.cos(an)+n_*math.sin(an))*rd)
            FS[c]+=[[base+e*m+v,base+e*m+(v+1)%m,base+(e+1)*m+(v+1)%m,base+(e+1)*m+v] for e in range(5) for v in range(m)]
        for c in range(len(PAL)):
            if VS[c]:os_.append(obj('sp',VS[c],FS[c],PM[c]))
        return os_
    PAL=['#e94f9c','#f5b82e','#7fc24a','#35a9a0','#f59ab8','#b99ae8','#c98646','#e0a860'];PM=[mat('sp%d'%i,h,.3,0,coat=.5) for i,h in enumerate(PAL)]
    J,I=np.where((Q['dt']>.15)&(np.abs(th)[None]<1.45)&(Q['cav']<.1)&~Q['flw']);w=rad(z)[J];rg=np.random.default_rng(3);kk=np.sort(rg.choice(len(J),620,replace=False,p=w/w.sum()));SP=(J[kk],I[kk])
    tiles=range(int(math.ceil((TOP+2.4)*PX/TH))) if sys.argv[1]=='all' else [int(x) for x in sys.argv[1].split(',')]
    for t in tiles:
        v0,v1=t*TH/PX-OV/PX,(t+1)*TH/PX+OV/PX
        if os.path.exists(f'b2/w{t}.png') and sys.argv[1]=='all':continue
        ob=part(v0,v1);setcam(0,(v0+v1)/2,WP,TH+2*OV);f='/home/claude/cg/b2/'
        if len(sys.argv)>3:sc.render.resolution_percentage=int(sys.argv[3])
        else:
            D,ok=depth(f+f'd{t}.exr',(v0+v1)/2);np.savez_compressed(f+f'd{t}.npz',D=D.astype(np.float32),ok=ok)
        shot(f+f'w{t}.png');print('tile',t,flush=True)
        for o in ob:me=o.data;bpy.data.objects.remove(o);bpy.data.meshes.remove(me)
