import numpy as np, subprocess, sys
from scipy.signal import butter, sosfilt, fftconvolve
SR=48000; DUR=45.8; N=int(SR*DUR); rng=np.random.default_rng(5); S='..'
TTS=sys.argv[1]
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
mus=np.zeros((N,2)); fx=np.zeros((N,2)); crowd=np.zeros((N,2))
# seyirci
nz=rng.standard_normal((N,2)); base=bp(nz,250,1100)+.35*bp(nz,1100,3200); lf=bp(rng.standard_normal((N,2)),None,3); lf/=np.abs(lf).max(); base*=1+.6*lf
voc=np.zeros((N,2))
for k in range(420):  # tek tek ses parcalari ("ooo")
    d=rng.uniform(.8,2.4); t0=rng.uniform(0,DUR); t=T(d); f0=rng.uniform(150,420)*(1+.10*np.sin(np.pi*t/d)); ph=2*np.pi*np.cumsum(f0+3*np.sin(2*np.pi*5*t+k))/SR; x=sum(np.sin(ph*h)/h**1.3 for h in range(1,7)); put(voc,x*np.sin(np.pi*t/d)**1.2,t0,1,rng.uniform(-.9,.9))
voc=bp(voc,280,1500); voc/=np.abs(voc).max(); base/=np.abs(base).max()
crowd=(base*1.0+voc*.8)*env([(0,0),(1.5,.35),(4.8,.4),(5.4,.12),(7.6,.12),(8.5,.2),(11.4,.3),(11.8,.55),(12.6,.3),(13.3,.6),(14.2,.3),(15.4,.35),(16.4,.7),(17.4,.25),(18.9,.08),(23.3,.05),(23.6,.12),(25,.3),(29.5,.5),(30.55,.6),(30.75,1.7),(34,1.6),(36.3,1.25),(36.7,.35),(40.9,.35),(41.2,.7),(44.6,.6),(45.8,0)])[:,None]
# yardimcilar
def boom(d=2.2,f=62,v=1): t=T(d); return v*np.sin(2*np.pi*(f*.5*t+f*.12*(1-np.exp(-t*9))*1.2))*np.exp(-t*2.0)*(1-np.exp(-t*400))+.35*v*bp(rng.standard_normal(len(t)),None,300)*np.exp(-t*7)*3
def taiko(f=78): t=T(.8); return np.sin(2*np.pi*(f*t+7*(1-np.exp(-t*18))*.35))*np.exp(-t*7)+.4*bp(rng.standard_normal(len(t)),150,1200)*np.exp(-t*45)
def whoosh(d=.7,lo=300,hi=3000): t=T(d); return bp(rng.standard_normal(len(t)),lo,hi)*np.sin(np.pi*t/d)**2*1.5
def kick(): t=T(.25); return np.sin(2*np.pi*(95*t+5*(1-np.exp(-t*40))*.5))*np.exp(-t*20)+.6*bp(rng.standard_normal(len(t)),900,4000)*np.exp(-t*90)
def saw(f,d,det=.004,n=5): t=T(d); return sum(((f*(1+det*(i-n//2))*t+rng.random())%1)*2-1 for i in range(n))/n
def brass(f,d,cut=900): t=T(d); x=saw(f,d)+.6*saw(f/2,d)+.35*saw(f*1.5,d); x=np.tanh(x*1.6); return bp(x,None,cut)*np.minimum(1,t/.05)*np.exp(-t*1.1)
def strs(f,d,a=.35,cut=2200): t=T(d); return bp(saw(f,d,.005,7),120,cut)*np.minimum(1,t/a)*np.minimum(1,(d-t)/min(.5,d/3))
nt=lambda m: 440*2**((m-69)/12)
# acilis
for m in (38,45,50,53): put(mus,strs(nt(m),5.6,1.8,900),0.1,.20,rng.uniform(-.5,.5))
put(fx,boom(3,55),.35,.8); put(fx,boom(3,50),3.0,.9); put(mus,brass(nt(38),2.6,700),3.0,.5)
for m in (62,65): put(mus,strs(nt(m),2.7,.8,1600),5.0,.09,rng.uniform(-.6,.6))
# aksiyon: 7.7 - 17.3, 132 bpm
bt=60/132/2; k=0; t=7.75
while t<17.15:
    bar=int((t-7.75)/(bt*8)); root=[50,50,46,48,50][bar%5]; pat=[0,12,7,12,3 if root==50 else 4,12,7,12]; g=.5+.5*min(1,(t-7.75)/6)
    put(mus,strs(nt(root+pat[k%8]),bt*1.05,.012,2600),t,.20*g,(-.5 if k%2 else .5)); 
    if t>10.2:
        if k%8 in(0,3,6): put(mus,taiko(70),t,.55*g)
        if k%2: put(mus,taiko(130),t,.12*g,.4)
    if k%8==0: put(mus,strs(nt(root-12),bt*8,.03,500),t,.30); 
    if k%8==0 and t>12: put(mus,strs(nt(root+24),bt*8,.2,3500),t,.10)
    k+=1; t+=bt
for x,z in ((10.75,1),(11.1,1),(11.95,1),(12.6,1),(13.0,1),(13.7,1),(14.35,1.2)): put(fx,kick(),x,.55*z)
put(fx,whoosh(.5),11.0,.5,-.4); put(fx,whoosh(.55),11.3,.55); put(fx,bp(rng.standard_normal(int(.6*SR)),200,1500)*np.exp(-T(.6)*5),11.35,.5,-.4); put(fx,whoosh(.6),12.75,.55); put(fx,kick(),13.3,.8,-.3); put(fx,whoosh(1.4,150,1200),14.7,.7); put(fx,boom(2.5,48),14.0,.7)
put(fx,boom(3,45),17.3,1.0); put(mus,brass(nt(38),2.2,500),17.3,.45)
hb=lambda: np.sin(2*np.pi*48*T(.22))*np.exp(-T(.22)*16)
x=17.9
while x<23.1: put(fx,hb(),x,1.0); put(fx,hb(),x+.24,.7); x+=.86 if x<21 else .62
wd=bp(rng.standard_normal((N,2)),200,700); put(fx,wd[:int(5.6*SR)]*np.sin(np.pi*T(5.6)/5.6)[:,None],17.5,.10)
br=T(1.25); put(fx,bp(rng.standard_normal(len(br)),700,3500)*np.sin(np.pi*br/1.25)**1.5*(.3+.7*br),20.9,.42); br=T(.8); put(fx,bp(rng.standard_normal(len(br)),500,2200)*np.exp(-br*4)*np.minimum(1,br*30),22.05,.35)
rs=T(1.0); put(fx,bp(rng.standard_normal(len(rs)),1500,7000)*(rs**3),22.33,.45)
# OSURUK
F=23.35
fa=load(S+'/snd/dry-fart.mp3'); fa/=np.abs(fa).max(); 
def slow(x,r): i=np.arange(0,len(x)-1,r); return np.stack([np.interp(i,np.arange(len(x)),x[:,c]) for c in(0,1)],1)
put(fx,slow(fa,.62),F,1.25); put(fx,slow(fa,.42),F+.02,.9); put(fx,slow(fa,.5),F+.62,.7); t=T(1.9); fr=62+38*np.exp(-t*1.4)+9*np.sin(t*23); ph=np.cumsum(fr)/SR; fz=np.tanh(3*np.sin(2*np.pi*ph)**3*(1+.6*np.sin(2*np.pi*ph*.5)))*np.exp(-t*1.25); put(fx,bp(fz,60,1600),F,.55)
put(fx,boom(4,42),F,1.5); put(mus,brass(nt(26),3.4,650),F,1.0); put(mus,brass(nt(38),3.4,900),F,.7); put(fx,whoosh(1.8,90,900),F+.05,.9); vb=load(S+'/snd/vine-boom.mp3'); put(fx,vb,F+.05,.4)
# ates
fi=bp(rng.standard_normal((int(5.6*SR),2)),60,900); fl=bp(rng.standard_normal((len(fi),1)),None,14); fl/=np.abs(fl).max(); t=T(5.6); put(fx,fi*(1+.9*fl)*(np.minimum(1,t/1.2)*np.minimum(1,(5.6-t)/1.2))[:,None],25.6,.75)
for i in range(90): d=T(.02); put(fx,rng.standard_normal(len(d))*np.exp(-d*300),rng.uniform(26.4,31),rng.uniform(.05,.25),rng.uniform(-.8,.8))
put(fx,whoosh(1.0,120,1500),26.0,.9); 
for x in (28.2,28.55,28.85): put(fx,whoosh(.45,200,1800),x,.6,.5 if x>28.3 else -.5)
k=0; t=26.35
while t<29.95:
    g=(t-26.35)/3.6; put(mus,taiko(66),t,.35+.5*g); put(mus,strs(nt([50,53,57,60][k%4]+12*(k//8%2)),.24,.01,3000),t,.10+.14*g,-.4+.8*(k%2)); k+=1; t+=.2273
for m in (38,45,50,57,62): t=T(3.5); put(mus,strs(nt(m),3.5,3.0,1800),26.45,.16,rng.uniform(-.5,.5))
t=T(.5); put(fx,bp(rng.standard_normal(len(t)),900,5000)*np.exp(-t*14),30.02,.8); put(fx,boom(1.5,60),30.02,.7)
for i in range(18): d=T(.05); put(fx,bp(rng.standard_normal(len(d)),1500,6000)*np.exp(-d*90),30.62+i*.018,.6,rng.uniform(-.6,.6))
put(fx,boom(4,40),30.65,1.6)
# gol: duduk + korna + zafer
def whis(d): t=T(d); return (np.sin(2*np.pi*(2750*t+9*np.sin(2*np.pi*34*t)))+.5*np.sin(2*np.pi*2900*t))*np.minimum(1,t*60)*np.minimum(1,(d-t)*30)
put(fx,whis(.25),31.5,.10); put(fx,whis(.9),31.85,.11)
for x in (32.2,32.9,33.6,34.6,35.3): h=saw(233,.55)+saw(349,.55); put(fx,bp(h,200,1800)*np.minimum(1,T(.55)*20)*np.minimum(1,(.55-T(.55))*20),x,.10,rng.uniform(-.8,.8))
CH=[(30.7,(38,50,57,62,66,69)),(32.4,(43,55,59,62,67,71)),(33.9,(45,57,61,64,69,73)),(35.2,(38,50,57,62,66,74))]
for i,(x,c) in enumerate(CH):
    d=(CH[i+1][0] if i<3 else 37.0)-x+.25
    for m in c: put(mus,strs(nt(m),d,.05,2800),x,.17,rng.uniform(-.6,.6)); 
    put(mus,brass(nt(c[0]),d,900),x,.55); put(mus,taiko(60),x,.9); put(mus,taiko(60),x+.85,.6)
for m in (50,57): put(mus,strs(nt(m),4.8,1,900),36.5,.07)
put(fx,boom(2.5,45),40.98,.9)
ph=load(S+'/snd/huss-huss-huss-phonk.mp3')[int(3.4*SR):int(8.2*SR)]; ph=ph/np.abs(ph).max(); e=T(len(ph)/SR); ph*=np.minimum(1,(e[-1]-e)/.9)[:,None]; put(fx,ph,41.05,.62)
# yanki
ir=rng.standard_normal((int(2.6*SR),2))*np.exp(-T(2.6)*2.3)[:,None]; ir=bp(ir,180,5000); ir/=np.sqrt((ir**2).sum(0))
wet=lambda x,g: x+g*np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in(0,1)],1)
mus=wet(mus,.45); fxw=wet(fx,.22); fxw=np.where((np.arange(N)/SR>41.05)[:,None],fx*.0+fx,fxw) 
# anlatim
SEG=[(.1,2.55,1.0),(2.75,4.5,5.1),(4.55,6.0,7.95),(6.35,7.5,10.6),(7.55,8.7,12.6),(8.8,11.15,14.35),(11.2,13.15,17.6),(13.35,14.5,20.6),(15.5,16.55,26.6),(16.62,17.52,28.1),(17.5,18.7,29.95),(18.9,20.7,32.4),(20.9,21.8,36.7),(21.78,25.18,37.65)]
v=load(TTS); nar=np.zeros((N,2))
def cut(a,b): x=v[int((a-.03)*SR):int(b*SR)].copy(); f=int(.02*SR); w=np.linspace(0,1,f)[:,None]; x[:f]*=w; x[-f:]*=w[::-1]; return x
for a,b,t in SEG: put(nar,cut(a,b),t)
put(nar,cut(14.5,14.62),F-.14)
subprocess.run(['ffmpeg','-y','-v','error','-ss','14.6','-t','0.62','-i',TTS,'-af','atempo=0.75','os.wav'],check=True); o=load('os.wav'); f=int(.015*SR); o[:f]*=np.linspace(0,1,f)[:,None]; put(nar,o,F)
nar=bp(nar,80,None); nar=nar/np.abs(nar).max(); nar=np.tanh(nar*2.2)/np.tanh(2.2); nar=nar+.10*wet(nar*0+nar,1)-.10*nar
en=sosfilt(butter(1,5,'lp',fs=SR,output='sos'),np.abs(nar).max(1)); duck=1/(1+3.4*np.clip(en,0,1))[:,None]; fd=np.where(((np.arange(N)/SR>F-.02)&(np.arange(N)/SR<F+1))[:,None],np.maximum(duck,.75),duck)
mix=mus*.50*duck+fxw*.58*fd+crowd*.55*duck+nar*.80
mix*=env([(0,1),(44.6,1),(45.8,0)])[:,None]; mix=np.tanh(mix*1.15)*.93
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s16le','ses.wav'],input=mix.astype(np.float32).tobytes(),check=True)
r=lambda a,b: 20*np.log10(np.sqrt((mix[int(a*SR):int(b*SR)]**2).mean())+1e-9)
for a,b in ((0,5),(5,7.7),(7.7,17.3),(17.3,23.3),(23.35,25),(26,30),(30.6,36.4),(36.6,41),(41.05,45)): print(a,b,round(r(a,b),1))
for n_,b_ in (('mus',mus*.5*duck),('fx',fxw*.58*fd),('crowd',crowd*.55*duck),('nar',nar*.8)): print(n_,[round(20*np.log10(np.sqrt((b_[int(a*SR):int((a+4)*SR)]**2).mean())+1e-9),1) for a in (1,8,13,18,23.3,27,31,37)])
