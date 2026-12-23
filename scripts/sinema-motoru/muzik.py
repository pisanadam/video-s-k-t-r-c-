import builtins
import numpy as np, subprocess, sys
from scipy.signal import butter, sosfilt, fftconvolve
SR=48000; DUR=builtins.DUR; N=int(SR*DUR); rng=np.random.default_rng(5); S='..'
TTS=builtins.TTS
def load(f,af=None):
    c=['ffmpeg','-v','error','-i',f]+(['-af',af] if af else [])+['-f','f32le','-ac','2','-ar',str(SR),'-']; return np.frombuffer(subprocess.run(c,capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float).copy()
def bp(x,lo=None,hi=None,o=2):
    if lo: x=sosfilt(butter(o,lo,'hp',fs=SR,output='sos'),x,axis=0)
    if hi: x=sosfilt(butter(o,hi,'lp',fs=SR,output='sos'),x,axis=0)
    return x
def put(b,x,t,v=1,pan=0):
    i=int(t*SR); 
    if x.ndim==1: x=np.stack([x*np.sqrt((1-pan)/2)*1.41,x*np.sqrt((1+pan)/2)*1.41],1)
    if i<0: x=x[-i:]; i=0
    n=min(len(x),N-i)
    if n>0: b[i:i+n]+=x[:n]*v
T=lambda d: np.arange(int(d*SR))/SR
env=lambda pts: np.interp(np.arange(N)/SR,[p[0] for p in pts],[p[1] for p in pts])
mus=np.zeros((N,2)); fx=np.zeros((N,2)); amb=np.zeros((N,2))
# yardimcilar
def boom(d=2.2,f=62,v=1): t=T(d); return v*np.sin(2*np.pi*(f*.5*t+f*.12*(1-np.exp(-t*9))*1.2))*np.exp(-t*2.0)*(1-np.exp(-t*400))+.35*v*bp(rng.standard_normal(len(t)),None,300)*np.exp(-t*7)*3
def taiko(f=78): t=T(.8); return np.sin(2*np.pi*(f*t+7*(1-np.exp(-t*18))*.35))*np.exp(-t*7)+.4*bp(rng.standard_normal(len(t)),150,1200)*np.exp(-t*45)
def whoosh(d=.7,lo=300,hi=3000): t=T(d); return bp(rng.standard_normal(len(t)),lo,hi)*np.sin(np.pi*t/d)**2*1.5
def kick(): t=T(.25); return np.sin(2*np.pi*(95*t+5*(1-np.exp(-t*40))*.5))*np.exp(-t*20)+.6*bp(rng.standard_normal(len(t)),900,4000)*np.exp(-t*90)
def saw(f,d,det=.004,n=5): t=T(d); return sum(((f*(1+det*(i-n//2))*t+rng.random())%1)*2-1 for i in range(n))/n
def brass(f,d,cut=900): t=T(d); x=saw(f,d)+.6*saw(f/2,d)+.35*saw(f*1.5,d); x=np.tanh(x*1.6); return bp(x,None,cut)*np.minimum(1,t/.05)*np.exp(-t*1.1)
def strs(f,d,a=.35,cut=2200): t=T(d); return bp(saw(f,d,.005,7),120,cut)*np.minimum(1,t/a)*np.minimum(1,(d-t)/min(.5,d/3))
nt=lambda m: 440*2**((m-69)/12)

def slow(x,r): i=np.arange(0,len(x)-1,r); return np.stack([np.interp(i,np.arange(len(x)),x[:,c]) for c in(0,1)],1)
def pluck(m,d=1.6,b=.5):
    f=nt(m); n=int(SR/f); y=np.zeros(int(d*SR)); y[:n]=rng.uniform(-1,1,n); 
    from scipy.signal import lfilter
    a=np.zeros(n+2); a[0]=1; a[n]=-.498; a[n+1]=-.498; x=np.zeros(int(d*SR)); x[:n]=y[:n]; o=lfilter([1],a,x); o=bp(o,90,3800); return o/np.abs(o).max()*np.exp(-T(d)*b)
def islik(notes,t0,b=mus,v=.12):
    for m,s,d in notes: t=T(d); f=nt(m)*(1+.012*np.sin(2*np.pi*5.4*t)*np.minimum(1,t/.35)-.05*np.exp(-t*28)); x=(np.sin(2*np.pi*np.cumsum(f)/SR)+.03*bp(rng.standard_normal(len(t)),1500,4000))*np.minimum(1,t/.06)*np.minimum(1,(d-t)/.12); put(b,x,t0+s,v,-.1)
def osur(F):
    fa=load(S+'/snd/dry-fart.mp3'); fa/=np.abs(fa).max(); put(fx,slow(fa,.62),F,1.25); put(fx,slow(fa,.42),F+.02,.9); put(fx,slow(fa,.5),F+.62,.7); t=T(1.9); fr=62+38*np.exp(-t*1.4)+9*np.sin(t*23); ph=np.cumsum(fr)/SR; fz=np.tanh(3*np.sin(2*np.pi*ph)**3*(1+.6*np.sin(2*np.pi*ph*.5)))*np.exp(-t*1.25); put(fx,bp(fz,60,1600),F,.55); put(fx,boom(4,42),F,1.5); put(mus,brass(nt(26),3.4,650),F,1.0); put(mus,brass(nt(38),3.4,900),F,.7); put(fx,whoosh(1.8,90,900),F+.05,.9); vb=load(S+'/snd/vine-boom.mp3'); put(fx,vb,F+.05,.4)
def phonk(t,d): put(fx,boom(2.5,45),t-.07,.9); ph=load(S+'/snd/huss-huss-huss-phonk.mp3')[int(3.4*SR):int((3.4+d)*SR)]; ph=ph/np.abs(ph).max(); e=T(len(ph)/SR+.001)[:len(ph)]; ph*=np.minimum(1,(e[-1]-e)/.9)[:,None]; put(fx,ph,t,.62)
def bitir(SEG,VE,OS,F,END,out,ag=.55,mg=.50):
    global mus,fx
    ir=rng.standard_normal((int(2.6*SR),2))*np.exp(-T(2.6)*2.3)[:,None]; ir=bp(ir,180,5000); ir/=np.sqrt((ir**2).sum(0)); wet=lambda x,g: x+g*np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in(0,1)],1)
    tt=(np.arange(N)/SR)[:,None]; m=wet(mus,.45); fxw=np.where(tt>END,fx,wet(fx,.22)); v=load(TTS); nar=np.zeros((N,2))
    def cut(a,b): x=v[int(max(0,a-.03)*SR):int(b*SR)].copy(); f=int(.02*SR); w=np.linspace(0,1,f)[:,None]; x[:f]*=w; x[-f:]*=w[::-1]; return x
    for a,b,t in SEG: put(nar,cut(a,b),t)
    put(nar,cut(*VE),F-.17); subprocess.run(['ffmpeg','-y','-v','error','-ss',str(OS[0]),'-t',str(OS[1]-OS[0]),'-i',TTS,'-af','atempo=%.3f'%((OS[1]-OS[0])/.8),out+'os.wav'],check=True); o=load(out+'os.wav'); f=int(.015*SR); o[:f]*=np.linspace(0,1,f)[:,None]; put(nar,o,F)
    nar=bp(nar,80,None); nar=nar/np.abs(nar).max(); nar=np.tanh(nar*2.2)/np.tanh(2.2); en=sosfilt(butter(1,5,'lp',fs=SR,output='sos'),np.abs(nar).max(1)); duck=1/(1+3.4*np.clip(en,0,1))[:,None]; fd=np.where((tt>F-.02)&(tt<F+1),np.maximum(duck,.75),duck)
    parts=dict(mus=m*mg*duck,fx=fxw*.58*fd,amb=amb*ag*duck,nar=nar*.80); mix=sum(parts.values())*env([(0,0),(.3,1),(DUR-1.2,1),(DUR,0)])[:,None]; mix=np.tanh(mix*1.15)*.93
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s16le',out+'ses.wav'],input=mix.astype(np.float32).tobytes(),check=True)
    r=lambda x,a,b: round(float(20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9)),1)
    for n_,x in [('mix',mix)]+list(parts.items()): print(n_,[r(x,a,a+4) for a in range(0,int(DUR)-3,4)])
