# ses.py : filmin muzigi, efektleri, tribunu ve anlatimi -> gs/ses.wav   (gm klasorunden: python3 gs/ses.py)
import builtins,sys
sys.path[:0]=['.','gs']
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
def kukre(t,d,v=1.0):   # aslan kukremesi (bastan yapildi)
    e=T(d); f=np.interp(e/d,[0,.12,.45,.8,1],[70,150,120,85,55])*(1+.04*np.sin(e*37)); ph=np.cumsum(f)/SR; x=((ph%1)*2-1)+.7*((ph*.5%1)*2-1)+.5*rng.standard_normal(len(e)); x*=(.55+.45*np.sin(2*np.pi*27*e+2*np.sin(e*11)))
    x=bp(np.tanh(x*2.2),70,1500)+.45*bp(np.tanh(x*2),1500,3600); put(fx,x*np.interp(e/d,[0,.07,.5,.85,1],[0,1,.9,.45,0]),t,v); put(fx,boom(d,42),t,.7*v)
def vik(t,v=.3): e=T(.5); f=np.interp(e,[0,.1,.5],[420,760,300]); put(fx,bp(np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/SR)),250,3000)*np.sin(np.pi*e/.5)**.7*(.7+.3*np.sin(e*70)),t,v)
def yay(t,d=1.0,v=.5): e=T(d); f=170*(1+.55*np.exp(-e*2.2)*np.sin(2*np.pi*11*e))*(1+.5*e/d); put(fx,bp(np.tanh(2.2*np.sin(2*np.pi*np.cumsum(f)/SR)),90,2600)*np.exp(-e*2.6),t,v)
def plop(t,v=.6): e=T(.3); put(fx,np.sin(2*np.pi*np.cumsum(420*np.exp(-e*13)+80)/SR)*np.exp(-e*9),t,v); put(fx,bp(ns(.25),150,1600)*np.exp(-T(.25)*18)[:,None],t,v*.7)
def fokur(t0,t1,v=.3):
    for t in np.arange(t0,t1,.085): e=T(.09); f0=rng.uniform(180,420); put(fx,np.sin(2*np.pi*np.cumsum(f0*(1+5*e))/SR)*np.sin(np.pi*e/.09),t+rng.uniform(0,.05),v*rng.uniform(.3,1),rng.uniform(-.5,.5))
