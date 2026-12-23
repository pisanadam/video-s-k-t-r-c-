# ses.py : filmin muzigi, efektleri, tribunu ve anlatimi -> fm/ses.wav   (gm klasorunden: python3 fm/ses.py)
import builtins,sys
sys.path[:0]=['.','fm']
from zaman import N as NAR,DUR as D_
builtins.DUR=D_; builtins.TTS=''
from muzik import *; import muzik as Mz
ns=lambda d: rng.standard_normal((int(d*SR),2))
def ped(t,d,r=33,v=.2): [put(mus,strs(nt(m),d,min(1,d/3),650),t,v,rng.uniform(-.5,.5)) for m in (r,r+7,r+12)]
def tikir(t0,t1,r=45,bt=.16,v=.2,dr=.35,g0=.55):
    t=t0;k=0; P_=[0,0,7,0,3,0,7,8]
    while t<t1-.02: g=g0+(1-g0)*(t-t0)/(t1-t0); put(mus,strs(nt(r+12+P_[k%8]),bt*1.15,.012,2600),t,v*g,-.35 if k%2 else .35); k%4==0 and put(mus,taiko(70),t,dr*g); k%8==6 and put(mus,taiko(95),t,dr*.6*g); t+=bt;k+=1
def vur(t,r=33,v=.8): put(fx,boom(3,48),t,v); put(mus,brass(nt(r),2.4,750),t,v*.7); put(mus,brass(nt(r+7),2.4,750),t,v*.45)
def yuk(t0,t1,v=.4): d=t1-t0; e=T(d); put(fx,bp(ns(d),500,6000)*((e/d)**2.5)[:,None],t0,v); put(mus,bp(np.sin(2*np.pi*np.cumsum(180*2**(2*e/d))/SR),None,3000)*(e/d)**2,t0,v*.3)
def zafer(t,r=50,v=.35):
    [put(mus,brass(nt(r+m),1.6 if i<3 else 2.8,2400),t+i*.22,v,p) for i,(m,p) in enumerate(((0,-.3),(4,.3),(7,-.2),(12,.2)))]; [put(mus,strs(nt(r+m),3.6,.3,3000),t+.6,v*.4) for m in (0,4,7,12,16)]; [put(mus,taiko(75),t+i*.33,.4) for i in range(5)]
def huzun(t,r=50,v=.3): [put(mus,brass(nt(r+m),.62 if i<3 else 1.8,1100),t+i*.42,v) for i,m in enumerate((3,2,1,0))]
def kalp(t0,t1,g=.62,v=1):
    t=t0
    while t<t1: h=np.sin(2*np.pi*48*T(.22))*np.exp(-T(.22)*16); put(fx,h,t,.95*v); put(fx,h,t+.2,.6*v); t+=g
def pat(t,v=1): put(fx,boom(3.5,44),t,1.2*v); put(fx,bp(ns(1.6),60,2600)*np.exp(-T(1.6)*3)[:,None],t,.6*v); put(fx,kick(),t,v)
def cin(t,m=88,v=.12): e=T(1.6); put(fx,sum(np.sin(2*np.pi*nt(m)*k*e)*np.exp(-e*(3+2*k))/k for k in (1,2.01,3.02)),t,v)
def mir(t,d=.8,v=.4): e=T(d); f=95+22*np.sin(e*31)+20*np.sin(e*7); put(fx,bp(np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR)),70,900)*np.sin(np.pi*e/d),t,v,rng.uniform(-.4,.4))
def roket(t,d,v=.5): e=T(d); put(fx,bp(ns(d),60,1100)*(np.minimum(1,e/.1)*np.minimum(1,(d-e)/.4)*(1+.4*np.sin(e*60)))[:,None],t,v)
def duduk(t,d=.5,v=.16): e=T(d); put(fx,np.sin(2*np.pi*np.cumsum(2850+130*np.sign(np.sin(2*np.pi*32*e)))/SR)*np.minimum(1,e/.02)*np.minimum(1,(d-e)/.05),t,v)
def carp(t,v=.6): put(fx,boom(1.2,70),t,v); put(fx,bp(ns(.3),300,3000)*np.exp(-T(.3)*18)[:,None],t,v*.8)
def sut(t,v=.9): put(fx,kick(),t,v); put(fx,bp(ns(.12),500,3500)*np.exp(-T(.12)*40)[:,None],t,v*.5)
def ag(t,v=.4): put(fx,bp(ns(.7),1800,7500)*np.exp(-T(.7)*7)[:,None],t,v)
def adim(t0,t1,g,v=.18):
    t=t0;k=0
    while t<t1: put(fx,taiko(120)*.5+0,t,v,(-.4,.4)[k%2]); put(fx,bp(ns(.08),800,4000)*np.exp(-T(.08)*50)[:,None],t,v*.6); t+=g; k+=1
