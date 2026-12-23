import builtins,sys; builtins.DUR=47.0; builtins.TTS=sys.argv[1]; sys.path.insert(0,'.')
from muzik import *; import muzik as Mz
# ortam: yagmur, ruzgar, dalga
nzz=rng.standard_normal((N,2)); lf=bp(rng.standard_normal((N,2)),None,.7); lf/=np.abs(lf).max(); st=env([(0,1),(31.6,1),(32.2,0),(47,0)])[:,None]
rain=bp(nzz,1800,9000)*.16; wind=bp(rng.standard_normal((N,2)),180,700)*(1+1.2*lf)*.55; dal=bp(rng.standard_normal((N,2)),None,420)*(1+1.4*np.sin(2*np.pi*np.arange(N)/SR*.17)[:,None]+lf)*.7
amb+=(rain+wind+dal)*st*env([(0,.9),(4.8,.9),(5.2,.55),(19.2,.5),(19.4,.18),(21.6,.22),(23.5,.12),(23.8,.6),(47,.6)])[:,None]; amb+=(dal*.35+bp(rng.standard_normal((N,2)),300,2500)*.08*(1+np.sin(2*np.pi*np.arange(N)/SR*.22))[:,None])*(1-st)*.6
def gok(t,v=1): d=T(3.6); x=bp(rng.standard_normal(len(d)),None,170)*5*np.exp(-d*1.1)*(1+.8*np.sin(2*np.pi*3.1*d+np.sin(d*7)*2)); put(fx,x,t+.18,.42*v,rng.uniform(-.4,.4)); c=T(.5); put(fx,bp(rng.standard_normal(len(c)),500,6000)*np.exp(-c*13),t+.10,.40*v)
for t,v in ((.75,1.1),(3.05,.9),(6.3,1.2),(9.3,.6),(12.3,.6),(15.55,1.2),(17.9,.9),(20.55,.5),(22.4,.8),(27.2,.9),(29.4,.8),(30.9,1)): gok(t,v)
for t in (5.4,6.9,8.4,10,12.6,14.2,20.2,21.9): d=T(.7); f=150+60*np.sin(d*9+t); x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.sign(np.sin(2*np.pi*31*d))*np.sin(np.pi*d/.7); put(fx,bp(x,200,1400),t,.05,.3) # tahta gicirtisi
put(fx,boom(3.5,48),.4,.9); put(mus,brass(nt(36),2.6,600),3.15,.6); put(fx,boom(3,50),3.15,.9)
for m in (36,43,48,51): put(mus,strs(nt(m),8.6,2.5,800),0,.17,rng.uniform(-.5,.5))
for m in (60,63): put(mus,strs(nt(m),3.4,1.2,1500),5,.08,rng.uniform(-.6,.6))
# yaklasan tehlike: hizlanan alcak vurus + yukselen kume
t=8.4; k=0
while t<15.3:
    g=(t-8.4)/6.9; put(mus,taiko(52),t,.35+.55*g); put(mus,strs(nt([36,36,42,36,41][k%5]),.34,.02,420+700*g),t,.35+.3*g); k+=1; t+=.78*(1-g)+.17
