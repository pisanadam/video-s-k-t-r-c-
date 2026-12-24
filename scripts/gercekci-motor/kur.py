# kur.py <film> : cekirdek + gercekci oyuncular + film -> <film>/b.html
import sys,re,json,os; os.chdir(os.path.dirname(os.path.abspath(__file__)))
from boru import boru
d=sys.argv[1]; c=json.load(open(d+'/film.json')); a=open('cekirdek.html').read()
def r(x,y,n=1):
    global a
    assert a.count(x)==n,(a.count(x),x[:80]); a=a.replace(x,y)
r('W * 1608 / 3840 / 2','W / %r / 2'%c['oran']); r('DUR = 46','DUR = %s'%c['dur']); r('smk = pool(900','smk = pool(3200'); r('dot = pool(1800','dot = pool(2600'); r('x*vec3(.86,1.0,1.10),x*vec3(1.07,1.0,.91)',c['renk'])
i=a.index("const A = mk({"); j=a.index('// ================= PARÇACIK'); a=a[:i]+open('ins/oyuncu.js').read()+'\n'+a[j:]
for x,y,n in json.load(open('degis.json')): r(x,y,n)
r('GX = 4.4, GY = 2.9, GD = 2.3','GX = 3.66, GY = 2.44, GD = 2.1'); r('BR = .19','BR = .112'); r('smoothstep(.05,.36,r2)','smoothstep(.05,.36,r2*.42)'); r('vec2 ca=c*r2*.006','vec2 ca=c*r2*.003')
a=boru(a)
r('<script type="module">','<script src="../img.js"></script><script src="../insan.js"></script>\n<script type="module">')
a=a.replace('window.READY = true;','window.DBG = { sc, bl, key, TUM2, R }; window.READY = true;')
r('//SAHNELER',open('ortak2.js').read()+'\n'+open('stad.js').read()+'\n'+open('set.js').read()+'\n'+open(d+'/dunya.js').read()+'\n'+open(d+'/sahne.js').read())
for x,y,n in c.get('degis',[]): r(x,y,n)
a=re.sub(r'<title>.*?</title>','<title>%s</title>'%c['title'],a); open(d+'/b.html','w').write(a)
