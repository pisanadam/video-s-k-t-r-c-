# dik3x4.py <ad>.. : yatay animasyon html'inden dikey 3:4 uyumlu <ad>-3x4.html yapar (yazilar kenara tasmaz, oyun ekrani tam gorunur)
import sys,re,os
R=os.environ.get('KOK',os.getcwd())+'/'
for n in sys.argv[1:]:
    s=open(R+n+'.html').read()
    def r(a,b,k=1):
        global s
        assert s.count(a)==k,(n,a,s.count(a)); s=s.replace(a,b)
    r('body.port #stamp{font-size:9cqw!important}','body.port #cap{left:5cqw;right:5cqw} body.port #small{left:6cqw;right:6cqw;letter-spacing:.22em}')
    r('* 1.75) * 180','* (typeof FK === "number" ? FK : 1.75)) * 180'.replace('typeof FK === "number" ? FK : 1.75','window.FK || 1.75'))
    if 'full = () => {' in s: r('full = () => {','full = () => { window.FK = 2.3;')
    m=re.search(r"\n  const s2 = shake\(t, 1\.2\); el\.stamp",s); assert m,n
    s=s[:m.start()]+"\n  if (PORT && stA) el.stamp.style.fontSize = Math.min(9.5, 96 / ([...stA[1]].length + 1)) + 'cqw';"+s[m.start():]
    m=re.search(r"window\.renderAt\s*=",s); assert m,n
    # her karede oyun ekrani katsayisini sifirla
    k=s.index('if (PORT) fov ='); e=s.index('\n',k); s=s[:e]+' window.FK = 0;'+s[e:]
    r("el.title.style.fontSize = '4.4cqw'","el.title.style.fontSize = PORT ? '4.1cqw' : '4.4cqw'")
    open(R+n+'-3x4.html','w').write(s)