def kay(t,d,a,b,v=.16): e=T(d); put(fx,np.sin(2*np.pi*np.cumsum(a*(b/a)**(e/d))/SR)*np.sin(np.pi*e/d)**.6,t,v)
def cimb(t0,t1,seq,bt,v=.4):
    t=t0;k=0
    while t<t1: m=seq[k%len(seq)]; m and put(mus,pluck(m,.7),t,v,-.2 if k%2 else .2); k%4==2 and put(mus,bp(rng.standard_normal(int(.05*SR)),5000,11000)*np.exp(-T(.05)*70),t,.10,.4); t+=bt;k+=1
def akor(t,d,ms,v=.10,c=2600): [put(mus,strs(nt(m),d,min(.6,d/3),c),t,v,rng.uniform(-.6,.6)) for m in ms]
TH=((50,53,57,62),(46,53,58,62),(41,53,57,60),(48,52,55,60))
def tema(t,bar,n,v=1,mel=True):
    M=((62,.0,.5),(65,.5,.25),(67,.75,.25),(69,1,.75),(67,1.75,.25),(65,2,.5),(62,2.5,.5),(65,3,.5),(64,3.5,.5))
    for i in range(n):
        ch=TH[i%4]; akor(t+i*bar,bar*1.15,[m+12 for m in ch[1:]],.10*v,3000); put(mus,brass(nt(ch[0]-12),bar*1.1,700),t+i*bar,.55*v); [put(mus,taiko(68 if j%2==0 else 95),t+i*bar+j*bar/4,(.55 if j==0 else .32)*v) for j in range(4)]
        for j in range(8): put(mus,strs(nt(ch[1+j%3]+12),bar/8*1.1,.012,2600),t+(i+j/8)*bar,.13*v,(-.4,.4)[j%2])
    if mel:
        for m,s,d in M:
            if s*bar<n*bar: put(mus,brass(nt(m),d*bar*1.25,2600),t+s*bar,.34*v,.1); put(mus,brass(nt(m-12),d*bar*1.25,1600),t+s*bar,.22*v,-.1)
fa=load(S+'/snd/dry-fart.mp3'); fa/=np.abs(fa).max(); vb=load(S+'/snd/vine-boom.mp3'); vb/=np.abs(vb).max(); ah=load(S+'/snd/faaah.mp3'); ah/=np.abs(ah).max()
def fart(t,k=.7,v=.8): put(fx,slow(fa,k),t,v)
def tribun(lv,g):
    i=np.arange(N)/SR; s=np.interp(i,[p[0] for p in lv],[p[1] for p in lv])
    for a,k in g: s+=k*np.where(i>a,np.exp(-np.maximum(i-a,0)/1.9),0)*np.clip((i-a)/.12,0,1)
    l=bp(rng.standard_normal((N,2)),None,2.5); l/=np.abs(l).max(); q=bp(rng.standard_normal((N,2)),300,1300); q/=q.std(); w=bp(rng.standard_normal((N,2)),1300,3600); w/=w.std(); amb.__iadd__((q+.35*w)*(1+.8*l)*s[:,None]*.035)
