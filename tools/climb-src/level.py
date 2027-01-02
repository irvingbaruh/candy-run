# Yeni rota: her tutunma bir öncekinden kol boyu uzakta (en çok 1.65), arada bilerek bırakılmış atlama boşlukları, sağa sola süpüren yol.
import random,json,math
R=random.Random(23);N=[];LO=[];GAP=[]
def add(u,v,k,s,**kw):n=dict(i=len(N),u=round(u,2),v=round(v,2),k=k,s=s,**kw);N.append(n);return n
dist=lambda a,b:math.hypot(a['u']-b['u'],a['v']-b['v'])
far=lambda u,v,d:all(math.hypot(n['u']-u,(n['v']-v)*(1.5 if n['k']=='camp' else 1))>d for n in N)
LIM=2.45;BIG=1.45
def route(s,v,v1,x,kinds,leap,first=None,timed=0,trap=0,pdrop=.12,big0=None):
    """v: ilk tutunmanın yüksekliği, v1: ulaşılacak yükseklik"""
    d=R.choice((-1,1)) if abs(x)<1 else (-1 if x>0 else 1);run=0;k=0;last=None;out=[]
    while True:
        if out:
            k+=1
            if leap and k%leap==0 and v1-v>4.6:
                GAP.append([round(x,2),round(v,2)]);dv=R.uniform(2.55,2.95);nx=max(-1.9,min(1.9,x+(-1 if x>0 else 1)*R.uniform(.5,1.1)));v+=dv;x=nx;big=1;run=0
            else:
                for t in range(200):
                    dv=R.uniform(.8,1.3);du=d*R.uniform(.45,1.25);
                    if math.hypot(du,dv)<1.6 and abs(x+du)<=(1.35 if v>107.5 else LIM) and far(x+du,v+dv,1.12):break
                    if t%25==24:d=-d
                x+=du;v+=dv;run+=1;big=0
                if run>=R.choice((2,3,3,4)) or abs(x)>(1. if v>107.5 else 1.9):d=-d;run=0
        else:big=1
        if big or(all(math.hypot(n['u']-x,n['v']-v)>(1.02 if n['k']=='drop' else 1.62) for n in N) and R.random()>pdrop):kd=R.choice(kinds);last=v
        else:kd='drop'
        n=add(x,v,kd,s,r=1);out.append(n)
        if v1-v<1.55:break
        if v1-v<2.2 and not(v1-v<1.55):pass
    return out
def fill(s,v0,v1,kinds,p=.62):
    """yan yollar: boş yerlere ek tutunmalar, atlama boşluklarına dokunmadan"""
    c=[(R.uniform(-2.4,2.4),R.uniform(v0,v1)) for _ in range(900)]
    for u,v in c:
        if v>107 and abs(u)>1.5:continue
        if any(g[1]+.55<v<g[1]+2.5 for g in GAP+DG):continue
        if all(math.hypot(n['u']-u,(n['v']-v)*(.8 if n['k']=='camp' else 1))>(1.25 if n['k']=='drop' else 1.78 if n['k']!='camp' else 1.7) for n in N if n['k']!='camp' or abs(n['v']-v)<3):
            if R.random()<p:add(u,v,R.choice(kinds) if R.random()<.7 else 'drop',s)
            else:N.append(dict(i=-1,u=u,v=v,k='x',s=s))
    N[:]=[n for n in N if n['i']>=0]
DG=[]
def deco(ns,s,nt,nl,kinds):
    """yan dallar: ayı çukurları (nt) ve yol dışında lolipoplar (nl)"""
    t=0;c=[n for n in N if n['s']==s and n not in ns and n['k'] in('mac','oreo','choco','cookie') and not n.get('chest')];R.shuffle(c)
    for n in c[:nt]:n['trap']=1;t+=1
    a=[n for n in ns[2:-1]];R.shuffle(a)
    for n in a:
        if t>=nt:break
        for sd in(-1,1):
            u=(-1 if n['u']>0 else 1)*R.uniform(1.2,1.9);v=n['v']+R.uniform(-.3,.5)
            if abs(u)<=2.35 and far(u,v,1.5) and abs(u-n['u'])>1.5:add(u,v,R.choice(kinds),s,trap=1);t+=1;break
    a=ns[1:];step=len(a)/nl;L=[]
    for q in range(nl):
        best=None;bs=-9
        for n in a[int(q*step):int((q+1)*step)+1]:
            for _ in range(40):
                an=R.uniform(0,6.28);r=R.uniform(1.15,1.6);u=n['u']+math.cos(an)*r;v=n['v']+math.sin(an)*r*.8+.2
                if abs(u)>2.75:continue
                m=min([math.hypot(h['u']-u,h['v']-v)*(1 if h['k']!='camp' else .8) for h in N]+[math.hypot(l['u']-u,l['v']-v)*.6 for l in LO+L]);sc=min(m,1.25)+abs(u-n['u'])*.12
                if sc>bs:bs=sc;best=(u,v)
        L.append(dict(u=round(best[0],2),v=round(best[1],2),s=s))
    LO.extend(L)
