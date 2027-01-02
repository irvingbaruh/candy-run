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
# ---- 0: lunapark
prog=[(48,'M'),(45,'m'),(41,'M'),(43,'M'),(48,'M'),(52-12,'m'),(41,'M'),(43,'M')]
d,m,r=track(),track(),track()
hook=['76 79 . 84 - 79 76 79','81 - 79 76 72 - 76 .','77 81 . 84 - 81 77 81','83 - 81 79 74 - 79 .','76 79 . 84 - 88 84 79','83 - 79 76 79 - 83 .','84 - 81 77 81 84 89 -','86 - 83 79 86 - 91 -']
melody(m,r,hook,lambda f,l:organ(f,l*.92),.20,p=-.15);melody(m,r,hook,lambda f,l:bell(f*2,.7,.6),.10,p=.3);melody(m,None,hook,lambda f,l:mar(f,.4),.16,p=.1)
for b,(rt,q) in enumerate(prog):
    c=ch(rt+12,q)
    for k in range(4):
        add(m,bass(mz(rt-12 if k%2==0 else rt-12+(7 if k==1 else -5 if rt>43 else 7)),.36*B*1.5,800),b*4+k,.42)
        for n in c:add(m,organ(mz(n+12),.2),b*4+k+.5,.085,(n%3-1)*.5)
    for i in range(16):add(m,pluck(mz(c[[0,1,2,1][i%4]]+24),.22),b*4+i*.25,.07 if i%2 else .1,.55 if i%2 else -.55)
    for k in range(4):add(d,kick(),b*4+k,.62)
    for k in(1,3):add(d,clap(),b*4+k,.5,.1);add(d,snare(),b*4+k,.28)
    for i in range(8):add(d,hat(i%2),b*4+i*.5,.26 if i%2 else .2,.3);add(d,shaker(),b*4+i*.5+.25,.3,-.4)
    if b%4==3:
        for i,f in enumerate((1,1.15,1.3,1.5,1.7,2)):add(d,mar(mz(60)*f,.2),b*4+2.5+i*.25,.3,i/3-.8)
out('m0',d,m,r,1.5,four,.38)
# ---- 1: çikolata, sıcak caz-funk
prog=[(45,'m'),(41,'M'),(48,'M'),(43,'M'),(45,'m'),(38,'m'),(41,'M'),(43,'M')];d,m,r=track(),track(),track()
hook=['. 76 - 79 81 - . 76','. 77 - 76 72 - . .','. 76 - 79 84 - . 79','. 83 - 81 79 - 74 .','. 81 - 84 88 - . 84','. 86 - 84 81 - 77 .','81 84 - 81 89 - 88 84','86 - 83 - 79 - 74 -']
melody(m,r,hook,lambda f,l:vib(f,max(.5,l*1.6)),.24,p=.15);melody(m,r,hook[4:]and ['']*4+hook[4:],lambda f,l:brass(f/2,l*.9),.2,p=-.3)
for b,(rt,q) in enumerate(prog):
    c=ch(rt+12,q);c7=c+[c[0]+10 if q=='m' else c[0]+11]
    for bt,o,l in((0,0,.5),(.75,0,.25),(1.5,7,.4),(2,12,.3),(2.75,10 if q=='m' else 9,.3),(3.25,7,.25),(3.5,5,.4)):add(m,bass(mz(rt-12+o),l*B,650,2),b*4+bt,.5)
    for bt in(.5,1.75,2.5,3.75):
        for n in c7:add(m,pluck(mz(n+12),.16,3500),b*4+bt,.1,(n%5-2)*.3)
    for n in c7:add(r,vib(mz(n+12),1.8),b*4,.045,(n%3-1)*.6)
    for k in(0,1.75,2,3.5)if b%2 else(0,1.5,2.5):add(d,kick(.9),b*4+k,.6)
    for k in(1,3):add(d,snare(),b*4+k,.5);add(d,clap(),b*4+k,.3,.2)
    for i in range(16):add(d,hat(i%8==6),b*4+i*.25+(.045 if i%2 else 0),.24 if i%4==2 else .13,.35);
    for i in(3,6,11,14):add(d,mar(mz(84+i%3*3),.08),b*4+i*.25,.14,-.5)