GOL=[(17.4,2.2),(31.4,2.8),(48.6,2.8),(59.6,2.0),(63.4,2.0),(92.2,2.8),(112.8,2.2),(126.9,3.0),(149.3,4.2)]
tribun([(0,0),(7.1,0),(7.5,1.1),(22.7,1),(23.05,.1),(24.6,.1),(24.8,.6),(28.4,.6),(28.9,.12),(29.3,.10),(29.6,1),(35,.35),(38,.4),(38.3,1),(65.8,.8),(66.1,.12),(75.1,.12),(75.3,1),(76.8,1),(77,.12),(79.4,.12),(79.7,.9),(82.2,.4),(84.2,.25),(86,.9),(98.3,.6),(101,1),(108.7,.8),(117,1),(119,1.3),(135,1.2),(136.5,.25),(138.2,.06),(140.9,.03),(141.6,1.2),(148,1),(153,1.6),(160,.8),(162,.45),(165,.6),(D_,.5)],GOL)
# 1 fabrika
e=T(7.5); put(fx,bp(np.tanh(2*np.sin(2*np.pi*50*e))+.5*np.sign(np.sin(2*np.pi*100*e)),45,500)*np.minimum(1,(7.5-e)/.3)*np.minimum(1,e/.2),0,.10); tikir(.1,7.2,38,.21,.22,.45); vur(.05,26,.9)
for t in (.0,.95,1.9,3.0,3.9): put(fx,bp(ns(.5),1500,7000)*np.exp(-T(.5)*6)[:,None],t,.16,)
carp(2.57,1.1); cin(2.57,72,.22); [sut(t,.45) for t in (4.0,4.4,4.8)]; [sut(5.1+i*.582,.4) for i in range(2)]; yuk(6.2,7.3,.35)
# 2 cikis
pat(7.3,.7); tema(7.3,1.3,4,1.0); adim(7.4,10,.40)
# 3 ilk gol
duduk(13.0,.7); sut(13.75,.6); tikir(12.6,17.3,45,.15,.2,.4); adim(14.2,16.3,.19,.22); put(fx,whoosh(.6,300,2500),15.0,.4); put(fx,whoosh(.6,300,2500),15.8,.4); sut(16.96,1); pat(17.45,.55); ag(17.45); huzun(18.5,50,.3)
# 4 karin
cimb(20.4,26.2,(38,0,45,0,41,45,0,44),.21,.5); [mir(t,d,.55) for t,d in ((20.7,.9),(21.6,.7),(22.3,.6),(24.9,1.1),(25.8,.4))]; e=T(1.8); put(fx,bp(ns(1.8),200,1200)*(np.maximum(0,np.sin(e*40+np.sin(e*13)*3))**4*np.sin(np.pi*e/1.8))[:,None],23,.6); akor(23,1.7,(57,62,66,69),.08)
# 5 fuze
ped(26.2,2.6,33,.18); [put(mus,taiko(70),t,.35) for t in (26.2,26.9,27.6,28.2)]; kalp(28.45,29.2,.42); osur(29.35); roket(29.5,1.9,.5); put(fx,whoosh(1.0,300,3500),30.3,.6); pat(31.42,.6); ag(31.42,.5); zafer(31.5,50,.42); yuk(30.3,31.4,.3)
# tekrar
ped(35,3.2,29,.2); fart(35.35,.36,.7); put(fx,boom(3,40),35.35,.8); put(fx,whoosh(2,90,700),35.4,.6); put(fx,bp(ns(.25),900,5000)*np.exp(-T(.25)*12)[:,None],34.95,.4)
# 6 koro
[akor(38.3+i*.75,.9,ch,.10) for i,ch in enumerate(((50,57,62,65),(46,58,62,65),(43,58,62,67)))]; [fart(40.9+i*.19,.75+i*.12,.62) for i in range(7)]; fart(42.25,.5,.8); vur(40.9,26,.6); put(fx,whoosh(2.4,90,900),41,.7)
[carp(t,.55) for t in (43.9,44.3,44.7,45.1)]; huzun(43.6,47,.2); put(fx,whoosh(.8,400,1800),43.5,.3)
islik([(69,0,.35),(74,.35,.9),(72,1.3,.3),(69,1.6,.8)],46.0,mus,.10); cimb(46.0,48.4,(38,0,45,50),.30,.55); adim(46,48,.55,.3); sut(48.45,.5); ag(48.62,.3); zafer(48.65,50,.42); tema(50.2,1.45,2,.75,False)
# 7 mandal
[cin(t,93,.10) for t in (54.4,54.6)]; e=T(.05); put(fx,bp(ns(.05),1500,6000)*np.exp(-e*60)[:,None],54.45,.9); cimb(53.2,56,(38,41,0,44),.23,.4); fart(56.55,.85,.55); tikir(56.1,64.2,43,.15,.22,.45); sut(59.35,.9); pat(59.62,.45); ag(59.62); huzun(60.4,48,.2); sut(63.1,.9); pat(63.42,.45); ag(63.42); akor(64.4,1.6,(50,53,57),.13); huzun(64.4,45,.25)
# 8 tuvalet
cimb(66.0,69.2,(50,57,53,57,50,57,56,57),.115,.45); adim(66,69.2,.10,.28); cimb(69.4,72.9,(38,0,44,0,43,0,42,0),.17,.5); [mir(69.6+i*.5,.45,.5) for i in range(6)]; akor(73,2.3,(57,61,64,69),.10); islik([(76,0,.3),(73,.35,.3),(69,.7,.7),(71,1.45,.6)],73.1,mus,.07); fart(73.9,1.1,.35); duduk(75.3,1.0); fart(76.95,1.1,.35); fart(77.6,1.3,.35); huzun(77.0,50,.24)
# 9 birakti
ped(79.5,4.6,33,.16); [put(mus,strs(nt(45+(i%2)),.3,.02,1500),80+i*.5*(1-i*.05),.18) for i in range(8)]; yuk(82.2,84.1,.35); kalp(82.3,84.1,.4,.8)
fart(84.3,.7,.7); e=T(.35); put(fx,np.sin(2*np.pi*np.cumsum(420*np.exp(-e*9)+90)/SR)*np.exp(-e*9),84.5,.9); put(fx,vb,84.72,.4); cin(85.2,84,.1)
adim(86.4,87.95,.17,.25); tikir(86.4,87.9,45,.13,.2,.3); kay(88.0,.75,500,2100,.22); put(fx,ah,88.05,.32); carp(89.15,1); cimb(89.4,92,(50,57,62,57,48,57,60,57),.18,.32); pat(92.22,.45); zafer(92.3,50,.42); tema(94,1.0,2,.6,False)
# 10 hakem
tikir(96,98.2,38,.2,.2,.35); cin(97.0,79,.16); kay(98.3,.5,900,200,.14); carp(98.8,1); put(fx,vb,98.85,.35); huzun(99.0,50,.28)
# 11 vantilator
e=T(2.6); put(fx,bp(ns(2.6),200,900)*(.5+.5*np.sin(e*22))[:,None]*np.sin(np.pi*e/2.6)[:,None],101,.4); vur(101,29,.7); cimb(101.2,103.5,(38,0,41,0,43,0,44,0),.2,.4)
e=T(4.8); f=20+70*np.minimum(1,e/1.4); put(fx,(bp(np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/SR)),40,600)[:,None]*.5+bp(ns(4.8),200,2600)*np.minimum(1,(e/1.2)**2)[:,None]*(1+.4*np.sin(2*np.pi*np.cumsum(f/6)/SR))[:,None])*np.minimum(1,(4.8-e)/.6)[:,None],103.85,.42); yuk(103.6,105.2,.3); tikir(103.6,108.6,41,.14,.22,.5); put(fx,whoosh(2.6,150,1500),105.6,.7)
cimb(108.7,110.4,(45,44,43,42),.23,.4); kay(110.35,.5,900,180,.14); carp(110.9,1); put(fx,vb,111,.35); huzun(111.0,46,.22); sut(112.35,.7); ag(112.82,.35); pat(112.82,.4); akor(114,3,(45,52,57,60),.10); [put(mus,taiko(75),114+i*.4,.35) for i in range(7)]
# 12 kule
vur(117,33,.8); tikir(117,119,45,.16,.2,.4)
[(put(mus,brass(nt(50+(0,2,3,5,7,8,10,12,14,15,17)[i]),1.0,1800),119.1+i*.24,.30),sut(119.1+i*.24,.5)) for i in range(11)]; tema(121.9,1.2,2,.8,False); put(fx,whoosh(1.0,200,1200),124.3,.4); kalp(124.4,125.1,.4,.7); sut(125.25,1.2); pat(125.25,.6); put(fx,whoosh(1.6,300,3000),125.3,.8); ag(126.92,.5); pat(126.92,.6); zafer(127,50,.45); tema(128.6,1.2,2,.75,False)
# 13 son saniye
[put(fx,np.sin(2*np.pi*(1900 if i%2 else 1500)*T(.04))*np.exp(-T(.04)*90),131+i*.5,.22) for i in range(14)]; tikir(131,138.1,38,.16,.24,.45,.4); ped(131,7.2,26,.2); adim(133,135.6,.24,.25)
put(fx,bp(ns(2.2),400,3500)*(np.sin(np.pi*T(2.2)/2.2)**1.5)[:,None],135.95,.5); yuk(136,138.1,.4); put(mus,strs(nt(88),2.9,1.8,5000),137.6,.05); kalp(138.25,140.6,.6,1.1)
osur(141.0); [fart(141+i*.13,.38+i*.05,.65) for i in range(7)]; pat(141,1.3); put(fx,whoosh(3,60,600),141.1,1.0); roket(141.1,7,.55)
e=T(3); put(fx,bp(ns(3),25,140)*(np.exp(-e*.6)*(1+.6*np.sin(e*38)))[:,None],143.2,1.4); [carp(143.3+i*.35,.35) for i in range(6)]
kay(145.5,2.2,300,1900,.12); put(fx,whoosh(2.2,120,2000),145.4,.9); tikir(143.2,149.2,45,.13,.24,.5); yuk(147.3,149.25,.5); put(fx,whoosh(1.2,400,4500),148.1,.8); pat(149.32,1.3); ag(149.32,.8); put(fx,bp(ns(1.0),900,6000)*np.exp(-T(1)*5)[:,None],149.35,.6)
zafer(149.6,50,.5); tema(151.2,1.3,4,1.05); tema(156.4,1.2,3,.8,False); [cin(t,86,.10) for t in (157,157.2,157.4)]
[(cin(151+i*.9,79+(i%4)*3,.05)) for i in range(9)]; akor(160.0,5.0,(38,45,50),.13,900); cimb(160.1,164.8,(38,0,0,45,0,0,41,0),.26,.28)
put(fx,whoosh(.5,300,3000),165.0,.6); fart(165.75,1.0,.0); phonk(165.2,D_-165.2)
# miks
ir=rng.standard_normal((int(2.6*SR),2))*np.exp(-T(2.6)*2.3)[:,None]; ir=bp(ir,180,5000); ir/=np.sqrt((ir**2).sum(0)); wet=lambda x,g: x+g*np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in (0,1)],1)
tt=(np.arange(N)/SR)[:,None]; gate=env([(0,1),(29.05,1),(29.2,.15),(29.34,.05),(29.36,1),(138.1,1),(138.4,.35),(140.6,.2),(140.75,.0),(140.98,.0),(141,1),(165,1),(165.2,.0),(D_,0)])[:,None]
m=wet(mus,.45)*gate; fxw=np.where(tt>165.2,fx,wet(fx,.18)); nar=np.zeros((N,2)); W={}
for f,a,b,t,_ in NAR:
    if f not in W: w=load('fm/s/%02d.wav'%f); W[f]=w/np.sqrt((w[np.abs(w)>.02]**2).mean())*.16
    x=W[f][int(a*SR):int(b*SR)].copy(); o=int(.012*SR); q=int(.03*SR); x[:o]*=np.linspace(0,1,o)[:,None]; x[-q:]*=np.linspace(1,0,q)[:,None]; put(nar,x,t)
