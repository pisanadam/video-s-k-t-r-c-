# alt.py : altyazilar (1620x2160) -> bj/alt.ass   (gm klasorunden: python3 bj/alt.py)
import sys,re; sys.path[:0]=['../sin','bj']
from dikalt import H,z
from zaman import N,DUR,BUYUK
H=H.replace('Style: Alt,Inter Display,112','Style: Alt,Inter Display,104')
H=H.replace('\n[Events]','Style: Gol,Inter Display,300,&H00FFFFFF,&H00FFFFFF,&H00301018,&H00000000,-1,0,0,0,100,100,6,0,1,14,0,5,20,20,0,1\n\n[Events]')
L=[]; d=lambda l,a,b,s,x: L.append('Dialogue: %d,%s,%s,%s,,0,0,0,,%s'%(l,z(a),z(b),s,x))
for i,(f,a,b,t,s) in enumerate(N):
    son=N[i+1][3]-.02 if i+1<len(N) else 999; e=min(t+b-a+.35,son)
    if s=='GOL!': d(2,t,min(e+.35,son),'Gol',r'{\pos(810,1560)\fad(20,160)\fscx40\fscy40\t(0,140,\fscx116\fscy116)\t(140,260,\fscx100\fscy100)}GOOOL!'); continue
    if re.fullmatch(r'\d-\d',s): d(2,t,min(e+.7,son),'Gol',r'{\pos(810,1580)\fad(40,160)\fs230\fscx60\fscy60\t(0,140,\fscx108\fscy108)\t(140,260,\fscx100\fscy100)}'+s.replace('-',' - ')); continue
    if t not in BUYUK or BUYUK[t][1]>t+.1: d(0,t,e if t not in BUYUK else min(e,BUYUK[t][1]-.02),'Alt',r'{\pos(810,1660)\fad(80,80)}'+s)
    if t in BUYUK: w,F=BUYUK[t]; d(2,F,F+1.05,'Gol',r'{\pos(810,1700)\fad(20,220)\fs%d\fscx55\fscy55\t(0,130,\fscx112\fscy112)\t(130,270,\fscx100\fscy100)}%s'%({7:260,10:206,14:158}[len(w)],w))
d(1,6.35,8.5,'Baslik',r'{\pos(817,330)\fad(260,180)\blur2\fs188\t(0,1900,\fsp10)}KAR\NFIRTINASI'); d(1,6.5,8.5,'Kucuk',r'{\pos(816,570)\fad(260,180)}BİR ABDULLAH FİLMİ')
d(1,105.7,DUR-.45,'Kucuk',r'{\pos(816,1840)\fad(400,400)\fs74}EN GÜZEL GOL HANGİSİ? YORUMLARA YAZ')
open('bj/alt.ass','w').write(H+'\n'.join(L)+'\n'); print(len(L),'satir')
