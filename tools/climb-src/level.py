import random,json,math
# birimler: 1 birim ~ 50px; u sağ, v yukarı
R=random.Random(11);N=[];id_=0
def add(u,v,k,sec,**kw):
    global id_;n=dict(i=id_,u=round(u,2),v=round(v,2),k=k,s=sec,**kw);N.append(n);id_+=1;return n
LIM=2.55
def far(u,v,d=1.55):return all(math.hypot(n['u']-u,n['v']-v)>d for n in N)
def rows(sec,v0,n,x,kinds,alt,dv=1.95,extra=()):
    v=v0
    for r in range(n):
        v+=dv
        for _ in range(60):
            s=R.choice((-1,1));nx=x+s*R.uniform(.9,1.9)
            if abs(nx)<=LIM and far(nx,v):break
        else:nx=-x*.5
        k=R.choice(kinds);vv=v+R.uniform(-.12,.12);add(nx,vv,k,sec)
        if R.random()<alt:
            for _ in range(60):
                ax=R.uniform(-LIM,LIM);av=v+R.uniform(-.3,.3)
                if abs(ax-nx)>1.75 and abs(ax-x)<2.7 and far(ax,av,1.6):add(ax,av,R.choice(kinds),sec);break
        x=nx
    return v,x
camps=[]
def camp(v,sec):n=add(0,v,'camp',sec);camps.append(n['i']);return v
v=camp(2.6,1)
v,x=rows(1,v,8,0,['cookie','cookie','cookie','wafer'],.75)
v=camp(v+2.1,2)
v,x=rows(2,v,4,0,['cookie','wafer','choco'],.7)
j=add(-1.5 if x>0 else 1.5,v+1.9,'jelly',2);add(j['u']*-.2,v+1.9+4.3,'cookie',2);v=v+1.9+4.3;x=j['u']*-.2
ch=add(-2.5 if x>0 else 2.5,v-.9,'choco',2,chest=1)
v,x=rows(2,v,4,x,['cookie','wafer','choco'],.8)
v=camp(v+2.1,3)
v,x=rows(3,v,2,0,['wafer','choco'],.6)
gaps=[]
def gap():
    global v,x
    gaps.append([round(x,2),round(v,2)]);v+=4.1;nx=max(-2,min(2,x*-.4));add(nx,v,'cookie',3);x=nx
gap();v,x=rows(3,v,2,x,['wafer','choco','gum'],.7);gap();v,x=rows(3,v,2,x,['choco','cookie'],.7)
v=camp(v+2.1,4)
v,x=rows(4,v,3,0,['cookie','wafer'],.9)
st=add(-2.2,v+1.9,'gum',4,rope=1);d=add(.1,v+1.9+6.3,'donut',4);ld=add(2.15,v+1.9+4.6,'cookie',4,land=1);st['donut']=d['i'];st['land']=ld['i'];v=ld['v'];x=2.15
v,x=rows(4,v,1,x,['cookie'],0);v=max(v,d['v']+1.2);v,x=rows(4,v,3,x if abs(x)>1 else 1.4,['cookie','choco','wafer'],.9)
v=camp(v+2.1,5)
ice=[round(v+2.2,2),round(v+2.2+12,2)];v=ice[1]
v,x=rows(5,v,4,0,['cookie','choco','wafer'],.8)
top=v+3.4
for n in N:
    if n['i']==52:n['u'],n['v']=-1.5,80.6
L=dict(nodes=N,camps=camps,gaps=gaps,ice=ice,top=round(top,2),chest=ch['i'])
json.dump(L,open('level.json','w'))
if __name__=='__main__':
    print('top',top,'nodes',len(N));
    for n in N:
        c=[m['i'] for m in N if m is not n and -.5<m['v']-n['v']<2.95 and abs(m['u']-n['u'])<3.4 and math.hypot(m['u']-n['u'],m['v']-n['v'])<3.95 and m['v']>n['v']-.5 and m['k']!='donut']
        up=[i for i in c if N[i]['v']>n['v']+.6];print(n['i'],n['k'],n['u'],n['v'],'->',up,'' if up else '<<<')
