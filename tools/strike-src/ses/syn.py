import numpy as np,json,subprocess
from scipy.signal import fftconvolve,butter,sosfilt
from scipy.io import wavfile
SR=44100;rng=np.random.default_rng(3);mz=lambda m:440*2**((m-69)/12)
def T(d):return np.arange(int(d*SR))/SR
def env(n,a,d,s=0,r=.02):
    t=np.arange(n)/SR;e=np.minimum(1,t/max(a,1e-4))*(s+(1-s)*np.exp(-np.maximum(0,t-a)/d));k=int(r*SR);e[-k:]*=np.linspace(1,0,k);return e
def flt(x,f,kind='low',o=2):
    return sosfilt(butter(o,np.clip(np.array(f)/(SR/2),1e-4,.99),kind,output='sos'),x)
def saw(f,t,n=24,ph=0):
    k=np.arange(1,min(n,int(15000/f))+1)[:,None];return (np.sin(2*np.pi*f*k*t[None]+ph*k)/k).sum(0)*.6
def sqr(f,t,n=20):
    k=np.arange(1,min(2*n,int(14000/f))+1,2)[:,None];return (np.sin(2*np.pi*f*k*t[None])/k).sum(0)*.8
def nz(n):return rng.standard_normal(n)
def ir(d,br=.5,seed=1):
    r=np.random.default_rng(seed);n=int(d*SR);t=np.arange(n)/n;x=np.stack([flt(r.standard_normal(n),2500+6000*br),flt(r.standard_normal(n),2500+6000*br)]);x*=np.exp(-5.5*t)*np.minimum(1,np.arange(n)/300);return x/np.sqrt((x**2).sum(1,keepdims=True))
IRS,IRL=ir(.7,.6),ir(2.1,.55,2)
def st(x,p=0):return np.stack([x*np.cos((p+1)*np.pi/4),x*np.sin((p+1)*np.pi/4)])*1.2
def rev(x,I,w):
    y=np.stack([fftconvolve(x[c],I[c]) for c in(0,1)]);o=y*w;o[:,:x.shape[1]]+=x;return o
# ---------- çalgılar (mono)
def bell(f,d=1.2,b=1):
    t=T(d);return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t/(d*q)) for r,a,q in((1,1,.32),(2.0,.45,.22),(2.76,.3*b,.16),(4.1,.22*b,.1),(5.43,.18*b,.07),(8.2,.08*b,.035)))*np.minimum(1,t/.001)
def mar(f,d=.5):
    t=T(d);return (np.sin(2*np.pi*f*t)*np.exp(-t/.13)+.4*np.sin(2*np.pi*f*3.93*t)*np.exp(-t/.035)+.15*np.sin(2*np.pi*f*9.2*t)*np.exp(-t/.014))+.12*flt(nz(len(t)),2500)*np.exp(-t/.006)
def vib(f,d=1.4):
    t=T(d);return (np.sin(2*np.pi*f*t)+.22*np.sin(2*np.pi*f*4*t)*np.exp(-t/.1))*np.exp(-t/.5)*(1+.22*np.sin(2*np.pi*5.4*t))*np.minimum(1,t/.003)*.8
def organ(f,d):
    t=T(d);v=1+.006*np.sin(2*np.pi*6.1*t)*np.minimum(1,t/.15);ph=2*np.pi*np.cumsum(f*v)/SR;x=np.sin(ph)+.5*np.sin(2*ph)+.33*np.sin(3*ph)+.2*np.sin(4*ph)+.14*np.sin(6*ph)+.05*flt(nz(len(t)),[f*1.5,f*5],'band');return x*env(len(t),.018,9,1,.05)*.55
def pluck(f,d=.5,cut=5000):
    n=int(d*SR);p=int(SR/f);buf=flt(nz(p*3),cut)[p:2*p];y=np.zeros(n);b=buf.copy()
    for i in range(0,n,p):
        m=min(p,n-i);y[i:i+m]=b[:m];b=.995*(.5*b+.5*np.roll(b,1))
    return y/np.abs(y).max()*env(n,.001,d*.5)
def bass(f,d,cut=900,drive=1.5):
    t=T(d);return np.tanh(flt(saw(f,t,14)+.8*np.sin(2*np.pi*f*t),cut)*drive)*env(len(t),.005,d*.7,.35,.02)*.8
def brass(f,d):
    t=T(d);x=saw(f*1.002,t,16)+saw(f*.998,t,16,1);return flt(x,1900+1200*0)*env(len(t),.03,.5,.6,.05)*.4
def pad(fs,d,cut=2200):
    t=T(d);return flt(sum(saw(f*c,t,12,i) for i,f in enumerate(fs) for c in(.996,1.004)),cut)*env(len(t),.25,9,1,.3)*.13
def kick(p=1):
    t=T(.32);f=48+120*np.exp(-t/.028);return np.tanh(1.7*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.11)*p)+.25*flt(nz(len(t)),3500,'high')*np.exp(-t/.003)
def clap():
    t=T(.25);e=sum(np.exp(-np.maximum(0,t-o)/.008)*(t>=o) for o in(0,.011,.022))+.7*np.exp(-np.maximum(0,t-.03)/.06)*(t>=.03);return flt(nz(len(t)),[900,5200],'band')*e*.6
def snare():
    t=T(.22);return (flt(nz(len(t)),1400,'high')*np.exp(-t/.07)*.55+np.sin(2*np.pi*(190+60*np.exp(-t/.01))*t)*np.exp(-t/.06)*.6)
def hat(o=0):
    t=T(.3 if o else .07);return flt(nz(len(t)),7800,'high')*np.exp(-t/(.085 if o else .016))*.4
def shaker():
    t=T(.09);return flt(nz(len(t)),[4500,11000],'band')*np.sin(np.pi*t/.09)**2*.3
def sleigh():
    t=T(.22);return sum(np.sin(2*np.pi*f*t+f) for f in(5200,6300,7100,8450,9600))*np.exp(-t/.07)*.07*(1+.6*np.sin(2*np.pi*31*t))
def write(name,x,br):
    x=np.clip(x,-1,1);wavfile.write(name+'.wav',SR,(x.T*32000).astype('int16'));subprocess.run(['ffmpeg','-v','error','-y','-i',name+'.wav','-codec:a','libmp3lame','-b:a',br,'../a/'+name+'.mp3'],check=True)
def lim(x,g):
    x=np.tanh(x*g);return x/np.abs(x).max()*.93
