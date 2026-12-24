# ses.py : filmin muzigi, efektleri, tribunu ve anlatimi -> ey/ses.wav   (gm klasorunden: python3 ey/ses.py)
import builtins,sys
sys.path[:0]=['.','ey']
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
def yagmur_(lv):   # surekli yagmur sesi
    i=np.arange(N)/SR; s=np.interp(i,[p[0] for p in lv],[p[1] for p in lv]); q=bp(rng.standard_normal((N,2)),900,7500); q/=q.std(); l=bp(rng.standard_normal((N,2)),120,600); l/=l.std(); amb.__iadd__((q*.75+l*.45)*s[:,None]*.022)
def gok_(t,v=.7): e=T(3.6); put(fx,bp(ns(3.6),25,220)*(np.minimum(1,e/.05)*np.exp(-e*1.1)*(1+.6*np.sin(e*17+2*np.sin(e*7))))[:,None],t,v)
def pas(t,v=.5): put(fx,kick(),t,v*.8); put(fx,bp(ns(.08),700,4200)*np.exp(-T(.08)*50)[:,None],t,v*.45); put(fx,bp(ns(.25),2000,8000)*np.exp(-T(.25)*16)[:,None],t,v*.25)
def suc(t,v=.4): put(fx,bp(ns(.8),700,8000)*(np.exp(-T(.8)*6)*np.minimum(1,T(.8)/.01))[:,None],t,v)
def alkis_(t0,t1,v=.3):
    n=int((t1-t0)*150); [put(fx,bp(rng.standard_normal((int(.035*SR),2)),900,3800)*np.exp(-T(.035)*110)[:,None],t0+rng.uniform(0,t1-t0),v*rng.uniform(.25,1),rng.uniform(-.8,.8)) for _ in range(n)]
