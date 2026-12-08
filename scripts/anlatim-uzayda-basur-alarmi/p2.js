// ===== ROKET =====
const rkt = new THREE.Group(); scene.add(hid(rkt)); const RW = C('#f2f2f2'), RR = C('#d63a3a');
const broT = pixTex(128, 64, g => { g.fillStyle = '#d63a3a'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#fff'; g.font = '900 40px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BRO 🚀', 64, 34); }, true);
{ const b = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, 5, 20), RW); b.position.y = 3; rkt.add(b);
  [1.2, 4.9].forEach(y => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.92, .92, .35, 20), RR); r.position.y = y; rkt.add(r); });
  const n = new THREE.Mesh(new THREE.ConeGeometry(.9, 2, 20), RR); n.position.y = 6.5; rkt.add(n);
  const nz = new THREE.Mesh(new THREE.CylinderGeometry(.35, .6, .6, 16), C('#666')); nz.position.y = .25; rkt.add(nz);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; const f = block(rkt, RR, .1, 1.6, 1.0, Math.sin(a) * 1.2, .9, Math.cos(a) * 1.2); f.rotation.y = a; }
  const w = new THREE.Mesh(new THREE.CylinderGeometry(.38, .38, .06, 20), new THREE.MeshBasicMaterial({ color: '#7fd0ff' })); w.rotation.x = Math.PI / 2; w.position.set(0, 4.1, .9); rkt.add(w);
  const w2 = new THREE.Mesh(new THREE.TorusGeometry(.4, .06, 6, 20), C('#888')); w2.position.set(0, 4.1, .93); rkt.add(w2);
  plane(rkt, new THREE.MeshBasicMaterial({ map: broT }), 1.0, .5, 0, 2.6, .91); block(rkt, C("#cfcfcf"), .7, 1.0, .04, 0, 1.75, .9); }
const lpad = new THREE.Group(); lpad.position.set(GX, 0, 13); scene.add(hid(lpad)); block(lpad, C('#555'), 4, .3, 4, 0, .15, 0); block(lpad, C('#c8a020'), 4.02, .05, .3, 0, .3, 1.6); block(lpad, C('#888'), .3, 7, .3, -2.2, 3.5, 0); for (let i = 0; i < 6; i++) block(lpad, C('#888'), .8, .08, .08, -1.8, 1 + i * 1.1, 0);
// gökyüzü / yıldız / dünya
const stf = (() => { const g = new THREE.BufferGeometry(), N = 900, a = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const u = hash(i * 3 + 1) * 2 - 1, th = hash(i * 7 + 2) * Math.PI * 2, r = 300, s = Math.sqrt(1 - u * u); a[i * 3] = r * s * Math.cos(th); a[i * 3 + 1] = r * u; a[i * 3 + 2] = r * s * Math.sin(th); } g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, transparent: true })); scene.add(p); return hid(p); })();
const earthT = pixTex(128, 64, (g, w, h) => { g.fillStyle = '#1f5fbf'; g.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { g.fillStyle = i % 3 ? '#3f9e3f' : '#6fbf4f'; g.fillRect(hash(i) * w, hash(i * 5) * h * .8 + h * .1, 6 + hash(i * 3) * 16, 4 + hash(i * 9) * 10); } g.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 14; i++) g.fillRect(hash(i * 11) * w, hash(i * 13) * h, 10 + hash(i) * 14, 2); g.fillStyle = '#fff'; g.fillRect(0, 0, w, 4); g.fillRect(0, h - 4, w, 4); });
const earthM = new THREE.MeshLambertMaterial({ map: earthT, emissive: '#0a1a3a' });
const E1 = hid(new THREE.Mesh(new THREE.SphereGeometry(80, 40, 28), earthM)); scene.add(E1); E1.position.set(SPX - 10, -95, -60);
const E2 = hid(new THREE.Mesh(new THREE.SphereGeometry(80, 40, 28), earthM)); scene.add(E2); E2.position.set(SPX - 700, -10, -30);
const clds = []; for (let i = 0; i < 40; i++) { const a = hash(i * 3) * Math.PI * 2, r = 5 + hash(i * 7) * 40; const m = block(scene, new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#555' }), 4 + hash(i) * 6, 1.2 + hash(i * 5) * 1.2, 3 + hash(i * 9) * 5, GX + Math.cos(a) * r, 85 + hash(i * 11) * 4, 13 + Math.sin(a) * r); clds.push(hid(m)); }
const streak = []; for (let i = 0; i < 60; i++) streak.push(hid(block(scene, new THREE.MeshBasicMaterial({ color: '#dff4ff' }), 6, .05, .05, 0, 0, 0)));
// ===== KABİN =====
const cab = new THREE.Group(); cab.position.set(CBX, 0, 0); scene.add(hid(cab)); const conS = kCan(320, 180), tabC = kCan(160, 100);
const metT = pixTex(16, 16, (g, w, h) => { noisy(g, w, h, [176, 184, 196], 8); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 0, 16, 1); g.fillRect(0, 0, 1, 16); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(3, 3, 1, 1); g.fillRect(12, 12, 1, 1); }); metT.wrapS = metT.wrapT = THREE.RepeatWrapping; metT.repeat.set(4, 4);
const pwT = pixTex(128, 128, (g, w, h) => { g.fillStyle = '#05050f'; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.fillStyle = '#fff'; g.fillRect(hash(i) * w, hash(i * 3) * h, 1.5, 1.5); } g.fillStyle = '#1f5fbf'; g.beginPath(); g.arc(w * .3, h * 1.25, w * .75, 0, Math.PI * 2); g.fill(); g.fillStyle = '#3f9e3f'; g.fillRect(w * .1, h * .7, 20, 10); g.fillRect(w * .4, h * .8, 26, 8); }, true);
let sosB, alarmLamp;
{ const MM = L(metT); block(cab, MM, 3.6, .1, 3.6, 0, -.05, 0); block(cab, MM, 3.6, .1, 3.6, 0, 3.05, 0); block(cab, MM, .1, 3.1, 3.6, -1.85, 1.5, 0); block(cab, MM, .1, 3.1, 3.6, 1.85, 1.5, 0); block(cab, MM, 3.6, 3.1, .1, 0, 1.5, -1.85); block(cab, MM, 3.6, 3.1, .1, 0, 1.5, 1.95);
  const wn = new THREE.Mesh(new THREE.CircleGeometry(.6, 24), new THREE.MeshBasicMaterial({ map: pwT })); wn.position.set(1.79, 1.8, -.3); wn.rotation.y = -Math.PI / 2; cab.add(wn); const wr = new THREE.Mesh(new THREE.TorusGeometry(.62, .07, 6, 24), C('#666')); wr.position.copy(wn.position); wr.rotation.y = -Math.PI / 2; cab.add(wr);
  block(cab, C('#3a3f48'), 2.6, .9, .55, 0, .45, -1.55); block(cab, C('#2a2f38'), 2.6, .08, .6, 0, .93, -1.5); block(cab, C('#111'), 1.7, 1.0, .05, 0, 1.85, -1.78); plane(cab, new THREE.MeshBasicMaterial({ map: conS.t }), 1.6, .9, 0, 1.85, -1.75);
  for (let i = 0; i < 6; i++) block(cab, new THREE.MeshBasicMaterial({ color: ['#30ff60', '#ffd84a', '#4fc3ff'][i % 3] }), .08, .03, .08, -1.0 + i * .2, .98, -1.4);
  sosB = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .08, 16), new THREE.MeshBasicMaterial({ color: '#d01010' })); sosB.position.set(.85, 1.0, -1.38); cab.add(sosB); block(cab, C('#ffcc1a'), .4, .03, .4, .85, .97, -1.38);
  alarmLamp = block(cab, new THREE.MeshBasicMaterial({ color: '#550000' }), .3, .15, .3, 0, 2.95, -.2); block(cab, new THREE.MeshBasicMaterial({ color: '#fffbe0' }), .9, .04, .3, -.9, 2.99, .6); block(cab, new THREE.MeshBasicMaterial({ color: '#fffbe0' }), .9, .04, .3, .9, 2.99, .6); }
