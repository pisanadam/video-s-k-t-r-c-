# alt.py : altyazilar (1620x2160) -> fm/alt.ass
import sys,re; sys.path[:0]=['.','fm']
from dikalt import H,z
from zaman import N,DUR
H=H.replace('Style: Alt,Inter Display,112','Style: Alt,Inter Display,104')+''
H=H.replace('\n[Events]','Style: Gol,Inter Display,300,&H00FFFFFF,&H00FFFFFF,&H00101808,&H00000000,-1,0,0,0,100,100,6,0,1,14,0,5,20,20,0,1\nStyle: Tekrar,Inter Display,78,&H00FFFFFF,&H00FFFFFF,&H001810D0,&H001810D0,-1,0,0,0,100,100,4,0,3,18,0,7,20,20,0,1\n\n[Events]')
L=[]; d=lambda l,a,b,s,x: L.append('Dialogue: %d,%s,%s,%s,,0,0,0,,%s'%(l,z(a),z(b),s,x))
tm=lambda s: re.sub('[\U0001F300-\U0001FAFF\u2600-\u27BF]','',s).strip()
for i,(f,a,b,t,s) in enumerate(N):
    e=t+b-a+.35
    if i+1<len(N): e=min(e,N[i+1][3]-.02)
    s=tm(s)
    if s=='GOL!': d(2,t,e+.35 if i+1>=len(N) else min(e+.35,N[i+1][3]-.02),'Gol',r'{\pos(810,1560)\fad(20,160)\fscx40\fscy40\t(0,140,\fscx116\fscy116)\t(140,260,\fscx100\fscy100)}GOOOL!'); continue
    if re.fullmatch(r'(\w+) (SIFIR|BİR|İKİ|ÜÇ|DÖRT)!',s): 
        r={'BİR SIFIR!':'0 - 1','BİR BİR!':'1 - 1','İKİ BİR!':'2 - 1','İKİ İKİ!':'2 - 2','ÜÇ İKİ!':'2 - 3','ÜÇ ÜÇ!':'3 - 3','DÖRT ÜÇ!':'3 - 4','DÖRT DÖRT!':'4 - 4','BEŞ DÖRT!':'5 - 4'}[s]
        d(2,t,e+.3 if i+1>=len(N) else min(e+.5,N[i+1][3]-.02),'Os',r'{\pos(810,1580)\fad(40,160)\fs230\c&HFFFFFF&\fscx60\fscy60\t(0,140,\fscx108\fscy108)\t(140,260,\fscx100\fscy100)}'+r); continue
    m=re.search(r'OSSSSURDU\w*!?',s)
    if m:
        bas=s[:m.start()].strip(); fz={29:29.35,38:40.75,140:141.0}[int(t if t<140 or t>141 else 140) if int(t)!=28 else 29]
        d(0,t,fz-.02,'Alt',r'{\pos(810,1660)\fad(80,60)}'+bas+' ...'); d(2,fz,min(fz+2.1,N[i+1][3]-.02),'Os',r'{\pos(810,1640)\fad(30,260)\fs%d\fscx50\fscy50\t(0,150,\fscx114\fscy114)\t(150,300,\fscx100\fscy100)}'%(205 if len(m[0])<12 else 170)+m[0]); continue
    d(0,t,e,'Alt',r'{\pos(810,1660)\fad(80,80)}'+s)
# film adi (sahaya cikis) + tekrar + son
d(1,8.35,10.05,'Baslik',r'{\pos(817,300)\fad(260,180)\blur2\fs205\t(0,1700,\fsp20)}ABDULLAH\NFABRİKASPOR'); d(1,8.5,10.05,'Kucuk',r'{\pos(816,545)\fad(260,180)}BİR ABDULLAH FİLMİ')
d(1,35.05,38.15,'Tekrar',r'{\pos(110,190)\fad(80,80)}TEKRAR')
d(1,166.2,DUR-.45,'Kucuk',r'{\pos(816,1810)\fad(400,400)\fs84}TAKIM ARKADAŞINA GÖNDER')
open('fm/alt.ass','w').write(H+'\n'.join(L)+'\n'); print('\n'.join(L))
