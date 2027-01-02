from syn import *
BPM=132;B=60/BPM;BARS=8;L=int(BARS*4*B*SR)
def track():return np.zeros((2,L+SR*4))
def add(tr,x,beat,g=1,p=0):
    i=int(round(beat*B*SR))
    if x.ndim==1:x=st(x,p)
    tr[:,i:i+x.shape[1]]+=x[:,:tr.shape[1]-i]*g
def fold(tr):
    o=tr[:,:L].copy();r=tr[:,L:];o[:,:r.shape[1]]+=r[:,:L];return o
def duck(x,hits,am=.55,rel=.16):
    e=np.ones(L)
    for h in hits:
        i=int(h*B*SR);n=int(.34*SR);k=1-am*np.exp(-np.arange(n)/SR/rel);idx=(i+np.arange(n))%L;e[idx]=np.minimum(e[idx],k)
    return x*e
def ch(r,q):return{'M':[r,r+4,r+7],'m':[r,r+3,r+7]}[q]
def out(name,dr,mu,rv,g,hits,duckam):
    m=duck(fold(mu),hits,duckam);r=fold(np.pad(rev(rv,IRL,.9)-0,((0,0),(0,0)))[:,:L+SR*4]) if rv is not None else 0
    x=fold(dr)+m+duck(r,hits,duckam*.6);x=lim(x,g);n=int(.5*SR);x=np.concatenate([x,x[:,:n]],1);write(name,x,'112k');print(name,L/SR,'rms',round(float(np.sqrt((x**2).mean())),3))
four=[b for b in np.arange(0,32,1.)]
def melody(tr,rvb,bars,f,g,step=.5,oct=0,p=0,len_=None):
    for b,s in enumerate(bars):
        for i,m in enumerate(s.split()):
            if m=='.' or m=='-':continue
            n=1
            while i+n<len(s.split()) and s.split()[i+n]=='-':n+=1
            x=f(mz(int(m)+oct),(n*step*B)*(1.0 if len_ is None else len_));add(tr,x,b*4+i*step,g,p)
            if rvb is not None:add(rvb,x,b*4+i*step,g*.35,p)

M4=[(48,'M'),(43,'M'),(45,'m'),(41,'M'),(48,'M'),(43,'M'),(41,'M'),(43,'M')]
# ---- 4: kurabiye kalesi, oyuncak marş
prog=M4;d,m,r=track(),track(),track()
hook=['84 - 79 79 84 - 88 -','86 - 83 79 86 83 79 -','84 84 81 - 88 - 84 -','81 84 89 - 88 86 84 -','84 - 79 79 84 88 91 -','91 - 86 83 86 - 79 -','89 88 86 84 86 84 81 -','83 - 86 - 91 - - -']
melody(m,r,hook,lambda f,l:brass(f/2,l*.85),.34,p=-.2);melody(m,r,hook,lambda f,l:brass(f,l*.7),.13,p=.25);melody(m,r,hook,lambda f,l:bell(f,.6,.5),.13,p=.1)
for b,(rt,q) in enumerate(prog):
    c=ch(rt+12,q)
    for k in range(4):
        add(m,bass(mz(rt-12 if k%2==0 else rt-5 if rt<46 else rt-17+12),.3,600),b*4+k,.5)
        for n in c:add(m,pluck(mz(n+12),.14,4000),b*4+k+.5,.13,(n%3-1)*.5)
    for i in range(16):add(m,mar(mz((c+[c[0]+12])[[0,1,2,3,2,1,0,1,2,3,2,1,2,1,0,1][i]]+12),.2),b*4+i*.25,.1,.6*(-1)**i)
    for k in range(4):add(d,kick(),b*4+k,.6)
    for i in(2,3,6,10,11,12,13,14):add(d,snare(),b*4+i*.25,.34 if i in(6,14) else .17,.1)
    for k in(1,3):add(d,clap(),b*4+k,.35)
    for i in range(8):add(d,hat(i%2),b*4+i*.5,.2,.3)
out('m4',d,m,r,1.5,four,.36)
# ---- 5: gazoz şelalesi, neşeli ska-sörf
prog=[(45,'m'),(43,'M'),(41,'M'),(43,'M'),(48,'M'),(43,'M'),(45,'m'),(43,'M')];d,m,r=track(),track(),track()
hook=['81 . 84 . 81 79 76 .','79 . 83 . 86 83 79 .','77 . 81 . 84 81 77 76','74 - 79 - 83 - 86 -','88 . 84 . 79 84 88 .','86 . 83 . 79 83 86 .','84 81 84 88 - 84 81 .','83 - 86 - 91 89 86 83']
gt=lambda f,l:np.tanh(2.2*pluck(f,max(.25,l*1.2),7000))*.7*(1+.12*np.sin(2*np.pi*7*T(max(.25,l*1.2)))[:int(max(.25,l*1.2)*SR)])
melody(m,r,hook,gt,.27,p=-.15);melody(m,r,hook,lambda f,l:organ(f,l*.7),.1,p=.3)
for b,(rt,q) in enumerate(prog):
    c=ch(rt+12,q)
    for i,o in enumerate((0,0,4 if q=='M' else 3,7,9,7,4 if q=='M' else 3,0)):add(m,bass(mz(rt-12+o),.24,800),b*4+i*.5,.46)
    for k in range(4):
        for n in c:add(m,np.tanh(3*pluck(mz(n+12),.11,6000))*.5,b*4+k+.5,.12,(n%3-1)*.6);add(m,organ(mz(n+12),.1),b*4+k+.5,.07,-.3)
    for k in(0,1,2,3):add(d,kick(),b*4+k,.6)
    for k in(1,3):add(d,snare(),b*4+k,.55);add(d,clap(),b*4+k,.3)
    for i in range(8):add(d,hat(i%2),b*4+i*.5,.34 if i%2 else .14,.3)
    if b%2:
        for i in range(5):
            t=T(.08);add(d,np.sin(2*np.pi*(500+i*190)*(1+t*6)*t)*np.exp(-t/.03),b*4+2.75+i*.25,.3,i/3-.6)
