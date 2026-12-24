# ses.py : filmin muzigi, efektleri, tribunu ve anlatimi -> ts/ses.wav   (gm klasorunden: python3 ts/ses.py)
import builtins,sys
sys.path[:0]=['.','ts']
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
def kemence(seq,t0,bt,v=.22):   # kemence gibi hizli yay (bastan yazilmis ezgi, 7/16 horon)
    t=t0
    for m,k in seq:
        d=bt*k; e=T(d*1.12); f=nt(m)*(1+.006*np.sin(2*np.pi*6.5*e)); ph=np.cumsum(f)/SR
        x=((ph%1)*2-1)+.6*((ph*1.498%1)*2-1)+.25*((ph*2.003%1)*2-1); x=bp(np.tanh(x*1.4),420,5200)*np.minimum(1,e/.012)*np.minimum(1,np.maximum(0,d*1.12-e)/.03)*(1-.35*e/(d*1.12))
        put(mus,x,t,v,.15); t+=d
    return t
HZ=[[(74,2),(76,2),(77,1),(76,2)],[(74,2),(72,2),(74,1),(69,2)],[(72,2),(74,2),(76,1),(74,2)],[(72,1),(70,1),(69,2),(67,1),(69,2)],[(77,2),(76,2),(77,1),(79,2)],[(77,1),(76,1),(74,2),(76,1),(74,2)],[(72,2),(70,2),(69,1),(70,2)],[(69,2),(74,2),(74,3)]]
def horon(t0,t1,v=1):
    bt=.0922; bar=bt*7; t=t0;k=0
    while t+bar<=t1+.05:
        kemence(HZ[k%8],t,bt,.24*v); put(mus,strs(nt(50),bar*1.1,.02,900),t,.16*v); [put(mus,taiko(f_),t+o*bt,a*v) for o,f_,a in ((0,68,.75),(2,120,.32),(4,95,.5),(5,120,.3))]; [put(fx,bp(ns(.10),120,1500)*np.exp(-T(.10)*34)[:,None],t+o*bt,.34*v,p_) for o,p_ in ((0,-.2),(4,.2))]; t+=bar;k+=1
