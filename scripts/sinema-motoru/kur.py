# kur.py <film>: cekirdek + film/dunya.js + film/sahne.js -> film/b.html
import sys,re,json
d=sys.argv[1]; c=json.load(open(d+'/film.json')); a=open('cekirdek.html').read()
def cut(x,y): i=a.index(x); return a[i:a.index(y,i)]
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
open(d+'/b.html','w').write(head+tem+pre+kar+par+open(d+'/dunya.js').read()+'\n'+open(d+'/sahne.js').read()+'\n'+bor)
