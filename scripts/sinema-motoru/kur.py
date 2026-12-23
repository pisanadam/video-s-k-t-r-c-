# kur.py <film>: cekirdek + film/dunya.js + film/sahne.js -> film/b.html
import sys,re,json
d=sys.argv[1]; c=json.load(open(d+'/film.json')); a=open('cekirdek.html').read()
O=c.get('oran',3840/1608); a=a.replace('W * 1608 / 3840 / 2','W / %r / 2'%O); assert '%r / 2'%O in a
EK=(open('ortak.js').read()+'\n') if c.get('ortak') else ''
def cut(x,y): i=a.index(x); return a[i:a.index(y,i)]
if c.get('saha'):
    b=a.replace('DUR = 46','DUR = %s'%c['dur']).replace('smk = pool(900','smk = pool(2600').replace('dot = pool(1800','dot = pool(2600').replace('x*vec3(.86,1.0,1.10),x*vec3(1.07,1.0,.91)',c['renk']).replace('//SAHNELER',EK+open(d+'/dunya.js').read()+'\n'+open(d+'/sahne.js').read())
    open(d+'/b.html','w').write(re.sub(r'<title>.*?</title>','<title>%s</title>'%c['title'],b)); sys.exit()
head=a[:a.index('// ================= TEMEL')]; tem=cut('// ================= TEMEL','// ================= SAHA'); kar=cut('// ================= KARAKTER','const A = mk('); par=cut('// ================= PARÇACIK','//SAHNELER'); bor=a[a.index('// ================= FİLM BORUSU'):]
g=tem.index('// gökyüzü'); tem=tem[:g]
def r(s,x,y):
    assert x in s,x; return s.replace(x,y)
tem=r(tem,'DUR = 46','DUR = %s'%c['dur']); tem=r(tem,"new THREE.FogExp2('#101c30', .0055)",c['fog']); head=re.sub(r'<title>.*?</title>','<title>%s</title>'%c['title'],head)
pre="const noiseC = cv(512, 512, (g, w, h) => { const d = g.createImageData(w, h); for (let i = 0; i < w * h; i++) { const v = 128 + (hash(i) - .5) * 150; d.data.set([v, v, v, 255], i * 4); } g.putImageData(d, 0, 0); }), nO = new THREE.Object3D();\n"
kar=r(kar,"o.no, 330, 190)","o.no || '', 330, 190)")
par=r(par,'smk = pool(900','smk = pool(2600'); par=r(par,'dot = pool(1800','dot = pool(2600')
i=bor.index('  const fx = o.sh; key.position'); j=bor.index('  R.setRenderTarget(main); R.render(sc, cam)'); bor=bor[:i]+"""  const fx = o.sh; key.position.copy(fx).addScaledVector(o.kd, 40); key.target.position.copy(fx); const s = o.sr, q = key.shadow.camera; q.left = -s; q.right = s; q.top = s; q.bottom = -s; q.near = 1; q.far = 120; q.updateProjectionMatrix(); rim.position.copy(fx).add(o.rim); rim.target.position.copy(fx); rim2.position.copy(fx).add(V3(-o.rim.x, o.rim.y * .7, o.rim.z)); rim2.target.position.copy(fx);
"""+bor[j:]
bor=r(bor,'x*vec3(.86,1.0,1.10),x*vec3(1.07,1.0,.91)',c['renk']); bor=r(bor,'t - 1 / 48) : 0','t - 1 / 48) : 0') if 't - 1 / 48) : 0' in bor else bor
sah=open(c.get('kaynak',d)+'/sahne.js').read()
if c.get('kaynak'):
    for p,q in c.get('deg',[]): assert p in sah,p; sah=sah.replace(p,q)
    x='cam.position.copy(P);'; assert sah.count(x)==1; sah=open(d+'/dik.js').read()+'\n'+sah.replace(x,'{ const d = DK[n] || {}; if (d.s) { const f = L.clone().sub(P), m = f.length(), r = f.clone().cross(V3(0, 1, 0)).normalize(), y = r.clone().cross(f).normalize(); L.addScaledVector(r, d.s[0] * m).addScaledVector(y, d.s[1] * m); } fov = 2 * Math.atan(Math.tan(fov * PI / 360) * (d.k || DK.k)) * 180 / PI; } '+x)
open(d+'/b.html','w').write(head+tem+pre+kar+par+EK+open(c.get('kaynak',d)+'/dunya.js').read()+'\n'+sah+'\n'+bor)

if c.get('oran',2)<1:
    s=open(d+'/b.html').read(); x='smoothstep(.05,.36,r2)'; assert s.count(x)==1; open(d+'/b.html','w').write(s.replace(x,'smoothstep(.05,.36,r2*.42)').replace('vec2 ca=c*r2*.006','vec2 ca=c*r2*.003'))