const cabL = new THREE.PointLight('#ffffff', 0, 8, 1.2); scene.add(cabL); const alL = new THREE.PointLight('#ff2020', 0, 8, 1.2); scene.add(alL);
const tab = new THREE.Group(); scene.add(hid(tab)); block(tab, C('#222'), .5, .34, .03, 0, 0, 0); { const m = new THREE.MeshBasicMaterial({ map: tabC.t, side: THREE.DoubleSide }); plane(tab, m, .46, .3, 0, 0, .017); plane(tab, m, .46, .3, 0, 0, -.017, Math.PI); }
const koF = hid(block(scene, C('#8a2f1f'), .22, .09, .1, 0, 0, 0));
const flo = [['#9a9a9a', .45, .06], ['#ffffff', .14, .2], ['#d63a3a', .3, .1], ['#ffd84a', .2, .2], ['#2e86de', .25, .08]].map(([c, w, h]) => hid(block(scene, C(c), w, h, .1, 0, 0, 0)));
const tears = []; for (let i = 0; i < 20; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), bM('#7fd0ff')); m.material.opacity = .85; scene.add(m); tears.push(hid(m)); }
const fire = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), bM(['#ff4a1a', '#ffa21a', '#ffe14a', '#ff2a10'][i % 4])); scene.add(m); fire.push(hid(m)); }
const smk = []; for (let i = 0; i < 36; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshLambertMaterial({ color: '#dddddd', transparent: true, depthWrite: false })); scene.add(m); smk.push(hid(m)); }
// ===== HASTANE =====
const hos = new THREE.Group(); hos.position.set(HSX, 0, 0); scene.add(hid(hos));
const hosT = pixTex(256, 64, g => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#d01c1c'; g.font = '900 44px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HASTANE', 128, 34); }, true);
{ block(hos, C('#5f9e3f'), 80, .1, 60, 0, -.05, 10); block(hos, C('#555a60'), 80, .02, 5, 0, .01, 14); block(hos, C('#b8b8bc'), 30, .03, 6, 0, .02, 6.5);
  block(hos, C('#eef1f4'), 16, 7, 6, 0, 3.5, 0); block(hos, C('#cfd6de'), 16.2, .3, 6.2, 0, 7.1, 0); plane(hos, L(hosT), 5, 1.2, 0, 6.2, 3.01);
  block(hos, C('#d01c1c'), 1.6, .5, .2, 0, 8.0, 0); block(hos, C('#d01c1c'), .5, 1.6, .2, 0, 8.0, 0); block(hos, C('#eef1f4'), .3, .9, .3, 0, 7.5, 0);
  block(hos, C('#7fc8e8'), 2.4, 2.6, .06, 0, 1.3, 3.02); for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { if (r === 0 && (i === 2 || i === 3)) continue; block(hos, C('#7fc8e8'), 1.3, 1.1, .06, -6.3 + i * 2.52, 1.8 + r * 2.6, 3.02); }
  [[-12, 4], [12, 5], [-16, 12], [17, 16]].forEach(([x, z], i) => { block(hos, C('#6b4a2b'), .4, 1.6, .4, x, .8, z); block(hos, C(i % 2 ? '#3b8f3b' : '#2f7a33'), 2.2, 1.8, 2.2, x, 2.4, z); }); }