for i,m in enumerate((55,56,61,62,67)): d=T(6.4); f=nt(m)*2**(d/6.4*.55); x=((np.cumsum(f)/SR)%1)*2-1; put(mus,bp(x,300,2600)*(d/6.4)**2.4,8.9,.10,-.8+.4*i)
put(fx,bp(rng.standard_normal(int(2.4*SR)),60,260)*np.sin(np.pi*T(2.4)/2.4)**2*4,11.6,.5)
# firlama
def su(t,v=1,d=2.2): e=T(d); put(fx,np.stack([bp(rng.standard_normal(len(e)),150,5000)]*2,1)*(np.exp(-e*1.9)*np.minimum(1,e*18))[:,None],t,.85*v)
def kukre(t,d,v=1): e=T(d); f=72+46*np.sin(np.pi*e/d)+7*np.sin(e*47); x=np.tanh(4*np.sin(2*np.pi*np.cumsum(f)/SR)+2.4*bp(rng.standard_normal(len(e)),80,700)); put(fx,bp(x,60,1700)*np.sin(np.pi*np.minimum(1,e/d))**.6,t,.62*v)
su(15.25,1.3); su(15.7,1); put(fx,boom(3.5,42),15.3,1.4); kukre(15.7,1.9); kukre(17.4,1.8,1.25); put(mus,brass(nt(37),3.6,900),15.3,.9); put(mus,brass(nt(31),3.6,700),15.35,.8)
for m in (61,62,67,68): put(mus,strs(nt(m),3.8,.05,3200),15.4,.12,rng.uniform(-.7,.7))
t=16.1
while t<19.1: put(mus,taiko(64),t,.6); t+=.29
put(fx,boom(3,45),19.3,.8); hb=lambda: np.sin(2*np.pi*48*T(.22))*np.exp(-T(.22)*16); x=19.8
while x<23.3: put(fx,hb(),x,1.0); put(fx,hb(),x+.24,.7); x+=.80
kukre(21.8,1.6,.25); e=T(1.1); put(fx,bp(rng.standard_normal(len(e)),1500,7000)*(e/1.1)**3,22.5,.4)
F=23.6; osur(F); su(24.0,.3)
for i,q in enumerate((25.2,25.55,25.9)): e=T(.3); put(fx,np.sin(2*np.pi*(420-90*i)*e+3*np.sin(2*np.pi*14*e))*np.exp(-e*7),q,.28) # saskin gozler
e=T(.9); put(fx,np.sin(2*np.pi*np.cumsum(900*np.exp(-e*1.7))/SR)*.6,26.8,.28); su(27.62,1.4); put(fx,boom(3,44),27.6,1.2)
# roket + zafer yukselisi
e=T(5.3); rk=bp(rng.standard_normal((len(e),2)),50,900)*(np.minimum(1,e/.3)*np.minimum(1,(5.3-e)/1.5))[:,None]; put(fx,rk,28.4,.85); fa=load(S+'/snd/dry-fart.mp3'); fa/=np.abs(fa).max()
for i in range(9): put(fx,slow(fa,.75+.04*i),28.45+i*.24,.5)
for t in (28.7,29.2,29.75,30.2): su(t,.5,1)
t=28.45; k=0
while t<31.9: g=(t-28.45)/3.5; put(mus,taiko(66),t,.45+.5*g); put(mus,strs(nt([48,55,60,63][k%4]+12*(k//8%2)),.26,.01,3000),t,.13+.14*g,-.4+.8*(k%2)); k+=1; t+=.2273
for m in (36,43,48,55,60): put(mus,strs(nt(m),3.5,3.0,1900),28.6,.16,rng.uniform(-.5,.5))
put(fx,whoosh(1.6,100,4000),31.0,.9); put(fx,boom(4,40),32.05,1.3)
for x_,c,d in ((32.05,(36,48,55,60,64,67),2.2),(34.0,(41,53,57,60,65,69),1.9),(35.7,(43,55,59,62,67,71),1.7),(37.2,(36,48,55,60,64,72),5.2)):
    for m in c: put(mus,strs(nt(m),d+.35,.18 if x_<37 else .5,2600 if x_<37 else 1300),x_,.17 if x_<37 else .05,rng.uniform(-.6,.6))
    if x_<37: put(mus,brass(nt(c[0]),d,900),x_,.5); put(mus,taiko(58),x_,.8)
for t in (34.8,35.2,36.3,37.0,39.0): e=T(.35); f=1500+700*np.sin(np.pi*e/.35); put(fx,np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*e/.35)**2,t,.045,rng.uniform(-.8,.8)) # marti
su(37.3,.5,1.2); phonk(42.27,4.75)
Mz.bitir([(.03,.72,1.0),(.99,1.5,2.2),(1.84,4.2,5.3),(4.6,6.0,8.6),(6.25,9.2,11.3),(9.58,12.45,15.6),(12.75,13.95,19.6),(14.1,14.93,22.0),(15.92,17.1,26.6),(17.22,18.63,28.6),(18.62,20.25,30.6),(20.44,21.6,34.6),(21.76,22.9,37.4),(23.13,26.55,38.7)],(14.93,15.1),(15.08,15.68),F,42.2,'dz/',ag=.62)
