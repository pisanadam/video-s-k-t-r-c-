import builtins,sys; builtins.DUR=49.0; builtins.TTS=sys.argv[1]; sys.path.insert(0,'.')
from muzik import *; import muzik as Mz
lf=bp(rng.standard_normal((N,2)),None,.5); lf/=np.abs(lf).max(); w=bp(rng.standard_normal((N,2)),250,900)*(1+1.4*lf)*.55+bp(rng.standard_normal((N,2)),1200,3800)*(1+lf)*.05
amb+=w*env([(0,.9),(18.9,.75),(19.9,.02),(27.5,.02),(27.8,.7),(37,.9),(49,.7)])[:,None]
for t in np.arange(.5,17,.31): # cirkir
    if rng.random()<.6: e=T(.09); put(amb,np.sin(2*np.pi*4300*e)*np.sign(np.sin(2*np.pi*55*e))*np.sin(np.pi*e/.09),t,.035,.7)
gt=lambda m,t,v=.4,p=0,d=2.2: put(mus,pluck(m,d),t,v,p)
# acilis: can + islik + gitar
def can(t,v=.35): e=T(4); put(fx,sum(a*np.sin(2*np.pi*f*e)*np.exp(-e*k) for f,a,k in ((220,1,.8),(442,.6,1.1),(530,.5,1.5),(663,.35,1.9),(1120,.2,3)))*.4,t,v)
can(.3); can(3.2,.45); put(fx,boom(3,50),3.2,.8); put(mus,brass(nt(33),2.4,600),3.2,.4)
for m in (33,45,52): put(mus,strs(nt(m),7.6,2,700),.1,.13,rng.uniform(-.5,.5))
islik([(76,0,.42),(74,.45,.2),(76,.7,1.1),(72,1.9,.4),(69,2.35,1.5)],.9)
for i,(m,t) in enumerate(((45,.4),(52,.8),(57,1.2),(60,1.6),(43,2.2),(50,2.6),(55,3.0),(59,3.4),(45,3.9),(52,4.3))): gt(m,t,.32,-.3)
# mahmuz adimlari
for t in (5.02,5.62,6.22): put(fx,kick(),t,.6); [put(fx,np.sin(2*np.pi*f*T(.35))*np.exp(-T(.35)*18),t+.03+j*.05,.07,.2) for j,f in enumerate((3200,4100,3600))]
for i,m in enumerate((45,57,60,64,57,60)): gt(m,6.5+i*.23,.35)
islik([(81,0,.3),(79,.32,.3),(76,.66,.9)],7.0,v=.08)
put(mus,brass(nt(34),2.6,600),7.9,.6); put(mus,brass(nt(40),2.6,600),7.9,.4); put(fx,boom(3,46),7.9,.9)
for t,m in ((9.0,46),(9.3,45),(9.75,46),(10.05,45),(10.4,41)): gt(m,t,.5,.2)
# masa: ritim
t=11.0; k=0; bt=60/112/2
while t<18.6:
    r=[45,45,43,41][int((t-11)/(bt*8))%4]; gt(r+[0,12,7,12,15,12,7,12][k%8],t,.30,-.4 if k%2 else .4,1.0)
    if k%8 in (0,5): put(mus,taiko(68),t,.35)
    if k%4==2: put(mus,bp(rng.standard_normal(int(.06*SR)),1800,7000)*np.exp(-T(.06)*60),t,.30)
    if k%8==0: put(mus,strs(nt(r),bt*8,.05,600),t,.22)
    k+=1; t+=bt
