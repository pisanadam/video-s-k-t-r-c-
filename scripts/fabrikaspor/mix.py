import numpy as np,subprocess,sys
from zaman import N,DUR
SR=44100; S='../snd/'
def yuk(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float)
L=int(DUR*SR); mus=yuk('ses.wav')[:L]; mus=np.vstack([mus,np.zeros((L-len(mus),2))]); nar=np.zeros((L,2)); T={}
def ort(x,w):
    c=np.cumsum(np.concatenate([[0.],np.pad(x,(w//2,w-w//2-1),mode='edge')])); return (c[w:]-c[:-w])/w
def kon(b,x,t,v=1,fi=.01,fo=.05):
    x=x.copy(); a=int(fi*SR); o=min(len(x),int(fo*SR)); x[:a]*=np.linspace(0,1,a)[:,None]; x[-o:]*=np.linspace(1,0,o)[:,None]; i=int(t*SR); n=min(len(x),L-i); b[i:i+n]+=x[:n]*v
for f,a,b,t,_ in N:
    if f not in T: w=yuk('s/%02d.wav'%f); T[f]=w/np.sqrt((w[np.abs(w)>.02]**2).mean())*.16
    kon(nar,T[f][int(a*SR):int(b*SR)],t,1,.012,.03)
def hiz(x,k): i=np.arange(0,len(x)-1,k); return np.stack([np.interp(i,np.arange(len(x)),x[:,c]) for c in (0,1)],1)
df=yuk(S+'dry-fart.mp3'); vb=yuk(S+'vine-boom.mp3'); fa=yuk(S+'faaah.mp3'); fx=np.zeros((L,2))
kon(fx,hiz(df,.6),29.35,1.0); kon(fx,vb,29.5,.5)
for i in range(7): kon(fx,hiz(df,.75+i*.12),40.9+i*.19,.55)
for t,k,v in [(42.25,.55,.8),(56.1,.8,.5),(76.9,1.1,.4),(77.6,1.3,.4),(84.35,.7,.7),(104,.7,.6),(104.5,.85,.6),(141,.4,1.1),(141.25,.5,.9),(141.7,.45,.8)]: kon(fx,hiz(df,k),t,v)
for t in (17.45,63.45,84.72,98.8,111.05,149.35): kon(fx,vb,t,.45)
kon(fx,fa,88.05,.35); ph=yuk(S+'huss-huss-huss-phonk.mp3'); ph=ph[int(3.4*SR):int((3.4+DUR-165.2)*SR)]; kon(fx,ph,165.2,.62,.02,1.6)
i=np.arange(L)/SR
# kisik yerleri yukselt + tribun ugultusu
w=int(.6*SR); r=np.sqrt(ort((mus**2).mean(1),w)+1e-9); mus*=np.clip((.075/r)**.62,.7,5)[:,None]
def bant(sd,a,b): M=2**23; f=np.fft.rfft(np.random.default_rng(sd).standard_normal(M)); q=np.fft.rfftfreq(M,1/SR); f*=np.exp(-((np.log(np.maximum(q,1)/np.sqrt(a*b))/np.log(b/a)*2)**2)); y=np.fft.irfft(f,M)[:L]; return y/np.abs(y).std()/6
uy=np.stack([bant(1,350,1500),bant(2,350,1500)],1)+.4*np.stack([bant(3,1200,3500),bant(4,1200,3500)],1); uy/=uy.std()
sv=np.interp(i,[0,7.2,7.5,65.8,66.2,79.3,79.7,135.5,136.8,140.9,142.5,160,165,DUR],[0,0,1,1,.12,.12,1,1.2,.1,.05,1.3,1.4,.8,.8])
for g in (17.4,31.4,48.6,59.6,63.4,92.2,112.8,126.9,149.3): sv+=2.6*np.where(i>g,np.exp(-np.maximum(i-g,0)/1.7),0)*np.clip((i-g)/.15,0,1)
sv*=1+.18*np.sin(i*2.1)*np.sin(i*.73+1); mus+=uy*sv[:,None]*.028
mus*=np.interp(i,[0,165.2,165.4,DUR],[1,1,.45,.3])[:,None]
e=np.abs(nar).max(1); w=int(.08*SR); e=ort(e,w); d=1-.55*np.clip(e/.05,0,1); w=int(.15*SR); d=ort(d,w)[:,None]
m=(mus*.62+fx*.55)*d+nar*1.5; m=np.tanh(m*2.0)*.93; m[-int(.4*SR):]*=np.linspace(1,0,int(.4*SR))[:,None]
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ac','2','-ar',str(SR),'-i','-','-af','alimiter=limit=0.85:level=0','-c:a','pcm_s16le','son.wav'],input=m.astype(np.float32).tobytes(),check=True)
for q,b in (('anlatim',nar),): subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ac','2','-ar',str(SR),'-i','-',q+'.wav'],input=b.astype(np.float32).tobytes(),check=True)
bed=(mus*.62+fx*.55)*d; R=lambda x: 20*np.log10(np.sqrt((x**2).mean())+1e-9)
print('anlatim-zemin dB:',[(t,round(float(R(nar[int(t*SR):int((t+b-a)*SR)]*1.5)-R(bed[int(t*SR):int((t+b-a)*SR)])),1)) for f,a,b,t,_ in N])