def deniz_(t,d,v=.4): e=T(d); put(fx,bp(ns(d),120,2200)*((.45+.55*np.sin(2*np.pi*e/3.1-.6)**2)*np.minimum(1,e/.25)*np.minimum(1,(d-e)/.3))[:,None],t,v)
def su(t,v=.8): put(fx,bp(ns(1.9),250,6500)*(np.exp(-T(1.9)*2.1)*np.minimum(1,T(1.9)/.04))[:,None],t,v); put(fx,boom(2,52),t,v*.8)
def slurp(t,v=.4): e=T(.42); put(fx,bp(ns(.42),700,4200)*((np.sin(np.pi*e/.42)**1.5)*(.55+.45*np.sin(2*np.pi*(26+30*e)*e)))[:,None],t,v,rng.uniform(-.4,.4))
def sap(t,v=.35): put(fx,bp(ns(.13),300,2600)*np.exp(-T(.13)*28)[:,None],t,v); put(fx,taiko(130),t,v*.5)
def karton(t,d=.3,v=.4): put(fx,bp(ns(d),350,2800)*(np.sin(np.pi*T(d)/d)*(.6+.4*np.sign(np.sin(T(d)*90))))[:,None],t,v)
def bant(t,d=.7,v=.35): e=T(d); put(fx,bp(ns(d),1600,8000)*((.4+.6*np.abs(np.sin(2*np.pi*42*e)))*np.minimum(1,e/.03)*np.minimum(1,(d-e)/.03))[:,None],t,v)
def sisir(t,d,a,b,v=.3): e=T(d); f=a*(b/a)**(e/d); put(fx,bp(np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/SR)),60,1800)*np.sin(np.pi*e/d)**.4,t,v)
GOL=[(10.95,2.6),(28.45,2.6),(40.8,2.0),(52.5,2.2),(67.98,3.0),(80.4,2.6),(90.8,2.0),(100.65,2.4),(122.0,4.0)]
tribun([(0,.9),(5,1.1),(13.8,1),(14.15,.05),(17.2,.05),(17.4,.6),(19.0,.3),(19.6,.06),(19.95,.9),(21.3,.8),(21.5,.12),(25.8,.12),(26,1),(32.2,.5),(38,.45),(43.3,.6),(46,.9),(56.2,.9),(56.6,.35),(59,.2),(61,.12),(61.3,.9),(64.8,.7),(66.5,.45),(68,1),(76,1.2),(83.3,.5),(88.5,.35),(91,.8),(96,1.1),(103,1),(103.4,1.1),(106,.5),(109,.2),(110.4,.04),(111.4,.03),(111.7,1.1),(115.7,1),(115.85,.02),(119.35,.02),(119.5,.9),(124,1.6),(128,.9),(128.4,.35),(133.8,.5),(D_,.5)],GOL)
# 1 deplasman
vur(.05,26,1.0); tikir(.3,2.85,38,.17,.24,.5); adim(.2,2.8,.29,.30); pat(2.88,.7); tema(2.9,1.05,2,1.0); adim(3,4.9,.42,.36); vur(5.0,29,.7); tikir(5.0,7.35,41,.16,.22,.4); cin(7.2,76,.1)
# 2 salah golu
duduk(7.4,.35); adim(7.5,9.4,.18,.24); tikir(7.45,9.5,45,.14,.24,.45); put(fx,whoosh(.5,300,2500),7.95,.45); put(fx,whoosh(.5,300,2500),8.7,.45); yuk(9.4,10.35,.3); sut(10.4,1.1); put(fx,whoosh(.7,500,4500),10.42,.6); ag(10.95,.5); pat(10.95,.6); tema(11.9,1.1,2,.75,False); akor(11.0,2.6,(57,62,65),.10)
# 3 fasulye, hamsi
cimb(14.25,17.2,(38,0,45,0,41,45,0,44),.19,.5); [cin(t,98,.05) for t in (14.6,15.5,16.4)]; [slurp(t,.35) for t in (14.75,15.62,16.5)]; mir(16.6,.6,.5)
ped(17.3,2.2,33,.18); [mir(t,d,.45) for t,d in ((17.6,.6),(18.5,.8))]; kalp(18.5,19.6,.42); osur(19.85); put(fx,whoosh(2.4,90,1100),20.0,.7)
deniz_(21.35,4.6,.55); ped(21.4,2.4,29,.2); put(fx,whoosh(2.3,120,900),21.5,.5); yuk(22.7,23.95,.4); su(24.0,1.0); vur(24.0,33,.9); put(mus,strs(nt(74),1.8,.2,4500),24.1,.12); su(24.5,.4)
tikir(25.9,27.3,45,.12,.24,.5); kay(25.95,1.35,1500,420,.12); put(fx,whoosh(1.3,200,2400),26.0,.6); sut(27.32,1.3); pat(27.32,.8); put(fx,vb,27.34,.35); [sap(28.05+i*.13,.4) for i in range(2)]; ag(28.42,.6); pat(28.42,.45); zafer(28.5,50,.42); tema(29.75,1.2,2,.8,False); [sap(29.8+i*.2,.34) for i in range(11)]
# 4 cay
islik([(74,0,.3),(77,.35,.3),(76,.7,.3),(74,1.05,.7),(69,1.9,.6)],32.35,mus,.08); cimb(32.3,38.0,(50,57,62,57,48,57,60,57),.235,.42); [cin(t,100+(i%3)*2,.045) for i,t in enumerate((32.6,33.1,33.55,34.1,34.9,35.6,36.4,37.1,37.7))]; [slurp(t,.5) for t in (35.25,36.15,36.75,37.5)]; akor(34.8,3.2,(50,57,62,65),.07)
cimb(38.05,40.7,(38,0,0,45,0,0,41,0),.17,.4); [slurp(t,.3) for t in (38.8,39.9)]; put(fx,whoosh(2.2,200,900),38.2,.22); cin(40.75,84,.18); zafer(40.85,50,.36); slurp(41.42,.35); put(fx,vb,41.98,.4); huzun(42.05,47,.24); e=T(.35); put(fx,bp(ns(.35),2500,9000)*np.exp(-e*14)[:,None],42.4,.3)
# 5 horon
horon(43.4,56.3,1.0); [carp(t,.32) for t in np.arange(49.45,52.2,.3227)]; [put(fx,boom(.8,40),t,.35) for t in np.arange(49.45,52.2,.6454)]; ag(53.35,.18); cin(52.5,84,.16); zafer(52.6,50,.36)
# 6 rovasata
ped(56.4,2.6,26,.22); put(mus,strs(nt(74),2.6,1.2,4000),56.5,.06); put(fx,boom(3,40),56.45,.8); kalp(57.3,59.0,.62,.8); cin(58.6,79,.08)
put(fx,whoosh(1.0,120,900),59.35,.7); kalp(59.9,60.9,.46,.9); yuk(59.9,60.95,.35); put(mus,strs(nt(86),1.1,.6,5000),59.9,.06); sut(60.99,1.6); pat(60.99,1.0); put(fx,vb,61.0,.3); put(fx,whoosh(1.5,300,3500),61.05,.8); carp(62.15,.5)
roket(62.4,2.5,.30); put(fx,whoosh(2.4,200,1500),62.4,.6); [put(mus,brass(nt(m),1.1,1700),t,.3) for m,t in ((50,62.6),(53,63.8),(57,65.3))]; tikir(62.4,67.9,45,.14,.18,.4); kay(64.95,1.7,1300,800,.05); yuk(66.7,67.9,.4); put(fx,whoosh(.9,400,4500),67.1,.7); ag(67.95,.7); pat(67.95,.9); zafer(68.05,50,.5); tema(69.0,1.15,2,1.0)
# 7 dev top
fart(71.55,.8,.45); [sisir(72.05+i*.5,.42,70+i*16,110+i*26,.34) for i in range(8)]; [fart(72.1+i*.5,1.0-i*.06,.34) for i in range(8)]; tikir(71.4,75.8,38,.16,.16,.35); put(fx,boom(2.5,45),75.75,.8); vur(75.0,29,.6)
e=T(4.6); put(fx,bp(ns(4.6),25,170)*(np.minimum(1,e/.3)*np.minimum(1,(4.6-e)/.8)*(1+.5*np.sin(2*np.pi*3.2*e)))[:,None],76.0,1.6); tikir(76.0,80.3,45,.115,.26,.55); adim(76.1,79,.11,.22); [(carp(t,.6),kay(t+.03,.22,600,160,.16)) for t in (76.75,77.25,77.9,78.25,78.45)]
pat(80.4,.9); [carp(80.4+i*.22,.5) for i in range(4)]; ag(80.45,.5); zafer(80.5,50,.42); huzun(82.0,50,.24); [cin(82.0+i*.16,96+(i%3)*3,.05) for i in range(9)]; kay(82.75,.4,200,900,.18); cin(82.78,90,.12)
# 8 kargo
cimb(83.4,88.5,(45,0,52,0,57,0,52,55),.145,.45); karton(83.55,.3); sut(84.1,.35); karton(84.4,.35,.5); bant(84.62,.75,.4); fart(85.15,1.35,.20); adim(85.65,86.85,.24,.28); karton(87.35,.3,.4); cin(87.6,88,.14); cin(87.75,95,.12)
ped(88.6,1.6,33,.18); karton(89.75,.4,.6); [put(mus,taiko(75),88.7+i*.22,.12+.04*i) for i in range(7)]; fart(90.15,.6,.9); pat(90.15,.6); put(fx,whoosh(1.2,300,3000),90.15,.6); ag(90.78,.45); zafer(90.85,50,.40); tema(92.4,.8,2,.75,False)
# 9 kale
[mir(94.1+i*.45,.4,.45) for i in range(3)]; e=T(1.3); put(fx,bp(np.tanh(2*np.sin(2*np.pi*np.cumsum(60+25*np.sin(e*9))/SR)),60,900)*np.sin(np.pi*e/1.3),94.1,.30); yuk(94.2,95.4,.35); carp(95.4,1.1); put(fx,boom(2,44),95.4,.8); huzun(95.6,45,.2)
cimb(96.8,100.4,(50,57,62,57,48,57,60,57),.115,.42); tikir(96.8,100.4,45,.115,.22,.5); adim(96.8,100.3,.10,.36); kay(97.4,.5,900,500,.07); kay(98.4,.5,950,520,.07); carp(100.62,1.3); pat(100.62,.7); zafer(100.75,50,.42); huzun(101.9,47,.18); [slurp(t,.16) for t in (102.2,102.8)]
# 10 son saniye
[put(fx,np.sin(2*np.pi*(1900 if i%2 else 1500)*T(.04))*np.exp(-T(.04)*90),103.2+i*.5,.24) for i in range(15)]; vur(103.2,26,.8); tikir(103.2,109.3,38,.16,.2,.4,.45); ped(103.2,7.2,26,.18)
e=T(.45); put(fx,np.sin(2*np.pi*np.cumsum(520*np.exp(-e*5)+110)/SR)*np.sin(np.pi*e/.45),105.55,.8); put(fx,vb,105.95,.35); kay(105.9,.3,130,420,.25); mir(106.4,.8,.5)
put(fx,bp(ns(1.9),400,3500)*(np.sin(np.pi*T(1.9)/1.9)**1.5)[:,None],107.45,.6); yuk(107.5,109.25,.4); put(mus,strs(nt(88),1.9,1.0,5000),109.0,.05); kalp(109.35,111.0,.55,1.1)
osur(111.45); [fart(111.45+i*.12,.38+i*.05,.6) for i in range(6)]; pat(111.45,1.3); put(fx,whoosh(2.6,60,600),111.5,1.0); roket(111.5,4.2,.6); e=T(2.4); put(fx,bp(ns(2.4),25,140)*(np.exp(-e*.8)*(1+.6*np.sin(e*38)))[:,None],111.6,1.2)
kay(113.7,2.0,420,2300,.13); put(fx,whoosh(2.0,150,2500),113.6,.9); tikir(113.6,115.75,45,.12,.24,.5)
akor(115.8,3.7,(38,50,57,62,69),.13,1800); [cin(116.0+i*.42,(86,93,90,98,95,93,102,98)[i],.07) for i in range(8)]; put(fx,whoosh(2.4,100,700),116.2,.45); kay(117.3,.9,700,380,.05); cin(118.15,72,.2); sut(118.15,.6)
kay(119.45,1.55,2600,500,.14); put(fx,whoosh(1.6,200,3500),119.45,.9); roket(119.5,1.6,.4); yuk(119.6,121.0,.45); cin(121.03,76,.45); cin(121.03,83,.25); sut(121.03,1.3); put(fx,boom(1.6,60),121.03,.7)
ag(121.98,.8); pat(121.98,1.2); zafer(122.1,50,.5); tema(123.3,1.2,4,1.05); [cin(126.3+i*.2,86,.10) for i in range(3)]
# 11 hoca
akor(128.3,5.6,(38,45,50),.13,900); cimb(128.4,133.8,(38,0,0,45,0,0,41,0),.26,.26); put(fx,whoosh(.4,300,3000),134.0,.6); phonk(134.2,D_-134.2)
# miks
ir=rng.standard_normal((int(2.6*SR),2))*np.exp(-T(2.6)*2.3)[:,None]; ir=bp(ir,180,5000); ir/=np.sqrt((ir**2).sum(0)); wet=lambda x,g: x+g*np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in (0,1)],1)
tt=(np.arange(N)/SR)[:,None]; gate=env([(0,1),(19.55,1),(19.7,.15),(19.84,.05),(19.86,1),(109.2,1),(109.5,.35),(111.05,.2),(111.2,.0),(111.43,.0),(111.45,1),(134,1),(134.2,.0),(D_,0)])[:,None]
m=wet(mus,.45)*gate; fxw=np.where(tt>134.2,fx,wet(fx,.18)); nar=np.zeros((N,2)); W={}
for f,a,b,t,_ in NAR:
    if f not in W: w=load('ts/s/%02d.wav'%f); W[f]=w/np.sqrt((w[np.abs(w)>.02]**2).mean())*.16
    x=W[f][int(a*SR):int(b*SR)].copy(); o=int(.012*SR); q=int(.03*SR); x[:o]*=np.linspace(0,1,o)[:,None]; x[-q:]*=np.linspace(1,0,q)[:,None]; put(nar,x,t)
