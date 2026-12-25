# ses.py : filmin muzigi, efektleri, tribunu ve anlatimi -> bj/ses.wav   (gm klasorunden: python3 bj/ses.py)
import builtins,sys
sys.path[:0]=['.','bj']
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
def ruzgar(lv):   # kar firtinasi: ruzgar ugultusu
    i=np.arange(N)/SR; s=np.interp(i,[p[0] for p in lv],[p[1] for p in lv]); g=.55+.45*np.sin(i*.9+1.3*np.sin(i*.37)); a=bp(rng.standard_normal((N,2)),140,520); a/=a.std(); b=bp(rng.standard_normal((N,2)),650,1150); b/=b.std(); amb.__iadd__((a*.8*(.6+.4*g[:,None])+b*.42*(g**2)[:,None])*s[:,None]*.026)
def karb(t,v=.4): put(fx,bp(ns(.22),900,5200)*(np.exp(-T(.22)*17)*np.minimum(1,T(.22)/.012))[:,None],t,v); put(fx,bp(ns(.16),250,900)*np.exp(-T(.16)*22)[:,None],t,v*.6)
def karadim(t0,t1,d,v=.22):
    t=t0
    while t<t1: karb(t,v*rng.uniform(.8,1.15)); t+=d
def nef(t,v=.35): put(fx,bp(ns(.9),350,2600)*(np.exp(-T(.9)*3.2)*np.minimum(1,T(.9)/.05))[:,None],t,v)
GOL=[(12.9,1.8),(18.3,2.2),(32.35,3.0),(44.0,3.4),(50.86,1.6),(53.0,2.2),(67.0,3.6),(89.3,4.4)]
tribun([(0,1.0),(2.4,1.1),(4.3,.8),(4.6,.4),(6.3,.45),(8.5,1.1),(10.7,.6),(12.8,1.5),(15.3,1.0),(16.4,.5),(18.3,1.6),(19.3,.9),(20.6,.3),(23.4,.35),(25.3,.7),(27.3,.5),(27.9,.12),(30.8,.06),(31.1,.8),(33.5,1.1),(35.7,.7),(37,.25),(39.3,.2),(40.1,.4),(42.4,.25),(43.9,.2),(44.2,1.3),(47.1,1.0),(48.6,1.1),(49.3,.2),(50.8,.1),(51.1,.8),(51.6,.2),(52.9,.1),(53.2,1.2),(56,.9),(57.5,.8),(59.3,.5),(60.6,.4),(62.3,.6),(62.9,.12),(65.5,.06),(65.8,.7),(67.2,1.4),(70.2,1.0),(72,1.2),(73.8,1.1),(76,.6),(76.4,.15),(77.8,.1),(78.1,.9),(79,.3),(80.8,.15),(81.8,.08),(82.1,.6),(83.4,.5),(85.7,.5),(87.2,.25),(89.2,.10),(89.4,1.6),(92.7,1.1),(95.2,.6),(97.1,.32),(101.5,.4),(101.8,.5),(D_,.5)],GOL)
ruzgar([(0,1.5),(4.4,1.3),(8.6,.8),(19.0,.8),(19.6,1.7),(21.2,1.0),(23.4,1.3),(25.4,.8),(27.9,.7),(35.7,1.3),(38.5,1.2),(40.1,1.8),(42.4,1.0),(47.2,.8),(56,1.0),(62.9,.7),(70.4,1.2),(76,.8),(79,1.6),(81,1.2),(83.4,2.2),(85.7,1.2),(87.2,1.4),(89.2,1.0),(92.8,.9),(101.5,.9),(101.7,.25),(D_,.25)])
# 1 acilis
put(fx,whoosh(2.2,120,900),.05,.8); vur(.05,26,1.0); tikir(.3,4.35,38,.15,.24,.5); karadim(.2,2.35,.29,.34); vur(2.4,29,.8); [put(mus,brass(nt(m),1.7,1500),2.45,.35,p) for m,p in ((41,-.2),(48,.2))]
ped(4.4,1.9,26,.2); kalp(4.5,6.2,.75,.8); nef(5.0,.34); vur(6.5,26,1.1); pas(6.82,.5); karb(6.82,.5); tema(6.6,1.05,2,.8)
# 2 besiktas golleri
duduk(8.45,.4,.2); tikir(8.6,12.8,45,.125,.26,.55); karadim(8.6,10.6,.17,.30); [pas(t,.3) for t in (9.1,9.9)]; pas(11.15,.95); karb(11.15,.5); put(fx,whoosh(1.2,300,2600),11.2,.6); put(fx,whoosh(.8,400,4000),12.3,.6)
ag(12.9,.8); put(fx,vb,12.93,.2); huzun(13.2,43,.26); karadim(14.0,15.3,.31,.25)
tikir(15.4,16.4,45,.125,.24,.55); yuk(15.6,16.44,.3); sut(16.44,1.5); pat(16.44,.8); karb(16.44,.9); put(fx,whoosh(1.4,300,4200),16.5,.9); put(fx,whoosh(.8,400,4500),17.4,.7); ag(18.3,1.0); pat(18.3,.6); put(fx,vb,18.33,.25); huzun(19.3,41,.34); nef(19.8,.3)
# 3 cember
put(fx,whoosh(.9,150,1000),21.1,.5); ped(21.2,2.4,33,.24); kalp(21.4,25.2,.68,.9); [nef(t,.22) for t in (22.0,22.9)]; akor(21.3,2.1,(45,52,57,60),.14,1200); vur(23.4,29,.7); akor(23.5,1.9,(50,57,62,65),.18,1700); nef(23.65,.3); yuk(24.4,25.4,.3)
# 4 ucan kafa
tikir(25.4,27.3,45,.115,.28,.55); karadim(25.4,25.8,.16,.3); pas(25.84,1.0); karb(25.84,.6); suc(25.4,.45); put(fx,whoosh(1.4,300,2600),25.88,.6)
put(fx,whoosh(1.0,120,900),27.6,.7); put(fx,boom(3,40),27.9,.7); kalp(28.0,30.6,.62,1.0); put(mus,strs(nt(86),2.4,1.0,5000),28.0,.06); put(mus,strs(nt(79),2.4,1.0,5000),28.0,.05); yuk(29.7,30.8,.35)
sut(30.8,1.4); pat(30.8,1.1); put(fx,vb,30.81,.22); put(fx,whoosh(1.1,300,3500),30.85,.8); [karb(31.45+i*.09,.7-.12*i) for i in range(5)]; ag(32.35,.95); pat(32.38,.6); zafer(32.45,50,.40); tikir(33.6,35.6,45,.13,.24,.5); karadim(33.6,35.6,.17,.32)
# 5 olimpik
vur(35.75,29,.5); ped(35.7,3.0,33,.22); nef(35.95,.3); put(mus,strs(nt(74),3.0,1.2,4000),36.2,.05); cin(38.05,86,.10); nef(37.95,.22); kalp(37.1,38.5,.7,.8)
karadim(38.62,39.3,.24,.4); yuk(38.7,39.42,.25); pas(39.42,1.2); sut(39.42,.9); karb(39.42,.8); put(fx,whoosh(1.0,300,3000),39.45,.8); put(fx,whoosh(2.4,350,3200),40.1,.8); kay(40.15,2.2,700,1500,.06); [put(fx,whoosh(.30,500,2600),40.15+i*.27,.28) for i in range(8)]; tikir(40.1,42.4,45,.105,.24,.5)
kalp(42.5,43.8,.5,1.0); yuk(42.6,43.95,.4); put(fx,whoosh(1.4,250,2400),42.6,.6); put(mus,strs(nt(88),1.4,.8,5500),42.6,.05); ag(43.96,1.1); pat(43.98,.8); put(fx,vb,43.98,.25); zafer(44.1,50,.46); tema(45.2,.95,2,1.0)
# 6 cift kurtaris
tikir(47.2,49.0,38,.125,.30,.6); karadim(47.2,48.5,.15,.34); sut(48.62,1.3); karb(48.62,.6); put(fx,whoosh(.6,300,3800),48.65,.7)
put(fx,whoosh(1.0,110,900),49.15,.7); put(fx,boom(3,40),49.3,.6); kalp(49.4,50.7,.5,1.0); yuk(49.9,50.86,.3); sut(50.86,1.1); pat(50.86,.8); karb(50.86,.8); put(fx,whoosh(.7,300,3500),50.9,.6)
put(fx,whoosh(.9,110,900),51.5,.7); kalp(51.6,52.85,.45,1.0); yuk(52.0,52.98,.35); sut(52.98,1.3); pat(52.98,1.0); carp(52.98,.4); put(fx,whoosh(.8,300,3500),53.0,.7); [karb(53.7+i*.1,.5) for i in range(3)]; zafer(54.2,53,.46); vur(54.2,29,.9)
# 7 gokkusagi + rabona
[put(fx,np.sin(2*np.pi*(1900 if i%2 else 1500)*T(.04))*np.exp(-T(.04)*90),56.05+i*.5,.22) for i in range(3)]; vur(56.0,26,.8); tikir(56.0,59.4,45,.125,.28,.55); karadim(57.6,59.5,.16,.32); [pas(t,.3) for t in (57.9,58.6,59.2)]
pas(60.14,.7); karb(60.14,.5); put(fx,whoosh(1.8,250,2000),60.15,.6); [cin(60.2+i*.17,(74,78,81,86,90,93,98,102,105)[i],.08) for i in range(9)]; put(mus,strs(nt(86),2.0,.8,5000),60.2,.07); akor(60.2,2.1,(50,57,62,66,69),.14); karadim(61.4,62.4,.24,.28)
put(fx,whoosh(1.0,120,900),62.7,.7); put(fx,boom(3,40),62.9,.6); ped(62.8,2.6,26,.20); kalp(62.9,65.3,.62,1.0); put(mus,strs(nt(81),2.4,1.2,5000),63.0,.05); yuk(64.5,65.55,.4)
sut(65.55,1.7); pat(65.55,1.2); karb(65.55,.9); put(fx,vb,65.56,.28); put(fx,whoosh(1.1,300,4200),65.6,.9); ag(67.0,1.1); pat(67.02,.8); zafer(67.1,50,.5); tema(68.2,1.0,2,1.0); put(fx,bp(ns(2.1),500,6000)*np.exp(-T(2.1)*1.5)[:,None],68.2,.45)
# 8 son saniye
vur(70.4,26,1.0); tikir(70.4,76.0,38,.125,.28,.55,.6); kalp(70.6,71.8,.5,.8); duduk(71.75,.3,.14); pas(72.46,1.0); karb(72.46,.6); put(fx,whoosh(1.3,300,2600),72.5,.6); karadim(73.8,76.0,.145,.36)
put(fx,whoosh(1.0,110,900),76.0,.7); put(fx,boom(3,40),76.25,.6); kalp(76.4,77.6,.5,1.0); yuk(76.8,77.8,.35); carp(77.8,.9); pat(77.8,.7); put(fx,vb,77.81,.2); [karb(78.75,.8)]
ped(79.0,2.7,26,.24); put(mus,strs(nt(74),2.4,1.2,4000),79.1,.06); nef(79.4,.3); kalp(79.2,81.6,.6,1.1); pas(81.08,.35); yuk(80.9,81.86,.5); [put(mus,taiko(60+i*6),80.9+i*.12,.2+.06*i) for i in range(8)]
sut(81.86,2.0); pat(81.86,1.7); put(fx,boom(4,34),81.86,1.4); put(fx,vb,81.87,.5); put(mus,brass(nt(26),2.4,800),81.9,.9); put(fx,bp(ns(.25),60,9000)*np.exp(-T(.25)*16)[:,None],81.86,1.0); [karb(81.88+i*.05,1.0-.12*i) for i in range(6)]; put(fx,whoosh(1.5,300,5000),81.95,1.0)
roket(83.4,2.3,.5); put(fx,whoosh(2.3,250,3800),83.4,.9); tikir(83.4,87.2,45,.105,.26,.5); [put(mus,brass(nt(m),1.0,2000),t,.42) for m,t in ((50,83.5),(53,84.6),(57,85.7),(62,86.5))]; karadim(85.7,87.2,.145,.4); put(fx,whoosh(.8,300,2600),86.0,.5)
kalp(87.25,89.1,.5,1.1); put(mus,strs(nt(88),2.0,1.2,5500),87.2,.06); yuk(87.9,89.25,.45); put(fx,whoosh(.9,200,1500),87.2,.4); karb(88.05,.9); pas(88.05,.5); karb(88.75,.7); pas(88.75,.4); [karb(89.0+i*.08,.35) for i in range(3)]
ag(89.3,1.0); pat(89.3,1.4); put(fx,boom(3,38),89.3,.9); zafer(89.4,50,.56); tema(90.6,1.05,2,1.1)
# 9 alkis + hoca
alkis_(92.7,96.2,.42); akor(92.8,2.7,(50,57,62,66,69),.15); [cin(93.0+i*.3,(74,78,81,86,90,93,98,93)[i],.06) for i in range(8)]; karadim(95.25,96.4,.30,.32); akor(95.3,6.2,(38,45,50,57),.12,1200); put(mus,strs(nt(69),3.8,1.2,2600),97.3,.10); put(fx,whoosh(.4,300,3000),101.5,.6); phonk(101.7,D_-101.7)
[pas(104.9+i*(1/2.1667),.30) for i in range(7)]
# miks
ir=rng.standard_normal((int(2.6*SR),2))*np.exp(-T(2.6)*2.3)[:,None]; ir=bp(ir,180,5000); ir/=np.sqrt((ir**2).sum(0)); wet=lambda x,g: x+g*np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in (0,1)],1)
tt=(np.arange(N)/SR)[:,None]; gate=env([(0, 1), (16.080000000000002, 1), (16.400000000000002, 0.2), (16.43, 0.2), (16.450000000000003, 1), (30.44, 1), (30.76, 0.0), (30.79, 0.0), (30.810000000000002, 1), (43.59, 1), (43.910000000000004, 0.2), (43.940000000000005, 0.2), (43.96, 1), (50.5, 1), (50.82, 0.2), (50.85, 0.2), (50.87, 1), (52.62, 1), (52.94, 0.15), (52.97, 0.15), (52.989999999999995, 1), (65.19, 1), (65.50999999999999, 0.0), (65.53999999999999, 0.0), (65.56, 1), (77.44, 1), (77.75999999999999, 0.25), (77.78999999999999, 0.25), (77.81, 1), (81.5, 1), (81.82, 0.0), (81.85, 0.0), (81.87, 1), (88.91, 1), (89.22999999999999, 0.0), (89.25999999999999, 0.0), (89.28, 1), (101.45, 1), (101.7, 0), (112.1, 0)])[:,None]
m=wet(mus,.45)*gate; fxw=np.where(tt>101.7,fx,wet(fx,.18)); nar=np.zeros((N,2)); W={}
for f,a,b,t,_ in NAR:
    if f not in W: w=load('bj/s/%02d.wav'%f); W[f]=w/np.sqrt((w[np.abs(w)>.02]**2).mean())*.16
    x=W[f][int(a*SR):int(b*SR)].copy(); o=int(.012*SR); q=int(.03*SR); x[:o]*=np.linspace(0,1,o)[:,None]; x[-q:]*=np.linspace(1,0,q)[:,None]; put(nar,x,t)
