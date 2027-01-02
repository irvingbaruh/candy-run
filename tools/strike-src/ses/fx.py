from syn import *
v=wavfile.read('vox.wav')[1].astype(float)/32768
VX={"b":[[2.24,1.185],[3.515,1.225],[4.83,.945]],"g":[[11.205,.745],[12.04,.885],[13.015,1.145]],"m":[[20.112,1.433],[21.635,1.483],[23.208,1.135]]}
def rs(x,k):n=int(len(x)/k);return np.interp(np.arange(n)*k,np.arange(len(x)),x)
def mix(*a):
    n=max(len(x) for x in a);o=np.zeros(n)
    for x in a:o[:len(x)]+=x
    return o
def dl(x,s):return np.concatenate([np.zeros(int(s*SR)),x])
def sweep(f0,f1,d,c=3):
    t=T(d);f=f0*(f1/f0)**((t/d)**(1/c) if c>0 else t/d);return np.sin(2*np.pi*np.cumsum(f)/SR)
def whoosh(d,f0,f1,pk=.5,q=.6):
    n=int(d*SR);x=nz(n);o=np.zeros(n);B_=2048;w=np.hanning(B_)
    X=np.fft.rfftfreq(B_,1/SR)
    for i in range(0,n-B_,B_//2):
        f=f0*(f1/f0)**(i/n);o[i:i+B_]+=np.fft.irfft(np.fft.rfft(x[i:i+B_]*w)*np.exp(-(np.log2((X+1)/f)/q)**2))
    t=np.arange(n)/n;return o*np.where(t<pk,t/pk,(1-t)/(1-pk))**1.3/(np.abs(o).max()+1e-9)
def thud(f=70,d=.3,k=90):
    t=T(d);return np.tanh(2*np.sin(2*np.pi*np.cumsum(f+k*np.exp(-t/.02))/SR)*np.exp(-t/(d*.3)))
def click(f,d=.05,q=.01):
    t=T(d);return np.sin(2*np.pi*f*t)*np.exp(-t/q)+.4*flt(nz(len(t)),2500,'high')*np.exp(-t/.003)
def solen():  # tilt makinesinin metal bobini
    t=T(.12);return .9*thud(120,.12,200)+.5*flt(nz(len(t)),[1500,5000],'band')*np.exp(-t/.012)+.3*np.sin(2*np.pi*2350*t)*np.exp(-t/.02)
def boing(f0,f1,d,vb=14):
    t=T(d);f=f0+(f1-f0)*(1-np.exp(-t/.07));f=f*(1+.16*np.sin(2*np.pi*vb*t)*np.exp(-t/.25));p=2*np.pi*np.cumsum(f)/SR;return (np.sin(p)+.35*np.sin(2*p)+.15*np.sin(3*p))*np.exp(-t/(d*.35))*np.minimum(1,t/.004)
def crowd(d,n,seed,k0=.85,k1=1.25):
    r=np.random.default_rng(seed);o=np.zeros((2,int(d*SR)))
    for _ in range(n):
        a,b=VX['bgm'[r.integers(3)]][r.integers(3)];x=rs(v[int(a*SR):int((a+b)*SR)],r.uniform(k0,k1));x=x*env(len(x),.02,9,1,.1);i=int(r.uniform(0,.35)**1.5*SR);m=min(len(x),o.shape[1]-i);o[:,i:i+m]+=st(x[:m]*r.uniform(.3,1),r.uniform(-.9,.9))
    return o
C5=mz(72);S={}
def put(n,x,w=.25,g=.8,I=IRS):
    if x.ndim==1:x=st(x)
    x=rev(x,I,w);e=np.abs(x).max(0);k=np.nonzero(e>e.max()*.004)[0][-1];x=x[:,:k+1];x=x/np.abs(x).max()*g;f=min(600,x.shape[1]//4);x[:,-f:]*=np.linspace(1,0,f);S[n]=x
# dünyaya göre çarpma sesi
put('bump0',mix(solen(),dl(bell(C5*2,.9,1)*.7,.004),dl(bell(C5*3,.6,1)*.25,.05)),.35)
put('bump1',mix(solen()*.7,click(620,.12,.03),dl(vib(C5,1.1)*.9,.004),thud(150,.15,120)*.5),.3)
put('bump2',mix(solen()*.5,sum(np.sin(2*np.pi*f*T(.9))*np.exp(-T(.9)/q)*a for f,q,a in((C5*4,.2,.6),(C5*5.6,.12,.4),(C5*8.3,.07,.3),(C5*2,.3,.6)))),.5)
put('bump3',mix(solen()*.7,(np.sign(sweep(C5*4,C5,.22))*.3+sweep(C5*4,C5,.22)*.6)*np.exp(-T(.22)/.09),dl(sqr(C5,T(.5))*np.exp(-T(.5)/.14)*.5,.02)),.4)
put('kick',mix(solen(),boing(260,620,.3,20)*.6,whoosh(.25,900,4000,.2)*.4),.25)
put('hit',mix(solen()*1.1,thud(65,.35,140),click(1900,.06,.012)*.6,dl(whoosh(.5,500,5500,.25)*.75,.01),dl(boing(220,880,.3,0)*.35,.0)),.25,.95)
put('perf',mix(*[dl(bell(C5*2**(n/12),1.1,.8)*.6,i*.05) for i,n in enumerate((7,12,16,19,24,28))],whoosh(.6,2000,9000,.4)*.25),.6,.8,IRL)
put('clack',mix(solen()*.6,click(900,.06)*.7),.15,.5)
put('nudge',mix(whoosh(.2,500,1800,.3),thud(140,.12,60)*.5),.15,.55)
put('rail',mix(click(1100,.05,.008),thud(220,.06,80)*.4),.3,.4)
put('key',mix(mar(C5,.7),bell(C5*2,.9,.4)*.22),.45,.8)
put('dom',mix(click(780,.07,.014),thud(260,.06,60)*.5,flt(nz(2200),3000,'high')*np.exp(-np.arange(2200)/260)*.3),.25,.6)
put('tick',click(2600,.03,.005),.2,.35)
put('jelly',mix(boing(140,520,.6,13),boing(280,1040,.5,13)*.25,flt(nz(int(.12*SR)),900)*np.exp(-T(.12)/.03)*1.4),.25,.85)
for i,(a,b) in enumerate(((620,980),(760,1240),(520,860))):put(f'bear{i}',mix(boing(a,b,.22,26)*.8,thud(190,.1,160)*.7,dl(flt(nz(int(.05*SR)),1500)*np.exp(-T(.05)/.012),.0)),.3,.75)
ch=lambda ns,g,d=1.6,st_=.03:mix(*[dl(bell(C5*2**(n/12),d,.9)*g,i*st_) for i,n in enumerate(ns)])
boom=mix(thud(48,.9,120)*1.2,flt(nz(SR),420)*np.exp(-T(1)/.25)*2.2,flt(nz(SR),3000,'high')*np.exp(-T(1)/.12)*.35)
x=rev(st(mix(boom,dl(ch((0,4,7,12,16,19,24),.4,1.8,.045),.05),dl(mix(*[brass(mz(n),.75) for n in(60,64,67,72)])*.8,.06),dl(whoosh(1.1,3000,11000,.15)*.3,.05))),IRL,.4);c=crowd(2.2,16,5);n=max(x.shape[1],c.shape[1]+int(.18*SR));o=np.zeros((2,n));o[:,:x.shape[1]]+=x/np.abs(x).max();o[:,int(.18*SR):int(.18*SR)+c.shape[1]]+=c/np.abs(c).max()*.8;put('strike',o,.1,.97)
put('cheer',crowd(1.9,12,9),.35,.8)
put('gate',mix(ch((0,4,7,12,16,19,24,28),.35,1.0,.05),whoosh(.9,700,8000,.5)*.5),.55,.85,IRL)
put('ride',mix(*[dl(organ(C5*2**(n/12),.16)*.45,i*.1) for i,n in enumerate((0,4,7,12,7,12,16,19,16,19,24,24))],*[dl(bell(C5*2*2**(n/12),.6)*.25,i*.1) for i,n in enumerate((0,4,7,12,7,12,16,19,16,19,24,28))]),.45,.75,IRL)
put('swirl',mix(boing(300,900,1.0,7)*.4,*[dl(bell(C5*2**(n/12),.6)*.4,i*.06) for i,n in enumerate((12,16,19,24,19,16,12,16,19,24,28))]),.45,.7)
put('tube',mix(whoosh(1.7,250,3600,.75,.5),whoosh(1.7,120,700,.8,.5)*.6,sweep(180,900,1.6,1)*.16*np.minimum(1,T(1.6)/.3),dl(click(300,.15,.05),0)),.6,.9,IRL)
put('ring',bell(C5*2,.8,.7),.5,.5)
put('pop',mix(whoosh(.35,4000,500,.08)*.7,boing(200,900,.25,0)*.6,thud(90,.3,160),dl(ch((12,16,19,24),.3,.9,.03),.04)),.4,.9)
put('fall',mix(sweep(1300,160,1.0,1)*(1+.0*T(1.0))*np.minimum(1,T(1.0)/.02)*np.linspace(1,.3,len(T(1.0)))*.5,dl(whoosh(.5,1800,300,.1)*.6,.95),dl(thud(60,.3,40)*.4,1.0)),.35,.75)
def fw(seed):
    r=np.random.default_rng(seed);a=mix(sweep(700,2100,.45,1)*np.linspace(.2,.5,len(T(.45)))*.35,dl(thud(55,.5,90)*1.1,.45),dl(flt(nz(int(.9*SR)),[200,2500],'band')*np.exp(-T(.9)/.16)*1.3,.45))
    for _ in range(46):a=mix(a,dl(click(r.uniform(2500,7000),.03,.005)*r.uniform(.05,.3),.6+r.uniform(0,1)**1.4*1.1))
    return a
put('fire0',fw(1),.5,.8,IRL);put('fire1',fw(2)[int(.2*SR):],.5,.75,IRL)
put('giant',mix(thud(42,.8,110)*1.3,boing(110,240,.7,9)*.8,flt(nz(SR//2),700)*np.exp(-T(.5)/.09)*1.3,dl(ch((0,7,12),.35,1.6,.02),.02),whoosh(.5,1500,300,.1)*.4),.45,.97,IRL)
put('splash',mix(flt(nz(int(.7*SR)),[250,1800],'band')*np.exp(-T(.7)/.16)*1.4,*[dl(boing(r,r*2.2,.1,0)*.5,i*.06) for i,r in enumerate((300,420,260,520,380,610))]),.3,.8)
put('ice',mix(*[dl(click(f,.2,.035)*.5,i*.018) for i,f in enumerate((3100,4300,2700,5200,3700,6100))],flt(nz(int(.3*SR)),5000,'high')*np.exp(-T(.3)/.05)*.4),.5,.7)
put('zap',mix(np.sign(sweep(3200,120,.4))*.35*np.exp(-T(.4)/.12),whoosh(.4,6000,900,.1)*.5),.4,.7)
put('coin',mix(bell(C5*2*2**(7/12),.5,.6)*.6,dl(bell(C5*2*2**(12/12),.9,.6),.07)),.4,.6)
put('win',mix(*[dl(mix(*[brass(mz(n),.16 if i<3 else .9)*.9 for n in c]),i*.17+(.0 if i<3 else .0)) for i,c in enumerate(((60,64,67),(60,64,67),(65,69,72),(67,71,74,79)))],dl(ch((12,16,19,24,28,31),.35,1.8,.05),.5)),.45,.9,IRL)
put('lose',mix(*[dl(organ(mz(n),.26)*.8,i*.24) for i,n in enumerate((67,65,64,60))],dl(boing(200,90,.6,6)*.5,.95)),.45,.7)
put('start',mix(ch((0,4,7,12,16,19,24),.4,1.2,.06),whoosh(.8,800,7000,.7)*.4),.5,.8,IRL)

# ---- gerçek tilt sesleri
chm=lambda f,d=1.1:sum(a*np.sin(2*np.pi*f*r*T(d))*np.exp(-T(d)/q) for r,a,q in((1,1,.34),(2.01,.5,.2),(3.02,.28,.12),(5.1,.16,.06)))*np.minimum(1,T(d)/.001)
put('knock',mix(thud(160,.16,420)*1.5,flt(nz(int(.05*SR)),[700,4000],'band')*np.exp(-T(.05)/.006)*3,dl(thud(110,.2,60)*.4,.01)),.35,.98)
put('jackpot',mix(*[dl(chm(C5*2**(n/12),.9)*.5,i*.075) for i,n in enumerate((0,4,7,12,7,12,16,12,16,19,24,24,24))],*[dl(mix(*[brass(mz(n),.13 if k<2 else .8) for n in c])*.9,.0+k*.15) for k,c in enumerate(((60,64,67),(62,65,69),(64,67,72,76)))],whoosh(1.1,800,9000,.6)*.35),.45,.95,IRL)
put('count',mix(click(1500,.05,.009)*.6,chm(C5*2,.25)*.5),.2,.45)
put('warn',mix(*[dl(sqr(mz(70-i%2*5),T(.11))*env(len(T(.11)),.004,1,1)*.5,i*.13) for i in range(4)]),.2,.6)
put('tilt',mix(sweep(620,70,.9,1)*.7*np.linspace(1,.2,len(T(.9))),flt(np.sign(sweep(300,45,.9,1)),900)*.5*np.linspace(1,.1,len(T(.9))),dl(thud(55,.4,60),.72)),.35,.9)
put('letter',mix(chm(C5*2**(7/12),.8)*.6,dl(chm(C5*2,1.0)*.6,.07),dl(chm(C5*2**(16/12),1.1)*.5,.14),whoosh(.4,2000,8000,.3)*.25),.45,.75)
put('sweep',mix(whoosh(.35,300,1600,.35)*.8,solen()*.9,thud(110,.2,140)),.25,.85)
put('hammer',mix(thud(52,.4,150)*1.3,flt(nz(int(.14*SR)),900)*np.exp(-T(.14)/.03)*1.8,dl(boing(130,330,.35,11)*.4,.03)),.35,.95)
put('power',mix(sweep(160,1300,.7,0)*.35*np.minimum(1,T(.7)/.05),saw(110,T(.7))*.25*np.linspace(0,1,len(T(.7))),*[dl(chm(C5*2**(n/12),.8)*.5,.45+i*.05) for i,n in enumerate((12,16,19,24))]),.4,.85,IRL)
put('extra',mix(thud(160,.16,420)*1.2,*[dl(organ(mz(n),.13 if i<5 else .5)*.9,.16+i*.12) for i,n in enumerate((72,76,79,76,79,84))],*[dl(chm(mz(n+12),.6)*.35,.16+i*.12) for i,n in enumerate((72,76,79,76,79,84))]),.4,.9,IRL)
put('cap',mix(solen()*.6,sum(np.sin(2*np.pi*f*T(.5))*np.exp(-T(.5)/q)*a for f,q,a in((1480,.07,.6),(2210,.05,.5),(3920,.03,.4))),dl(whoosh(.3,3000,9000,.1)*.4,.02)),.35)
put('gum',mix(solen()*.5,boing(330,880,.35,16)*.9,chm(C5,.7)*.4),.3)

# yuvarlanma: dikişsiz döngü
n=int(1.5*SR);x=flt(nz(n*2),[90,900],'band')+.35*flt(nz(n*2),[1500,3000],'band')*(.5+.5*np.sin(2*np.pi*8*np.arange(n*2)/SR));f=int(.3*SR);y=x[:n].copy();y[:f]=y[:f]*np.linspace(0,1,f)**.5+x[n:n+f]*np.linspace(1,0,f)**.5;rl=np.stack([y,np.roll(y,900)]);rl/=np.abs(rl).max()/.7
M={};out=[];p=0
for k,x in list(S.items())+[('roll',np.concatenate([rl,rl[:,:SR//4]],1))]:
    M[k]=[round(p/SR,4),round(x.shape[1]/SR,4)];g=np.zeros((2,int(.06*SR)));out+=[x,g];p+=x.shape[1]+g.shape[1]
a=np.concatenate(out,1);write('fx',a,'112k');open('map.json','w').write(json.dumps(M));print(len(M),round(a.shape[1]/SR,1),'sn')