out('m5',d,m,r,1.5,four,.38)
# ---- 6: jöle ormanı, vurmalılar ve marimba
prog=[(45,'m'),(45,'m'),(41,'M'),(43,'M')]*2;d,m,r=track(),track(),track()
hook=['69 . 72 76 . 74 72 .','69 72 . 76 79 - 76 .','77 . 76 72 . 69 72 .','74 . 71 74 79 - . .','81 . 79 76 . 79 81 .','84 . 81 79 76 - 72 .','77 79 81 . 84 . 81 77','79 . 83 . 86 83 79 74']
melody(m,r,hook,lambda f,l:mar(f,.6),.5,p=-.1);melody(m,r,hook,lambda f,l:mar(f*2,.4),.2,p=.35);melody(m,r,['']*4+hook[4:],lambda f,l:organ(f*2,l*.5)*.5,.12,p=.1)
tom=lambda f:(lambda t:np.sin(2*np.pi*np.cumsum(f*(1+.9*np.exp(-t/.02)))/SR)*np.exp(-t/.1)+.15*flt(nz(len(t)),2000)*np.exp(-t/.01))(T(.35))
for b,(rt,q) in enumerate(prog):
    c=ch(rt+12,q)
    for i,x in enumerate((0,2,1,2,0,2,1,3,0,2,1,2,3,2,1,2)):add(m,mar(mz((c+[c[0]+12])[x]+12),.22),b*4+i*.25,.17,.65*(-1)**i)
    for bt,o in((0,0),(.75,0),(1.5,7),(2.5,0),(3.25,10)):add(m,bass(mz(rt-12+o),.34,520),b*4+bt,.55)
    for k in(0,1,2,3):add(d,kick(1.1),b*4+k,.62)
    for i,f in((2,170),(3,210),(5,130),(7,210),(10,170),(11,170),(13,250),(14,210),(15,150)):add(d,tom(f),b*4+i*.25,.33,(f-180)/110)
    for i in range(16):add(d,shaker(),b*4+i*.25,.42 if i%4==2 else .24,.4)
    for k in(1,3):add(d,clap(),b*4+k,.4,-.1)
    for i in(0,3,6,10,12):add(d,mar(mz(96),.06),b*4+i*.25,.16,-.5)
out('m6',d,m,r,1.5,four,.34)
# ---- 7: sakız körfezi, pop
prog=[(41,'M'),(43,'M'),(45,'m'),(48,'M')]*2;d,m,r=track(),track(),track()
hook=['84 84 . 81 84 - 88 .','86 86 . 83 79 - 83 .','84 84 . 81 76 79 81 -','79 . 84 . 88 86 84 .','89 89 . 88 84 - 81 .','91 91 . 86 83 - 86 .','88 . 84 88 . 93 91 88','84 - 88 - 91 - - .']
lead=lambda f,l:flt(sqr(f,T(l*.9))+.6*saw(f*1.006,T(l*.9)),5200)*env(len(T(l*.9)),.006,.5,.5,.03)*.34
melody(m,r,hook,lead,.28,p=-.1);melody(m,r,hook,lambda f,l:bell(f*2,.5,.5),.1,p=.35);melody(m,None,hook,lambda f,l:mar(f,.3),.14)
for b,(rt,q) in enumerate(prog):
    c=ch(rt+12,q);add(m,pad([mz(n+12) for n in c],4*B,2600),b*4,.9)
    for i in range(8):add(m,bass(mz(rt-12+(12 if i%2 else 0)),.2,1000),b*4+i*.5,.44)
    for i in range(16):add(m,pluck(mz((c+[c[0]+12])[[0,1,2,3][i%4]]+24),.18,8000),b*4+i*.25,.1,.6*(-1)**i)
    for k in range(4):add(d,kick(1.1),b*4+k,.7)
    for k in(1,3):add(d,clap(),b*4+k,.62);add(d,snare(),b*4+k,.25)
    for i in range(4):add(d,hat(1),b*4+i+.5,.34,.25)
    for i in range(16):add(d,hat(),b*4+i*.25,.12,-.3)
    if b%4==3:
        for i in range(4):add(d,snare(),b*4+3+i*.25,.2+.08*i)
out('m7',d,m,r,1.55,four,.5)