nar=bp(nar,80,None); nar=nar/np.abs(nar).max(); nar=np.tanh(nar*2.2)/np.tanh(2.2); en=sosfilt(butter(1,5,'lp',fs=SR,output='sos'),np.abs(nar).max(1)); du=1/(1+6.5*np.clip(en,0,1))[:,None]; fd=du.copy()
for F in (16.44,30.8,39.42,50.86,52.98,65.55,81.86): fd=np.where((tt>F-.02)&(tt<F+1),np.maximum(du,.42),fd)
parts=dict(mus=m*.50*du,fx=fxw*.56*fd,amb=amb*.62*du*np.where(tt>101.6,.8,gate**.5),nar=nar*.82); 
# anlatim zeminden en az 5 dB yukarida kalsin
_r=lambda x,a,b: 20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9); _z=parts['mus']+parts['fx']+parts['amb']; kis=np.zeros(N)
for f,a,b,t,_ in NAR:
    k=5-(_r(parts['nar'],t,t+b-a)-_r(_z,t,t+b-a))
    if k>0: kis=np.maximum(kis,k*np.interp(np.arange(N)/SR,[t-.2,t-.03,t+b-a,t+b-a+.25],[0,1,1,0]))
for k in ('mus','fx','amb'): parts[k]=parts[k]*(10**(-kis/20))[:,None]
parts['fx']=np.where(tt>101.6,parts['fx']*1.3,parts['fx'])
if __name__=='__main__':
    mix=sum(parts.values())*env([(0,0),(.15,1),(D_-.6,1),(D_,0)])[:,None]; mix=np.tanh(mix*.90)*.90
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','alimiter=limit=0.89:level=0','-c:a','pcm_s16le','bj/ses.wav'],input=mix.astype(np.float32).tobytes(),check=True)
    r=lambda x,a,b: float(20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9)); z=parts['mus']+parts['fx']+parts['amb']
    print('mix  ',[round(r(mix,a,a+5)) for a in range(0,113,5)]); [print('%-5s'%k,[round(r(x,a,a+5)) for a in range(0,113,5)]) for k,x in parts.items()]
    print('anlatim-zemin',[(t,round(r(parts['nar'],t,t+b-a)-r(z,t,t+b-a),1)) for f,a,b,t,_ in NAR])
