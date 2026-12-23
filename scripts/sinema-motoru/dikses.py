# dikses.py <film> : 3:4 filmlerin sesi (ses.wav) ve altyazisi (alt.ass)
import builtins,sys,os,json
F_=sys.argv[1]; TR='/root/.claude/projects/-home-user-video-s-k-t-r-c-/abc8bb06-98b3-5c7a-9c98-6a992a550409/tool-results/mcp-Speko-blob-'
FT={'fk':dict(tts='1798031221056-w9cqk1',F=14.0,VE=(10.17,10.3),OS=(10.3,10.87),PH=26.2,ad='SON PENALTI',tz=.75,son='KALECİ ARKADAŞINA GÖNDER',seg=[(.15,.85,.5,'Final maçı.'),(1.15,2.05,1.5,'Son dakika.'),(2.45,3.1,2.7,'Penaltı!'),(3.45,4.75,4.2,'Kalede Abdullah var.'),(4.85,6.3,6.2,'Karşısında dev forvet.'),(6.65,8.4,8.6,'Forvet topa füze gibi vurdu!'),(8.65,10.05,11.9,'Abdullah arkasını döndü...'),(11.35,12.3,15.3,'Top havada durdu.'),(12.55,13.3,17.0,'Geri döndü!'),(13.55,14.75,18.6,'Ve karşı kaleye girdi!'),(14.8,15.35,20.4,'GOOOL!'),(15.45,16.2,21.9,'Hakem dedi ki:'),(16.2,19.35,22.8,'“Abdullah, sen insan değilsin, osuruklu kalecisin!”')]),
'jn':dict(tts='1798031224831-o4ctwc',F=16.2,VE=(12.78,12.9),OS=(12.9,13.47),PH=27.2,ad='JENNY MOD\\NDEHŞETİ',tz=.35,son='GECE OYUN OYNAYAN ARKADAŞINA GÖNDER',seg=[(.05,1.15,.6,'Gece saat üç.'),(1.45,3.45,2.2,'Abdullah gizlice Jenny Mod açtı.'),(3.75,5.15,5.0,'Birden kapı gıcırdadı!'),(5.25,6.45,7.0,'Annesi geliyordu!'),(6.75,7.55,8.8,'Fişi çekti,'),(7.65,8.95,10.0,'ama ekran kapanmadı!'),(9.35,10.25,12.0,'Kapı açıldı.'),(10.55,12.45,13.6,'Abdullah korkudan arkasını döndü...'),(13.95,15.45,17.9,'Bilgisayar çatıyı delip uçtu!'),(15.95,16.85,20.2,'Ve aya yapıştı!'),(17.25,18.0,22.4,'Annesi dedi ki:'),(18.0,21.5,23.4,'“Abdullah, sen insan değilsin, osuruklu astronotsun!”')]),
'gh':dict(tts='1798031233331-5nw9yg',F=18.2,VE=(13.38,13.5),OS=(13.5,14.07),PH=29.9,ad='ALTIN FASULYE',tz=.6,son='GİZLİ AJAN ARKADAŞINA GÖNDER',seg=[(.05,.85,.6,'Gece yarısı.'),(1.35,1.85,1.6,'Müze.'),(2.55,4.8,2.9,"Gizli ajan Abdullah'ın tek görevi vardı:"),(4.8,6.45,5.5,"Altın Fasulye'yi kurtarmak!"),(6.75,8.45,8.0,'Lazerleri sessizce geçti.'),(8.85,9.85,11.0,'Bekçi uyuyordu.'),(10.05,10.95,13.2,'Kimse duymadı.'),(11.45,13.05,15.2,'Tam o anda karnı guruldadı...'),(14.55,15.85,20.0,'Bütün alarmlar çaldı!'),(16.25,17.15,22.0,'Bekçi uyandı.'),(17.35,18.45,23.5,'Sonra geri bayıldı.'),(18.75,19.4,25.5,'Müdür dedi ki:'),(19.4,22.65,26.3,'“Abdullah, sen insan değilsin, osuruklu ajansın!”')]),
'bk':dict(tts='1798031251990-w5just',F=10.6,VE=(7.48,7.6),OS=(7.6,8.22),PH=26.4,ad='67\\NBASKETBEYBİ',tz=.35,son='67 ARKADAŞINA GÖNDER',seg=[(.25,2.15,.7,'Skor altmış yedi, altmış yedi.'),(2.2,3.2,3.0,'Son üç saniye!'),(3.28,4.3,4.4,"Top Abdullah'ta."),(4.55,6.2,6.3,'Karşısında üç metrelik dev!'),(6.3,7.4,8.8,'Abdullah zıpladı...'),(8.4,9.65,12.2,'Roket gibi yükseldi!'),(9.95,10.85,14.0,'Bulutları geçti,'),(11.25,12.85,15.9,'ve uzaydan smaç bastı!'),(13.05,14.35,19.0,'Pota paramparça oldu!'),(14.75,15.3,21.5,'Dev dedi ki:'),(15.3,18.95,22.3,'“Abdullah, sen insan değilsin, osuruklu basketbeybisin!”')])}[F_]
D0=json.load(open(F_+'/film.json'))['dur']; builtins.DUR=(round(D0*24)-5)/24; builtins.TTS=TR+FT['tts']+'.wav'; sys.path.insert(0,'.')
from muzik import *; import muzik as Mz
F=FT['F']; PH=FT['PH']; v0=load(TTS); en=np.sqrt(bp((v0**2).mean(1),None,30).clip(0)+1e-12)
def yak(x,r=.15): a=int(max(0,x-r)*SR); b=int(min(len(v0)-1,(x+r)*SR)); i=np.arange(a,b); return (a+int(np.argmin(en[a:b]*(1+.6*np.abs(i/SR-x)/r))))/SR if b>a else x
_n=int(.02*SR); _r=np.sqrt((v0[:len(v0)//_n*_n].mean(1).reshape(-1,_n)**2).mean(1)); _s=_r<np.percentile(_r,95)*.06; GP=[]; i=0
while i<len(_s):
    j=i
    while j<len(_s) and _s[j]: j+=1
    if j-i>=4: GP.append((i*.02,j*.02))
    i=max(j,i+1)
def bas(x): q=[c for a,c in GP if a-.3<=x<=c+.3]; return min(q,key=lambda c:abs(c-x)) if q else yak(x)
def son(x): q=[a+.04 for a,c in GP if a-.3<=x<=c+.3]; return min(q,key=lambda c:abs(c-x)) if q else yak(x)
SEG=[(bas(a),son(b),t) for a,b,t,_ in FT['seg']]; OS=(FT['OS'][0],son(FT['OS'][1])); print('SEG',[(round(a,2),round(b,2),t) for a,b,t in SEG],OS)
ns=lambda d: rng.standard_normal((int(d*SR),2))
def ped(t,d,r=33,v=.2): [put(mus,strs(nt(m),d,1.0,650),t,v,rng.uniform(-.5,.5)) for m in (r,r+7,r+12)]
def tikir(t0,t1,r=45,bt=.16,v=.2,dr=.35):
    t=t0;k=0; P_=[0,0,7,0,3,0,7,8]
    while t<t1: g=.55+.45*(t-t0)/(t1-t0); put(mus,strs(nt(r+12+P_[k%8]),bt*1.15,.012,2600),t,v*g,-.35 if k%2 else .35); k%4==0 and put(mus,taiko(70),t,dr*g); k%8==6 and put(mus,taiko(95),t,dr*.6*g); t+=bt;k+=1
def vur(t,r=33,v=.8): put(fx,boom(3,48),t,v); put(mus,brass(nt(r),2.4,750),t,v*.7); put(mus,brass(nt(r+7),2.4,750),t,v*.45)
def yuk(t0,t1,v=.4): d=t1-t0; e=T(d); put(fx,bp(ns(d),500,6000)*((e/d)**2.5)[:,None],t0,v); put(mus,bp(saw(1,d)*0+np.sin(2*np.pi*np.cumsum(180*2**(2*e/d))/SR),None,3000)*(e/d)**2,t0,v*.3)
def zafer(t,r=48,v=.35): [put(mus,brass(nt(r+m),1.6 if i<3 else 2.8,2400),t+i*.22,v,p) for i,(m,p) in enumerate(((0,-.3),(4,.3),(7,-.2),(12,.2)))]; [put(mus,strs(nt(r+m),4,.3,3000),t+.6,v*.4) for m in (0,4,7,12,16)]
def kalp(t0,t1,g=.62):
    t=t0
    while t<t1: h=np.sin(2*np.pi*48*T(.22))*np.exp(-T(.22)*16); put(fx,h,t,.95); put(fx,h,t+.2,.6); t+=g
def cam(t,v=.6,n=26):
    put(fx,bp(ns(.5),2500,12000)*np.exp(-T(.5)*9)[:,None],t,v)
    for i in range(n): e=T(.5); f=rng.uniform(2200,7800); put(fx,np.sin(2*np.pi*f*e)*np.exp(-e*rng.uniform(12,40)),t+rng.uniform(0,1.1)**1.5,v*.13,rng.uniform(-.8,.8))
def pat(t,v=1): put(fx,boom(3.5,44),t,1.2*v); put(fx,bp(ns(1.6),60,2600)*np.exp(-T(1.6)*3)[:,None],t,.6*v); put(fx,kick(),t,v)
def cin(t,m=88,v=.12): e=T(1.6); put(fx,sum(np.sin(2*np.pi*nt(m)*k*e)*np.exp(-e*(3+2*k))/k for k in (1,2.01,3.02)),t,v)
def mir(t,d=.8,v=.4): e=T(d); f=95+22*np.sin(e*31)+20*np.sin(e*7); put(fx,bp(np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR)),70,900)*np.sin(np.pi*e/d),t,v)
def roket(t,d,v=.5): e=T(d); put(fx,bp(ns(d),60,1100)*(np.minimum(1,e/.1)*np.minimum(1,(d-e)/.4)*(1+.4*np.sin(e*60)))[:,None],t,v)
def ruz(lv): 
    l=bp(rng.standard_normal((N,2)),None,.5); l/=np.abs(l).max(); amb.__iadd__(bp(rng.standard_normal((N,2)),200,900)*(1+1.2*l)*env(lv)[:,None])
def trib(lv):
    l=bp(rng.standard_normal((N,2)),None,3); l/=np.abs(l).max(); amb.__iadd__((bp(rng.standard_normal((N,2)),350,1500)*(1+.7*l)+.4*bp(rng.standard_normal((N,2)),1500,4500))*env(lv)[:,None])
def duduk(t,d=.5,v=.18): e=T(d); put(fx,np.sin(2*np.pi*np.cumsum(2850+130*np.sign(np.sin(2*np.pi*32*e)))/SR)*np.minimum(1,e/.02)*np.minimum(1,(d-e)/.05),t,v)
def carp(t,v=.6): put(fx,boom(1.2,70),t,v); put(fx,bp(ns(.3),300,3000)*np.exp(-T(.3)*18)[:,None],t,v*.8)
if F_=='fk':
    trib([(0,.10),(2.4,.13),(8,.11),(9.8,.16),(11.8,.10),(12.8,.012),(13.95,.012),(14.3,.06),(18.8,.12),(19.1,.45),(21.6,.30),(23,.12),(26,.12),(31,.12)])
    vur(.25); ped(.2,8,33); duduk(2.45,.5); vur(2.6,33,.6); vur(6.1,29,.9); [carp(6.3+i*.55,.35) for i in range(4)]; tikir(4.1,9.7); yuk(8.7,9.85); pat(9.9,.8); put(fx,whoosh(1.6,200,2400),10.0,.9); put(fx,whoosh(1.6,120,900),10.9,.6)
    kalp(11.9,13.7); put(mus,strs(nt(88),2.6,1.4,5000),11.4,.05); put(fx,whoosh(1.2,300,1600),15.1,.5); e=T(1.0); put(fx,np.sin(2*np.pi*np.cumsum(900*np.exp(-e*1.5)+200)/SR)*np.sin(np.pi*e),15.4,.16); put(fx,whoosh(.9,200,3000),16.7,.9); carp(17.68,1); put(fx,whoosh(1.2,300,3000),17.8,.8); yuk(17.8,19.0,.35); carp(19.05,.9); put(fx,bp(ns(.8),1500,7000)*np.exp(-T(.8)*6)[:,None],19.08,.35); pat(19.5,.8); zafer(19.55,48,.42); [put(mus,taiko(75),19.6+i*.35,.45) for i in range(6)]; duduk(21.7,.35); duduk(22.12,.3)
if F_=='jn':
    ruz([(0,.05),(8,.03),(16,.03),(17,.09),(31,.06)]); 
    for t in np.arange(.3,15.9,1): e=T(.03); put(fx,np.sin(2*np.pi*(2300 if int(t)%2 else 1800)*e)*np.exp(-e*180),t,.10,.4)
    vur(.2,29,.6); ped(.2,12.5,29,.18); [put(mus,strs(nt(m),1.2,.02,3500),.7+i*.38,.07,.3) for i,m in enumerate((77,84,83,80))]
    [cin(2.6+i*.12,76+j,.09) for i,j in enumerate((0,4,7,12,16))]; 
    e=T(1.7); put(fx,bp(np.tanh(4*np.sin(2*np.pi*np.cumsum(260+90*np.sin(e*3)+60*rng.standard_normal(len(e)).cumsum()/900)/SR))*(np.sin(2*np.pi*23*e)>.1),300,3500)*np.sin(np.pi*e/1.7),4.85,.16,-.4); vur(4.8,28,.7); [put(mus,strs(nt(m),2.2,.02,5000),4.9,.05,rng.uniform(-.6,.6)) for m in (83,84,89)]
    [carp(7.0+i*.48,.5) for i in range(4)]; tikir(6.9,11.8,41,.15,.2); put(fx,kick(),9.0,1); e=T(.4); put(fx,bp(ns(.4),2000,9000)*np.exp(-e*14)[:,None],9.0,.4); vur(9.95,28,.8); [cin(10.0+i*.3,88-i,.08) for i in range(4)]; pat(11.95,.7); put(fx,whoosh(.6,100,1200),11.8,.6)
    kalp(13.5,15.9,.5); put(mus,strs(nt(89),2.8,1.6,5000),13.4,.05); roket(17.0,3.6,.55); yuk(17.0,18.1,.3); pat(18.12,1); cam(18.15,.4,14); put(fx,whoosh(2.2,200,2600),18.3,.8); carp(20.75,1); cin(20.75,79,.25); [put(mus,strs(nt(m),6,1,2600),20.7,.09,rng.uniform(-.6,.6)) for m in (53,60,64,69,72)]; [cin(21.0+i*.18,84+j,.07) for i,j in enumerate((0,3,7,10,12,15))]
if F_=='gh':
    ruz([(0,.05),(18,.03),(34,.03)]); vur(.2,33,.6); ped(.2,10.5,33,.17); [cin(t,64,.10) for t in (.5,1.4)]
    put(fx,whoosh(1.3,300,1800),2.6,.7); carp(4.15,.7)
    pat_=(45,48,51,52,51,48); t=4.6; k=0
    while t<12.9: put(mus,pluck(pat_[k%6],.8),t,.42,-.2); k%6==4 and put(mus,pluck(64,.6),t+.1,.2,.4); (k%2) and put(mus,bp(rng.standard_normal(int(.05*SR)),5000,11000)*np.exp(-T(.05)*70),t,.10,.4); t+=.24; k+=1
    [cin(5.5+i*.14,81+j,.12) for i,j in enumerate((0,4,7,12,16))]; [put(mus,strs(nt(m),2.3,.7,3200),5.3,.10,rng.uniform(-.6,.6)) for m in (57,61,64,69)]
    e=T(3.0); put(fx,bp(np.sin(2*np.pi*120*e)+.6*np.sign(np.sin(2*np.pi*60*e)),80,1400)*np.sin(np.pi*e/3),7.8,.09); put(fx,whoosh(2.6,120,900),7.9,.8)
    for t in (10.9,12.1): e=T(.9); put(fx,bp(np.tanh(3*np.sin(2*np.pi*np.cumsum(70+30*e)/SR))+.3*rng.standard_normal(len(e)),70,700)*np.sin(np.pi*e/.9),t,.40,.3)
    [cin(13.5+i*.12,84+j,.12) for i,j in enumerate((0,4,7,12))]; mir(15.35,1.1,.6); mir(16.55,.5,.5); kalp(17.0,18.0,.5); put(mus,strs(nt(88),3.1,1.8,5000),15.0,.05); cam(18.5,.8,34)
    for i in range(19): e=T(.27); put(fx,bp(np.sign(np.sin(2*np.pi*(880 if i%2 else 660)*e)),400,2800)*np.minimum(1,(.27-e)/.02),19.4+i*.28,.12 if i<8 else .06)
    tikir(19.8,23.3,45,.13,.24,.5); vur(19.8,33,.8); cam(20.1,.4,14); [put(fx,whoosh(.35,300,2500),22.1+i*.4,.4) for i in range(3)]; carp(23.9,1); [cin(24.1+i*.16,91-i*2,.09) for i in range(6)]; ped(25.2,4.7,38,.12)
if F_=='bk':
    trib([(0,.07),(8,.10),(10.5,.05),(12.5,.02),(18,.004),(18.5,.04),(18.7,.30),(21,.16),(22.4,.05),(31,.06)]); vur(.2,33,.8); ped(.2,8.2,33,.15)
    t=.3; k=0
    while t<8.4: k%4==0 and put(mus,kick(),t,.55); k%8==4 and put(mus,bp(rng.standard_normal(int(.12*SR)),1200,8000)*np.exp(-T(.12)*35),t,.35); k%2==0 and put(mus,bp(rng.standard_normal(int(.04*SR)),6000,12000)*np.exp(-T(.04)*90),t,.16,.3); k%16 in (0,6,10) and put(mus,bp(np.tanh(2*np.sin(2*np.pi*nt(33 if k%32<16 else 29)*T(.35))),None,500)*np.exp(-T(.35)*4),t,.5); t+=.15; k+=1
    [(put(fx,taiko(105),t,.5)) for t in (.55,1.07,1.6,2.12,4.35,4.95,5.55,8.55,8.9)]; [cin(t,96,.10) for t in (3.0,)]; [put(fx,np.sin(2*np.pi*1100*T(.12))*np.minimum(1,(.12-T(.12))/.01),t,.13) for t in (3.0,3.45,3.9)]; vur(6.1,28,1.0); put(fx,bp(ns(.8),300,2000)*np.sin(np.pi*T(.8)/.8)[:,None],6.6,.25); put(fx,bp(ns(.8),300,2000)*np.sin(np.pi*T(.8)/.8)[:,None],7.5,.25)
    put(fx,whoosh(.9,200,2000),9.25,.7); put(mus,strs(nt(88),2.0,.9,5000),8.7,.06); kalp(9.4,10.4,.45); roket(12.0,3.7,.6); tikir(12.0,15.5,45,.13,.24,.5); vur(12.0,33,.7); put(fx,whoosh(1.4,200,2600),13.7,.8)
    [put(mus,strs(nt(m),2.4,.6,2800),15.6,.10,rng.uniform(-.7,.7)) for m in (50,57,62,66,69)]; [cin(15.8+i*.2,86+j,.07) for i,j in enumerate((0,4,7,11))]; roket(17.05,1.4,.6); yuk(17.0,18.45,.5); pat(18.5,1.2); cam(18.52,.9,44); zafer(18.6,48,.40); [put(mus,taiko(75),18.9+i*.33,.4) for i in range(6)]; e=T(.7); put(fx,bp(np.sign(np.sin(2*np.pi*233*e))+np.sign(np.sin(2*np.pi*277*e)),150,2200)*np.minimum(1,(.7-e)/.05),19.0,.10); [put(fx,taiko(105),t,.5*g) for t,g in ((20.0,1),(20.6,.7),(21.0,.5))]; ped(21.3,5,38,.12)
osur(F); phonk(PH,DUR-PH); bitir(SEG,FT['VE'],OS,F,PH,F_+'/')