nar=bp(nar,80,None); nar=nar/np.abs(nar).max(); nar=np.tanh(nar*2.2)/np.tanh(2.2); en=sosfilt(butter(1,5,'lp',fs=SR,output='sos'),np.abs(nar).max(1)); du=1/(1+6.5*np.clip(en,0,1))[:,None]; fd=du.copy()
for F in (29.35,141.0): fd=np.where((tt>F-.02)&(tt<F+1),np.maximum(du,.42),fd)
parts=dict(mus=m*.50*du,fx=fxw*.56*fd,amb=amb*.62*du*np.where(tt>165,.8,gate**.5),nar=nar*.82); 
if __name__=='__main__':
    mix=sum(parts.values())*env([(0,0),(.15,1),(D_-.6,1),(D_,0)])[:,None]; mix=np.tanh(mix*1.15)*.93
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','alimiter=limit=0.89:level=0','-c:a','pcm_s16le','fm/ses.wav'],input=mix.astype(np.float32).tobytes(),check=True)
    r=lambda x,a,b: float(20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9)); z=parts['mus']+parts['fx']+parts['amb']
    print('mix  ',[round(r(mix,a,a+5)) for a in range(0,176,5)]); [print('%-5s'%k,[round(r(x,a,a+5)) for a in range(0,176,5)]) for k,x in parts.items()]
    print('anlatim-zemin',[(t,round(r(parts['nar'],t,t+b-a)-r(z,t,t+b-a),1)) for f,a,b,t,_ in NAR])