def hortum_(t,d,v=.6): e=T(d); q=bp(ns(d),50,900)*(.65+.35*np.sin(2*np.pi*.9*e))[:,None]+.4*bp(ns(d),900,3200)*(.5+.5*np.sin(2*np.pi*.9*e+1.5))[:,None]; put(fx,q*(np.minimum(1,e/.3)*np.minimum(1,(d-e)/.6))[:,None],t,v)
def cizir(t,d,v=.2): e=T(d); put(fx,bp(ns(d),3500,10000)*(np.minimum(1,e/.2)*np.minimum(1,(d-e)/.5)*(.6+.4*np.sign(np.sin(e*55+3*np.sin(e*13)))))[:,None],t,v)
GOL=[(24.3,2.4),(39.7,2.6),(55.65,2.8),(66.1,2.2),(94.8,1.6),(95.6,1.6),(96.4,1.6),(97.2,1.6),(98.0,1.8),(98.6,3.6)]
tribun([(0,1.0),(3.5,1.2),(7.9,1.1),(8.05,.04),(12.0,.04),(12.15,1.1),(14.8,.5),(15.15,.1),(15.3,.9),(17.5,.6),(19.2,.18),(23.8,.15),(24.3,.9),(27.9,.8),(30,1.2),(32.1,.7),(34.0,.15),(34.4,.8),(37,.8),(41,.8),(43,1.0),(45.5,.7),(50.5,.9),(52,.3),(53,.5),(56,1),(58.4,.5),(61,.35),(66,.6),(69,.6),(72.5,.4),(76,.7),(80,.8),(81.5,.12),(82.6,.03),(86.0,.02),(86.25,1.2),(93,1),(100,1.4),(102,.6),(104.5,.12),(107.5,.15),(110.4,.2),(117,.35),(D_,.5)],GOL)
# 1 acilis
vur(.05,26,1.0); tikir(.2,3.45,38,.15,.24,.5); adim(.2,3.4,.29,.34); put(fx,whoosh(2.2,90,900),.1,.5); vur(2.35,29,.7)
akor(3.5,3.0,(50,57,62,66,69),.15); [cin(3.6+i*.17,(74,78,81,86,90,93)[i%6],.09) for i in range(14)]; [put(mus,brass(nt(m),.9,2400),3.5+i*.28,.3,p) for i,(m,p) in enumerate(((50,-.2),(54,.2),(57,-.2),(62,.2)))]; cimb(6.3,7.95,(38,0,45,0,41,45,0,44),.19,.5); cin(6.6,93,.12); [put(fx,bp(ns(.12),3000,8000)*np.sin(np.pi*T(.12)/.12)[:,None],6.4+i*.29,.16) for i in range(3)]
# 2 corba + sis
fokur(8.0,12.0,.34); cimb(8.0,12.0,(38,0,45,0,41,45,0,44),.21,.55); slurp(10.6,.5); slurp(10.95,.5); [mir(t,d,.5) for t,d in ((9.6,.5),(11.4,.65))]; put(fx,whoosh(.4,300,1800),10.35,.2)
duduk(12.12,.4,.2); vur(12.12,29,.5); ped(12.3,2.8,33,.2); [mir(t,.5,.55) for t in (12.8,13.4,14.0,14.5)]; kalp(13.0,15.0,.42,.9); yuk(13.7,15.1,.35)
osur(15.2); [fart(15.2+i*.075,.42+i*.05,.55) for i in range(10)]; pat(15.2,1.2); put(fx,whoosh(2.6,60,700),15.25,.9); ped(17.0,7.0,29,.22); put(fx,whoosh(3.5,70,500),16.9,.5); put(mus,strs(nt(74),4.5,1.4,3200),17.2,.07); cimb(19.2,22.0,(38,0,0,45,0,0,41,0),.23,.34); carp(20.35,.3); kay(20.45,.25,700,350,.08); cin(21.5,90,.08)
put(mus,strs(nt(81),1.9,.9,4500),22.2,.07); cin(23.6,79,.14); cin(24.3,84,.16); pat(24.3,.7); zafer(24.4,50,.40); tema(25.95,1.0,2,.8,False)
# 3 aslan
ped(27.9,2.2,26,.28); [put(mus,taiko(60),27.95+i*.36,.6) for i in range(6)]; mir(28.6,1.2,.3); kukre(30.03,1.95,1.25); pat(30.05,.7); [put(fx,bp(ns(1.8),60,300)*np.sin(np.pi*T(1.8)/1.8)[:,None],30.05,1.0)]
cimb(32.15,33.9,(38,0,45,0,41,45,0,44),.2,.45); kalp(33.0,34.1,.4,.9); mir(33.95,.32,.5); osur(34.3); fart(34.32,.5,.8); pat(34.3,1.0); put(fx,whoosh(2.6,120,1600),34.35,1.0); vik(35.95,.42); vik(36.5,.36)
tikir(37.0,39.4,45,.11,.26,.5); [put(fx,taiko(85),37.0+i*.135,.42,(-.3,.3)[i%2]) for i in range(15)]; put(fx,whoosh(.7,300,2500),39.05,.6); ag(39.62,.7); pat(39.7,.7); zafer(39.8,50,.42); vik(41.3,.25); tema(41.0,.95,2,.6,False); vik(42.3,.2)
# 4 kaka baraji
duduk(42.95,.35,.18); vur(43.0,29,.5); tikir(43.0,45.0,41,.17,.2,.4); [mir(t,d,.5) for t,d in ((45.3,.5),(46.0,.6),(46.8,.5))]; cimb(45.0,47.4,(38,0,45,0,41,45,0,44),.2,.4); fart(46.4,1.1,.3); [plop(t,.7) for t in (47.05,47.45)]; pat(47.75,.9); [plop(47.75+i*.11,.8) for i in range(4)]; put(fx,vb,47.85,.35); zafer(48.0,43,.3)
yuk(49.75,50.55,.3); sut(50.6,1.3); put(fx,whoosh(.6,400,4500),50.62,.6); plop(51.12,1.3); carp(51.12,.5); put(fx,bp(ns(.5),200,1400)*np.exp(-T(.5)*6)[:,None],51.12,.6); sisir(52.3,.7,70,150,.35); yuk(52.3,52.98,.25); yay(53.0,1.4,.9); pat(53.0,.7); put(fx,whoosh(1.6,250,3200),53.05,.8); kay(53.1,1.4,500,1500,.09); put(fx,whoosh(1.0,300,3000),54.2,.6); kay(54.25,1.3,1500,700,.07)
ag(55.62,.7); pat(55.65,.8); zafer(55.75,50,.44); tema(56.8,.8,2,.85,False)
# 5 kacan top
cimb(58.4,61.2,(50,0,57,0,54,0,57,0),.17,.36); mir(58.5,.7,.35); fart(58.75,1.2,.18); cin(59.0,88,.12); vik(59.6,.18); kay(60.45,.22,300,900,.22); [cin(60.55+i*.1,84+i*4,.08) for i in range(3)]; kay(61.2,.35,900,1700,.12)
tikir(61.25,65.6,50,.105,.24,.5); [put(fx,taiko(150),61.3+i*.13,.22,(-.3,.3)[i%2]) for i in range(33)]; cimb(61.3,65.7,(62,66,69,74,69,66,62,57),.105,.35); [kay(t,.18,500,900,.10) for t in (62.45,63.05,63.7)]; ag(65.75,.25); carp(65.75,.25); cin(66.1,86,.16); zafer(66.2,50,.38); [kay(67.3+i*.35,.2,1300,1000,.05) for i in range(4)]
# 6 var
duduk(69.02,.3,.14); adim(69.05,70.45,.19,.26); cimb(69.0,72.2,(38,45,0,45,41,45,0,44),.2,.42); [put(fx,np.sin(2*np.pi*1700*T(.05))*np.exp(-T(.05)*60),71.05+i*.35,.16) for i in range(3)]; cizir(71.9,.7,.18); fart(72.0,.95,.42); put(fx,whoosh(1.6,120,1300),72.0,.5); put(fx,vb,72.92,.35); huzun(73.95,47,.26); mir(73.6,.5,.2); carp(75.1,.9); [cin(75.2+i*.13,96+(i%3)*3,.06) for i in range(5)]
# 7 hortum
vur(75.95,26,1.0); tikir(76.0,81.4,38,.16,.24,.5,.5); adim(76.0,77.6,.33,.4); ped(76.0,5.4,26,.18); [put(fx,whoosh(.6-.05*i,200,1500),77.8+sum(.6-.06*j for j in range(i)),.35+.04*i) for i in range(7)]; yuk(79.6,81.4,.4)
put(mus,strs(nt(86),1.4,.7,5000),81.5,.05); kalp(81.6,86.0,.62,1.15)
osur(86.1); [fart(86.1+i*.07,.34+i*.045,.6) for i in range(11)]; pat(86.1,1.4); put(fx,boom(4,36),86.1,1.2); hortum_(86.2,16.2,.85); roket(86.15,2.6,.5); put(mus,brass(nt(26),3,700),86.15,.9); put(mus,brass(nt(38),3,1200),86.15,.6)
tema(88.4,1.45,4,1.05); [vik(t,.18) for t in (89.2,90.1,93.1,93.7)]; [kay(91.2+i*.17,.35,300+40*i,900+60*i,.09) for i in range(8)]; tikir(91.0,98.4,45,.11,.2,.5)
[(ag(t,.6),carp(t-.05,.6),cin(t,76+i*2,.24),put(mus,brass(nt(50+i*2),.6,2600),t,.45),put(fx,whoosh(.35,500,3500),t-.32,.4)) for i,t in enumerate((94.5,95.3,96.1,96.9,97.7,98.5))]; pat(98.55,1.1); zafer(98.65,50,.5); tema(100.1,.95,2,.95)
# 8 kupa erir
ped(102.0,2.6,33,.22); put(fx,whoosh(2.4,150,900),102.05,.5); kay(102.2,1.9,380,620,.05); put(mus,strs(nt(81),2.3,1.1,4000),102.1,.07)
cizir(104.4,2.7,.16); e=T(2.6); put(mus,sum(np.sin(2*np.pi*np.cumsum(nt(m)*(1-.34*(e/2.6)**1.6)*(1+.006*np.sin(e*33)))/SR) for m in (74,78,81))*np.minimum(1,e/.05)*np.minimum(1,(2.6-e)/.4),104.4,.16); [plop(t,.35) for t in (105.3,105.75,106.05,106.5,106.8,107.1)]; carp(106.0,.3); put(fx,vb,107.2,.3); huzun(107.35,50,.32); akor(107.5,2.9,(38,45,53,57),.12,1200)
# 9 hoca
akor(110.3,6.8,(38,45,50),.13,900); cimb(110.4,117.0,(38,0,0,45,0,0,41,0),.26,.26); put(fx,whoosh(.4,300,3000),117.2,.6); phonk(117.4,D_-117.4); kukre(119.2,1.1,.45); kukre(125.1,1.0,.35)
# miks
ir=rng.standard_normal((int(2.6*SR),2))*np.exp(-T(2.6)*2.3)[:,None]; ir=bp(ir,180,5000); ir/=np.sqrt((ir**2).sum(0)); wet=lambda x,g: x+g*np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in (0,1)],1)
tt=(np.arange(N)/SR)[:,None]; gate=env([(0,1),(14.95,1),(15.08,.1),(15.19,.03),(15.2,1),(34.1,1),(34.2,.1),(34.29,.05),(34.3,1),(81.4,1),(81.7,.3),(85.8,.2),(85.95,.0),(86.08,.0),(86.1,1),(117.2,1),(117.4,.0),(D_,0)])[:,None]
m=wet(mus,.45)*gate; fxw=np.where(tt>117.4,fx,wet(fx,.18)); nar=np.zeros((N,2)); W={}
for f,a,b,t,_ in NAR:
    if f not in W: w=load('gs/s/%02d.wav'%f); W[f]=w/np.sqrt((w[np.abs(w)>.02]**2).mean())*.16
    x=W[f][int(a*SR):int(b*SR)].copy(); o=int(.012*SR); q=int(.03*SR); x[:o]*=np.linspace(0,1,o)[:,None]; x[-q:]*=np.linspace(1,0,q)[:,None]; put(nar,x,t)