nar=bp(nar,80,None); nar=nar/np.abs(nar).max(); nar=np.tanh(nar*2.2)/np.tanh(2.2); en=sosfilt(butter(1,5,'lp',fs=SR,output='sos'),np.abs(nar).max(1)); du=1/(1+6.5*np.clip(en,0,1))[:,None]; fd=du.copy()
for F in (19.85,111.45): fd=np.where((tt>F-.02)&(tt<F+1),np.maximum(du,.42),fd)
parts=dict(mus=m*.50*du,fx=fxw*.56*fd,amb=amb*.62*du*np.where(tt>134,.8,gate**.5),nar=nar*.82); 
# anlatim zeminden en az 5 dB yukarida kalsin
_r=lambda x,a,b: 20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9); _z=parts['mus']+parts['fx']+parts['amb']; kis=np.zeros(N)
for f,a,b,t,_ in NAR:
    k=5-(_r(parts['nar'],t,t+b-a)-_r(_z,t,t+b-a))
    if k>0 and _!='VE OSSSSURDU!': kis=np.maximum(kis,k*np.interp(np.arange(N)/SR,[t-.2,t-.03,t+b-a,t+b-a+.25],[0,1,1,0]))
for k in ('mus','fx','amb'): parts[k]=parts[k]*(10**(-kis/20))[:,None]
parts['fx']=np.where(tt>134,parts['fx']*1.3,parts['fx'])
if __name__=='__main__':
    mix=sum(parts.values())*env([(0,0),(.15,1),(D_-.6,1),(D_,0)])[:,None]; mix=np.tanh(mix*1.15)*.93
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','alimiter=limit=0.89:level=0','-c:a','pcm_s16le','ts/ses.wav'],input=mix.astype(np.float32).tobytes(),check=True)
    r=lambda x,a,b: float(20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9)); z=parts['mus']+parts['fx']+parts['amb']
    print('mix  ',[round(r(mix,a,a+5)) for a in range(0,146,5)]); [print('%-5s'%k,[round(r(x,a,a+5)) for a in range(0,146,5)]) for k,x in parts.items()]
    print('anlatim-zemin',[(t,round(r(parts['nar'],t,t+b-a)-r(z,t,t+b-a),1)) for f,a,b,t,_ in NAR])
