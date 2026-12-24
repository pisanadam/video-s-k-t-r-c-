# alt.py : altyazilar (1620x2160) -> ts/alt.ass   (gm klasorunden: python3 ts/alt.py)
import sys,re; sys.path[:0]=['.','ts']
from dikalt import H,z
from zaman import N,DUR,OS
H=H.replace('Style: Alt,Inter Display,112','Style: Alt,Inter Display,104')
H=H.replace('\n[Events]','Style: Gol,Inter Display,300,&H00FFFFFF,&H00FFFFFF,&H00101808,&H00000000,-1,0,0,0,100,100,6,0,1,14,0,5,20,20,0,1\n\n[Events]')
L=[]; d=lambda l,a,b,s,x: L.append('Dialogue: %d,%s,%s,%s,,0,0,0,,%s'%(l,z(a),z(b),s,x))
for i,(f,a,b,t,s) in enumerate(N):
    son=N[i+1][3]-.02 if i+1<len(N) else 999; e=min(t+b-a+.35,son)
    if s=='GOL!': d(2,t,min(e+.35,son),'Gol',r'{\pos(810,1560)\fad(20,160)\fscx40\fscy40\t(0,140,\fscx116\fscy116)\t(140,260,\fscx100\fscy100)}GOOOL!'); continue
    if re.fullmatch(r'\d-\d',s): d(2,t,min(e+.7,son),'Os',r'{\pos(810,1580)\fad(40,160)\fs230\c&HFFFFFF&\fscx60\fscy60\t(0,140,\fscx108\fscy108)\t(140,260,\fscx100\fscy100)}'+s.replace('-',' - ')); continue
    if t in OS:
        F=OS[t]; d(0,t,F-.02,'Alt',r'{\pos(810,1660)\fad(80,60)}VE ...'); d(2,F,min(F+2.1,son),'Os',r'{\pos(810,1640)\fad(30,260)\fs205\fscx50\fscy50\t(0,150,\fscx114\fscy114)\t(150,300,\fscx100\fscy100)}OSSSSURDU!'); continue
    d(0,t,e,'Alt',r'{\pos(810,%d)\fad(80,80)}'%(400 if t in (83.6,85.9,88.8) else 1660)+s)  # kargo kutusunun yazisi gorunsun
d(1,3.05,4.98,'Baslik',r'{\pos(817,300)\fad(260,180)\blur2\fs190\t(0,1900,\fsp18)}TRABZON\NDEPLASMANI'); d(1,3.2,4.98,'Kucuk',r'{\pos(816,530)\fad(260,180)}BİR ABDULLAH FİLMİ')
d(1,137.6,DUR-.45,'Kucuk',r'{\pos(816,1810)\fad(400,400)\fs84}TRABZONLU ARKADAŞINA GÖNDER')
open('ts/alt.ass','w').write(H+'\n'.join(L)+'\n'); print('\n'.join(L))