nar=bp(nar,80,None); nar=nar/np.abs(nar).max(); nar=np.tanh(nar*2.2)/np.tanh(2.2); en=sosfilt(butter(1,5,'lp',fs=SR,output='sos'),np.abs(nar).max(1)); du=1/(1+6.5*np.clip(en,0,1))[:,None]; fd=du.copy()
for F in (15.2,34.3,86.1): fd=np.where((tt>F-.02)&(tt<F+1),np.maximum(du,.42),fd)
parts=dict(mus=m*.50*du,fx=fxw*.56*fd,amb=amb*.62*du*np.where(tt>117.2,.8,gate**.5),nar=nar*.82); 
# anlatim zeminden en az 5 dB yukarida kalsin
_r=lambda x,a,b: 20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9); _z=parts['mus']+parts['fx']+parts['amb']; kis=np.zeros(N)
for f,a,b,t,_ in NAR:
    k=5-(_r(parts['nar'],t,t+b-a)-_r(_z,t,t+b-a))
    if k>0: kis=np.maximum(kis,k*np.interp(np.arange(N)/SR,[t-.2,t-.03,t+b-a,t+b-a+.25],[0,1,1,0]))
for k in ('mus','fx','amb'): parts[k]=parts[k]*(10**(-kis/20))[:,None]
parts['fx']=np.where(tt>117.2,parts['fx']*1.3,parts['fx'])
if __name__=='__main__':
    mix=sum(parts.values())*env([(0,0),(.15,1),(D_-.6,1),(D_,0)])[:,None]; mix=np.tanh(mix*.90)*.90
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','alimiter=limit=0.89:level=0','-c:a','pcm_s16le','gs/ses.wav'],input=mix.astype(np.float32).tobytes(),check=True)
    r=lambda x,a,b: float(20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9)); z=parts['mus']+parts['fx']+parts['amb']
    print('mix  ',[round(r(mix,a,a+5)) for a in range(0,129,5)]); [print('%-5s'%k,[round(r(x,a,a+5)) for a in range(0,129,5)]) for k,x in parts.items()]
    print('anlatim-zemin',[(t,round(r(parts['nar'],t,t+b-a)-r(z,t,t+b-a),1)) for f,a,b,t,_ in NAR])