camps=[]
def camp(v,s):n=add(0,v,'camp',s);camps.append(n['i']);return v
C=[2.6,20.3,44.2,66.2,89.4];ice=[91.6,103.6]
camp(C[0],1);a=route(1,C[0]+2.55,C[1],.5,['mac','cookie','wafer','mac'],7,pdrop=.4);fill(1,C[0]+2.6,C[1]-1.3,['mac','cookie','wafer']);deco(a,1,0,6,['mac'])
camp(C[1],2);a=route(2,C[1]+2.6,29.5,-.6,['mac','oreo','cookie'],6)
DG.append([0,a[-1]['v']+1.1]);DG.append([0,a[-1]['v']+3.]);j=add(a[-1]['u']*-.35+(.9 if a[-1]['u']<0 else -.9),a[-1]['v']+1.15,'jelly',2)
b=route(2,j['v']+4.3,C[2],j['u']*-.3,['mac','oreo','wafer'],6);fill(2,C[1]+2.6,C[2]-1.3,['mac','oreo','wafer','cookie']);deco(a+b,2,3,8,['oreo','mac'])
# sandık: dalın ucunda
ch=dict(u=2.35,v=35.2)
camp(C[2],3);a=route(3,C[2]+2.6,53.6,.7,['choco','oreo','wafer'],5);a[-1]['k']='oreo' if a[-1]['k']=='drop' else a[-1]['k']
x=a[-1]['u'];sd=-1 if x>0 else 1;dn=add(x+sd*1.25,a[-1]['v']+2.1,'donut',3);DG.append([0,a[-1]['v']]);DG.append([0,a[-1]['v']+1.]);b=route(3,dn['v']+1.1,C[3],max(-2.2,min(2.2,dn['u']+sd*2.3)),['choco','gum','cookie'],5);fill(3,C[2]+2.6,C[3]-1.3,['choco','oreo','gum','wafer']);deco(a+b,3,2,8,['choco'])
camp(C[3],4);a=route(4,C[3]+2.6,76.,-.7,['choco','cookie','gum'],5);a[-1]['k']='gum' if a[-1]['k']=='drop' else a[-1]['k']
x=a[-1]['u'];sd=-1 if x>0 else 1;dn=add(x+sd*1.25,a[-1]['v']+2.1,'donut',4);DG.append([0,a[-1]['v']]);DG.append([0,a[-1]['v']+1.]);b=route(4,dn['v']+1.1,C[4],max(-2.2,min(2.2,dn['u']+sd*2.3)),['choco','oreo','wafer'],4);fill(4,C[3]+2.6,C[4]-1.3,['choco','oreo','cookie']);deco(a+b,4,4,8,['choco','oreo'])
camp(C[4],5);a=route(5,ice[1]+1.0,113.1,0,['mac','oreo','cookie'],4);fill(5,ice[1]+1.2,112.9,['mac','oreo']);deco(a,5,2,3,['mac'])
for n in N:
    if n['k'] in('choco','oreo') and n['s']>2 and not n.get('trap') and R.random()<.5:n['timed']=1
L=dict(nodes=N,camps=camps,gaps=GAP,ice=ice,top=114.8,chest=ch,lol=LO)
json.dump(L,open('level.json','w'))
if __name__=='__main__':
    from collections import Counter
    print(len(N),Counter(n['k'] for n in N),len(LO),'gaps',GAP)
    bad=0
    for n in N:
        if n['k'] in('camp','donut','jelly') or n.get('trap') or not n.get('r'):continue
        up=[m for m in N if m['v']>n['v']+.3 and(dist(m,n)<1.66 or m['k']=='camp' and m['v']-n['v']<1.6)]
        if not up:print('atlama',n['i'],n['k'],n['u'],n['v'])