out('m1',d,m,r,1.5,[k for k in np.arange(0,32,2.)],.3)
# ---- 2: dondurma, buz çanları
prog=[(41,'M'),(43,'M'),(40,'m'),(45,'m'),(41,'M'),(43,'M'),(48,'M'),(48,'M')];d,m,r=track(),track(),track()
hook=['84 - 81 - 88 - 84 -','86 - 83 79 86 - 91 -','83 - 79 - 88 - 83 -','88 86 84 - 81 - - .','84 - 81 - 88 - 91 -','93 - 91 - 86 - 83 -','88 - 91 88 84 - 79 -','84 - - - 79 81 83 -']
melody(m,r,hook,lambda f,l:bell(f,1.1,.8),.24,p=-.1);melody(m,r,hook,lambda f,l:bell(f*2,.6,1),.07,p=.5)
for b,(rt,q) in enumerate(prog):
    c=ch(rt+12,q);add(m,pad([mz(n+12) for n in c]+[mz(c[1]+24)],4*B+.25),b*4,.95)
    for i in range(16):x=pluck(mz((c+[c[0]+12])[[0,2,1,3,2,1,3,2][i%8]]+24),.3,9000);add(m,x,b*4+i*.25,.11,np.sin(i*1.3)*.7);add(r,x,b*4+i*.25,.05)
    for bt,o in((0,0),(1.5,0),(2,7),(3,12)):add(m,bass(mz(rt-12+o),.5*B,500),b*4+bt,.4)
    for k in range(4):add(d,kick(.8),b*4+k,.5)
    for k in(1,3):add(d,clap(),b*4+k,.36)
    for i in range(8):add(d,sleigh(),b*4+i*.5,.9 if i%2 else .55,.25);add(d,shaker(),b*4+i*.5+.25,.25,-.3)
out('m2',d,m,r,1.45,four,.4)
# ---- 3: neon, enerjik final
prog=[(45,'m'),(41,'M'),(48-12,'M'),(43,'M')]*2;d,m,r=track(),track(),track()
hook=['81 . 81 84 . 81 88 -','84 . 84 81 . 77 81 -','79 . 79 84 . 88 84 -','83 . 83 86 . 83 91 -','93 . 88 84 . 88 93 -','89 . 84 81 . 84 89 -','88 . 84 79 . 84 88 -','86 . 83 79 83 86 91 -']
sup=lambda f,l:flt(sum(saw(f*k,T(l*.95),20,i) for i,k in enumerate((.99,.996,1.005,1.011))),6500)*env(len(T(l*.95)),.006,.3,.55,.03)*.34
melody(m,r,hook,sup,.27);melody(m,r,hook,lambda f,l:bell(f*2,.5,.8),.07,p=.4)
for b,(rt,q) in enumerate(prog):
    c=ch(rt+12 if rt>38 else rt+24,q)
    for i in range(8):
        if i%2:add(m,bass(mz(rt-12 if rt>38 else rt),.42*B,1400,3),b*4+i*.5,.5)
    for i in range(16):add(m,flt(sqr(mz(c[[0,1,2,1,2,0,1,2][i%8]]+24),T(.12)),4200)*env(len(T(.12)),.002,.05),b*4+i*.25,.11,.6*(-1)**i)
    add(m,pad([mz(n+12) for n in c],4*B,3200),b*4,1.1)
    for k in range(4):add(d,kick(1.15),b*4+k,.78)
    for k in(1,3):add(d,clap(),b*4+k,.6);add(d,snare(),b*4+k,.34)
    for i in range(4):add(d,hat(1),b*4+i+.5,.42,.2)
    for i in range(16):add(d,hat(),b*4+i*.25,.13,-.3)
    if b%4==3:
        for i in range(8):add(d,snare(),b*4+2+i*.25,.12+.035*i,0)
out('m3',d,m,r,1.7,four,.62)