GOL=[(14.65,1.6),(25.45,3.0),(39.3,3.6),(57.0,3.0),(66.4,2.2),(77.1,3.2),(90.7,4.2)]
tribun([(0,1.0),(2.4,1.1),(4.3,.8),(4.6,.35),(6.1,.4),(8.5,1),(12.8,1.1),(13.5,.6),(14.6,1.4),(17.4,.9),(17.8,.5),(21,.8),(22,.25),(24,.12),(24.3,.7),(26,1.1),(28.8,1),(30.8,.5),(31.2,.12),(33.2,.15),(35,.12),(36.2,.10),(36.5,.8),(40,1.2),(42.5,.8),(45,.9),(49.4,.8),(54,.5),(56.9,.4),(58,1.2),(60.4,1.1),(62.5,.6),(64.2,.35),(64.9,.12),(66.3,.10),(66.6,1.1),(69,.9),(73,.9),(75,.4),(76.2,.6),(78,1.2),(80.2,1.0),(82,.9),(83.6,.7),(84,.10),(86.2,.03),(89.3,.02),(89.6,.8),(92,1.6),(96.5,.8),(98.8,.35),(102.8,.4),(103.1,.5),(D_,.5)],GOL)
yagmur_([(0,1),(4.4,1.2),(8.6,.8),(21.2,.9),(22,.55),(31,1.2),(34.9,.7),(36.3,.6),(42.5,.8),(64.9,.6),(84,1.3),(86.2,1.5),(89.3,1.2),(90.6,.8),(102.8,.8),(103,.25),(D_,.25)])
# 1 acilis
gok_(.05,.9); vur(.05,26,1.0); tikir(.3,4.35,38,.15,.24,.5); adim(.2,2.35,.29,.32); vur(2.4,29,.8); [put(mus,brass(nt(m),1.7,1500),2.45,.35,p) for m,p in ((41,-.2),(48,.2))]
ped(4.4,1.9,26,.2); kalp(4.5,6.1,.75,.8); put(fx,bp(ns(.9),500,3500)*np.sin(np.pi*T(.9)/.9)[:,None]**1.5,5.2,.16); gok_(6.05,.8); vur(6.35,26,1.1); pas(6.62,.5); suc(6.62,.35); tema(6.45,1.05,2,.8)
# 2 eyupspor golu
duduk(8.45,.4,.2); tikir(8.6,14.0,45,.125,.26,.55); adim(8.6,11.0,.17,.30); [suc(8.75+i*.36,.12) for i in range(6)]; [pas(t,.3) for t in (9.1,9.9,10.6)]; suc(11.0,.4); pas(11.44,.9); put(fx,whoosh(1.2,300,2600),11.5,.45); adim(11.1,12.9,.16,.2)
yuk(12.9,14.0,.3); put(fx,whoosh(.9,200,1500),13.2,.5); pas(14.0,1.0); suc(14.0,.4); put(fx,whoosh(.5,400,4500),14.05,.6); ag(14.65,.8); put(fx,vb,14.68,.25); huzun(14.9,43,.32); akor(16.0,1.6,(38,45,50,53),.12,1200)
# 3 rovasata
ped(17.5,2.0,33,.22); adim(17.55,19.4,.31,.34); [suc(17.6+i*.31,.10) for i in range(6)]; tikir(19.4,21.2,41,.15,.2,.45); pas(19.97,.9); suc(19.97,.4); put(fx,whoosh(1.2,300,2600),20.0,.5)
put(fx,whoosh(1.0,120,900),21.6,.7); put(fx,boom(3,40),21.9,.7); kalp(22.1,23.9,.62,1.0); put(mus,strs(nt(86),1.9,1.0,5000),22.1,.06); put(mus,strs(nt(79),1.9,1.0,5000),22.1,.05); yuk(22.9,24.0,.35)
sut(24.02,1.6); pat(24.02,1.1); suc(24.02,.8); put(fx,whoosh(1.2,300,3500),24.06,.8); put(fx,vb,24.03,.25); ag(25.45,.9); pat(25.5,.7); zafer(25.55,50,.44); suc(26.75,.7); put(fx,bp(ns(1.5),500,6000)*np.exp(-T(1.5)*2)[:,None],26.72,.35); tema(26.75,1.05,2,1.0)
# 4 powershot
tikir(28.85,30.85,38,.19,.18,.4); vur(28.85,29,.6); ped(28.9,2,26,.2); ped(30.9,2.4,26,.24); put(fx,bp(ns(1.1),400,3000)*(np.sin(np.pi*T(1.1)/1.1)**1.5)[:,None],31.2,.35); put(fx,bp(ns(.9),350,2600)*(np.exp(-T(.9)*3.2)*np.minimum(1,T(.9)/.05))[:,None],32.2,.40); kalp(31.1,33.1,.7,1.1); put(mus,strs(nt(74),2.2,1.2,4000),31.0,.05)
tikir(33.2,34.9,45,.10,.28,.6); [(put(fx,taiko(60),33.3+i*.365,.9),suc(33.3+i*.365,.5)) for i in range(5)]; put(fx,whoosh(1.0,100,900),34.6,.8); put(fx,boom(3,38),35.2,.7); yuk(35.0,36.2,.5); put(mus,strs(nt(88),1.1,.8,5500),35.1,.06); [put(mus,taiko(60+i*6),35.2+i*.12,.2+.06*i) for i in range(8)]
sut(36.22,2.0); pat(36.22,1.7); put(fx,boom(4,34),36.22,1.4); su(36.24,1.0); put(fx,vb,36.23,.5); put(mus,brass(nt(26),2.6,800),36.25,.9); put(fx,bp(ns(.25),60,9000)*np.exp(-T(.25)*16)[:,None],36.22,1.0); put(fx,whoosh(1.4,300,5000),36.3,1.0)
roket(37.1,2.3,.75); put(fx,whoosh(2.1,250,3800),37.15,.9); kay(37.2,2.0,900,2400,.09); put(fx,whoosh(.5,500,5000),37.45,.8); tikir(37.2,39.2,45,.105,.28,.5); [put(mus,brass(nt(m),.8,2000),t,.45) for m,t in ((50,37.3),(53,38.0),(57,38.65))]
ag(39.3,1.3); pat(39.3,1.4); put(fx,boom(3,40),39.3,.9); su(39.32,.6); zafer(39.4,50,.52); tema(40.7,.9,2,1.0)
# 5 solo
cimb(42.5,49.4,(50,57,62,57,48,57,60,57),.13,.34); tikir(42.5,46.9,45,.13,.26,.5); adim(42.5,45.0,.17,.28); [pas(t,.32) for t in (42.9,43.7,44.4)]; suc(45.35,.9); put(fx,bp(ns(.9),400,5000)*np.exp(-T(.9)*3)[:,None],45.35,.4); put(fx,whoosh(.5,300,2500),45.5,.6); pas(45.45,.5)
put(fx,whoosh(1.0,200,1800),47.3,.6); put(fx,whoosh(1.0,250,2400),48.1,.7); pas(47.55,.35); pas(48.55,.35); kay(47.6,1.4,500,1100,.05); cin(48.75,86,.10); tikir(47.0,49.4,45,.13,.18,.4)
pas(49.75,.6); ped(49.6,2,33,.18); put(fx,whoosh(1.0,300,2200),50.0,.6); kay(50.2,.5,700,1500,.08); cin(50.75,90,.12); put(fx,vb,50.95,.22)
tikir(51.7,54.5,45,.115,.28,.55); adim(51.7,54.0,.20,.32); yuk(53.2,54.5,.3); pas(54.59,.7); put(mus,strs(nt(86),2.2,1.0,5000),54.6,.07); cin(54.62,79,.12); [cin(54.9+i*.2,(81,84,86,88,91,93)[i],.05) for i in range(6)]; put(fx,whoosh(1.8,150,1300),54.65,.5); carp(56.2,.35)
ag(57.02,.5); pas(57.45,.3); zafer(57.1,50,.44); tema(58.3,1.0,2,1.0)
# 6 penalti
duduk(60.45,.65,.24); vur(60.4,29,.8); huzun(60.9,41,.2); ped(62.3,2.4,26,.24); kalp(62.4,63.8,.5,1.0); adim(63.0,63.9,.17,.35); sut(64.02,1.4); suc(64.02,.5); put(fx,whoosh(.6,300,3800),64.05,.7)
put(fx,whoosh(1.3,110,900),64.75,.8); put(fx,boom(3,40),64.9,.7); kalp(65.0,66.2,.5,1.0); put(mus,strs(nt(86),1.6,.9,5000),64.9,.06); yuk(65.2,66.35,.35)
sut(66.36,1.2); pat(66.36,1.0); suc(66.36,.7); carp(66.36,.5); put(fx,whoosh(.8,300,3500),66.4,.6); zafer(66.5,53,.44); suc(67.7,.4); carp(67.75,.4)
# 7 kontra
put(fx,whoosh(.7,250,2800),69.35,.8); vur(69.1,33,.6); tikir(69.1,75.0,45,.11,.30,.6); cimb(69.1,75.0,(62,57,65,57,69,57,65,62),.11,.30); adim(70.6,74.6,.16,.3); [pas(t,.8) for t in (71.1,71.9,72.7)]; [put(fx,whoosh(.4,400,3000),t+.04,.35) for t in (71.1,71.9)]
pas(73.72,.8); kay(73.74,.35,900,1700,.09); cin(73.76,88,.1); put(fx,whoosh(.9,120,900),74.8,.7); put(fx,boom(3,42),74.95,.6); kalp(75.0,75.8,.45,.9); yuk(75.0,75.95,.35)
sut(75.96,1.7); pat(75.96,1.1); suc(75.96,.7); put(fx,whoosh(1.0,300,4000),76.0,.9); ag(77.1,1.0); pat(77.12,.7); zafer(77.2,50,.46); tema(78.3,.95,2,1.0)
# 8 akrep
[put(fx,np.sin(2*np.pi*(1900 if i%2 else 1500)*T(.04))*np.exp(-T(.04)*90),80.15+i*.5,.22) for i in range(7)]; vur(80.1,26,.9); tikir(80.1,83.7,38,.14,.22,.45,.55); adim(81.6,83.8,.17,.28); pas(81.62,.7); put(fx,whoosh(2.0,200,1800),81.65,.6)
ped(83.8,3.0,26,.20); kalp(84.0,89.1,.72,1.15); put(mus,strs(nt(86),2.6,1.6,5000),86.4,.06); put(fx,whoosh(1.2,100,800),86.2,.7); put(fx,boom(3,38),86.6,.6)
sut(89.4,2.0); pat(89.4,1.6); put(fx,boom(4,34),89.4,1.1); suc(89.4,.9); put(fx,vb,89.41,.4); put(mus,brass(nt(38),2.2,1100),89.42,.7); put(fx,whoosh(1.2,300,4500),89.45,1.0); ag(90.7,1.1); pat(90.7,1.3); zafer(90.8,50,.54); tema(91.9,1.05,2,1.1)
# 9 alkis + hoca
alkis_(93.9,97.6,.42); akor(94.0,2.9,(50,57,62,66,69),.15); [cin(94.2+i*.3,(74,78,81,86,90,93,98,93)[i],.06) for i in range(8)]; adim(96.65,97.8,.30,.25); akor(96.7,6.1,(38,45,50,57),.12,1200); put(mus,strs(nt(69),3.6,1.2,2600),99.0,.10); put(fx,whoosh(.4,300,3000),102.8,.6); phonk(103.0,D_-103.0)
[pas(106.2+i*(1/2.1667),.30) for i in range(7)]
# miks
ir=rng.standard_normal((int(2.6*SR),2))*np.exp(-T(2.6)*2.3)[:,None]; ir=bp(ir,180,5000); ir/=np.sqrt((ir**2).sum(0)); wet=lambda x,g: x+g*np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in (0,1)],1)
tt=(np.arange(N)/SR)[:,None]; gate=env([(0,1),(23.6,1),(23.95,.25),(24.0,.05),(24.02,1),(30.8,1),(31.1,.8),(35.9,.8),(36.18,.15),(36.21,.0),(36.23,1),(66.1,1),(66.33,.2),(66.36,1),(75.7,1),(75.93,.2),(75.96,1),(83.7,1),(84.2,.55),(88.6,.35),(89.3,.0),(89.38,.0),(89.4,1),(102.8,1),(103.0,.0),(D_,0)])[:,None]
m=wet(mus,.45)*gate; fxw=np.where(tt>103.0,fx,wet(fx,.18)); nar=np.zeros((N,2)); W={}
for f,a,b,t,_ in NAR:
    if f not in W: w=load('ey/s/%02d.wav'%f); W[f]=w/np.sqrt((w[np.abs(w)>.02]**2).mean())*.16
    x=W[f][int(a*SR):int(b*SR)].copy(); o=int(.012*SR); q=int(.03*SR); x[:o]*=np.linspace(0,1,o)[:,None]; x[-q:]*=np.linspace(1,0,q)[:,None]; put(nar,x,t)