put(fx,kick(),11.1,.5); e=T(2); put(fx,bp(rng.standard_normal(len(e)),3000,9000)*np.sin(np.pi*e/2)*.3,13.2,.12)
for t in np.arange(16.05,17.25,.085): e=T(.07); put(fx,bp(rng.standard_normal(len(e)),300,2200)*np.exp(-e*50),t,.55,rng.uniform(-.3,.3))
e=T(.3); put(fx,np.sin(2*np.pi*np.cumsum(320*np.exp(-e*4)+60)/SR)*np.sin(np.pi*e/.3),17.32,.6); fa=load(S+'/snd/dry-fart.mp3'); fa/=np.abs(fa).max(); e=T(.8); f=95+20*np.sin(e*30); put(fx,bp(np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR)),80,900)*np.sin(np.pi*e/.8),17.75,.28) # mide
# ruzgar durur, sessizlik
for t in (18.75,19.05,19.4): e=T(.5); put(fx,bp(np.sin(2*np.pi*np.cumsum(700+240*np.sin(e*8))/SR)*np.sign(np.sin(2*np.pi*40*e)),500,2600)*np.sin(np.pi*e/.5),t,.05,.6)
e=T(.7); put(fx,bp(np.tanh(3*np.sin(2*np.pi*np.cumsum(2300*np.exp(-e*.7)+90*np.sin(2*np.pi*28*e))/SR)),1200,5000)*np.sin(np.pi*e/.7)**.6,20.35,.10,.5) # kartal
for m in (81,88): put(mus,strs(nt(m),7.4,3,5000),20.3,.035,rng.uniform(-.8,.8))
hb=lambda: np.sin(2*np.pi*48*T(.22))*np.exp(-T(.22)*16)
for i,t in enumerate((21.95,23.25,24.55)): put(fx,boom(1.6,52),t,1.0); can(t,.22); gt(33,t,.6)
x=22.5
while x<27.3: put(fx,hb(),x,.95); put(fx,hb(),x+.22,.65); x+=.65 if x<25 else .5
for t in np.arange(21.6,25.6,.325): e=T(.03); put(fx,np.sin(2*np.pi*(2400 if int(t/.325)%2 else 1900)*e)*np.exp(-e*200),t,.16)
put(fx,whoosh(.6,200,1500),25.85,.5); e=T(1.0); put(fx,bp(rng.standard_normal(len(e)),1500,7000)*e**3,26.58,.45)
F=27.6; osur(F)
e=T(6.2); put(fx,bp(rng.standard_normal((len(e),2)),90,1100)*(np.minimum(1,e/.4)*np.minimum(1,(6.2-e)/1.5))[:,None],28.2,.55)
put(fx,whoosh(.7,300,3500),30.35,.9); e=T(1.1); put(fx,np.sin(2*np.pi*np.cumsum(500+900*e)/SR)*np.sin(np.pi*e/1.1),30.4,.12); e=T(.45); put(fx,bp(rng.standard_normal(len(e)),700,6000)*np.sign(np.sin(2*np.pi*46*e))*np.minimum(1,e*8),32.0,.45); put(fx,kick(),32.42,.8); e=T(.9); put(fx,np.sin(2*np.pi*np.cumsum(420+800*e)/SR)*np.sin(np.pi*e/.9),32.45,.13)
# kasaba ucuyor
put(fx,boom(4.5,38),33.65,1.6)
for i in range(130): t=33.7+rng.random()**1.4*2.8; e=T(rng.uniform(.05,.22)); put(fx,bp(rng.standard_normal(len(e)),rng.uniform(120,500),rng.uniform(1200,4500))*np.exp(-e*rng.uniform(15,45)),t,rng.uniform(.15,.55),rng.uniform(-.9,.9))
e=T(3.6); put(fx,bp(rng.standard_normal((len(e),2)),30,240)*3*(np.minimum(1,e/.3)*np.exp(-e*.6))[:,None],33.6,.8)
t=30.0; k=0
while t<36.9: put(mus,taiko(66),t,.5+(.3 if t>33.6 else 0)); (k%2==0) and gt([45,57,52,57][k//2%4]+(12 if t>33.6 else 0),t,.30,-.3,.8); put(mus,strs(nt([45,52,57,60][k%4]+12),.2,.01,3000),t,.12,.4); k+=1; t+=.2273
for x_,c in ((33.65,(33,45,52,57,60,64)),(35.4,(29,41,48,57,60,65)),(37.0,(33,45,52,57,61,64))):
    for m in c: put(mus,strs(nt(m),2.0,.06,2600),x_,.17 if x_<37 else .08,rng.uniform(-.6,.6))
    if x_<37: put(mus,brass(nt(c[0]),1.9,900),x_,.6)
islik([(76,0,.3),(76,.35,.3),(81,.7,1.1)],34.0,v=.13)
for i,m in enumerate((45,52,57,61,64,57)): gt(m,37.2+i*.3,.32)
for i,m in enumerate((45,52,57,52,43,50,55,50,45)): gt(m,39.2+i*.5,.16)
put(fx,kick(),36.95,.4); phonk(44.07,4.75)
Mz.bitir([(.12,.75,1.0),(1.13,2.2,2.2),(2.58,3.62,5.4),(3.83,6.3,8.3),(6.58,8.25,11.4),(8.45,10.15,13.2),(10.55,12.6,15.9),(13.12,14.2,19.4),(14.55,15.05,22.0),(15.2,15.8,23.3),(15.88,16.4,24.6),(16.56,17.83,25.9),(18.78,20.33,30.2),(20.45,21.38,32.2),(21.47,23.0,33.9),(23.17,24.3,37.4),(24.65,25.45,39.4),(25.6,29.05,40.4)],(17.83,18.0),(17.98,18.6),F,44.0,'kv/',ag=.55)