nar=bp(nar,80,None); nar=nar/np.abs(nar).max(); nar=np.tanh(nar*2.2)/np.tanh(2.2); en=sosfilt(butter(1,5,'lp',fs=SR,output='sos'),np.abs(nar).max(1)); du=1/(1+6.5*np.clip(en,0,1))[:,None]; fd=du.copy()
for F in (24.02,36.22,66.36,75.96,89.4): fd=np.where((tt>F-.02)&(tt<F+1),np.maximum(du,.42),fd)
parts=dict(mus=m*.50*du,fx=fxw*.56*fd,amb=amb*.62*du*np.where(tt>102.9,.8,gate**.5),nar=nar*.82); 
# anlatim zeminden en az 5 dB yukarida kalsin
_r=lambda x,a,b: 20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9); _z=parts['mus']+parts['fx']+parts['amb']; kis=np.zeros(N)
for f,a,b,t,_ in NAR:
    k=5-(_r(parts['nar'],t,t+b-a)-_r(_z,t,t+b-a))
    if k>0: kis=np.maximum(kis,k*np.interp(np.arange(N)/SR,[t-.2,t-.03,t+b-a,t+b-a+.25],[0,1,1,0]))
for k in ('mus','fx','amb'): parts[k]=parts[k]*(10**(-kis/20))[:,None]
parts['fx']=np.where(tt>102.9,parts['fx']*1.3,parts['fx'])
if __name__=='__main__':
    mix=sum(parts.values())*env([(0,0),(.15,1),(D_-.6,1),(D_,0)])[:,None]; mix=np.tanh(mix*.90)*.90
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','alimiter=limit=0.89:level=0','-c:a','pcm_s16le','ey/ses.wav'],input=mix.astype(np.float32).tobytes(),check=True)
    r=lambda x,a,b: float(20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9)); z=parts['mus']+parts['fx']+parts['amb']
    print('mix  ',[round(r(mix,a,a+5)) for a in range(0,113,5)]); [print('%-5s'%k,[round(r(x,a,a+5)) for a in range(0,113,5)]) for k,x in parts.items()]
    print('anlatim-zemin',[(t,round(r(parts['nar'],t,t+b-a)-r(z,t,t+b-a),1)) for f,a,b,t,_ in NAR])
