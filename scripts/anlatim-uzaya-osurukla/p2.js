// ===== RAMPA =====
const UX = GX + 36000; const U3 = (x, y, z) => V3(UX + x, y, z);
const MNX = UX + 6000; const M3 = (x, y, z) => V3(MNX + x, y, z);
const sgT4 = (w, h, bg, txt, col, sz) => pixTex(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = col; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 2); }, true);
const uzG = new THREE.Group(); uzG.position.set(UX, 0, 0); scene.add(hid(uzG));
{ const GR = L(pixTex(16, 16, (g, w, h) => noisy(g, w, h, [95, 158, 63], 16))); GR.map.wrapS = GR.map.wrapT = THREE.RepeatWrapping; GR.map.repeat.set(200, 200);
  block(uzG, GR, 3000, .2, 3000, 0, -.1, 0); block(uzG, C('#8a8a8a'), 7, .4, 7, 0, .1, 0); block(uzG, C('#ffd84a'), 7.05, .05, .3, 0, .32, 3.2); block(uzG, C('#ffd84a'), 7.05, .05, .3, 0, .32, -3.2);
  // iskele
  for (let y = 0; y < 8; y += 1.6) { block(uzG, C('#d63a3a'), .2, 1.6, .2, -2.6, y + 1.1, -1); block(uzG, C('#d63a3a'), .2, 1.6, .2, -2.6, y + 1.1, 1); block(uzG, C('#d63a3a'), .2, .15, 2.2, -2.6, y + 1.9, 0); }
  // garaj + alet
  block(uzG, C('#e8d8b0'), 8, 4, 6, -12, 2, -9); block(uzG, C('#a0442c'), 8.4, .4, 6.4, -12, 4.2, -9); block(uzG, C('#555'), 4, 3, .1, -12, 1.5, -5.95);
  plane(uzG, new THREE.MeshBasicMaterial({ map: sgT4(512, 80, '#1b2733', '🚀 BRO UZAY AJANSI', '#ffd84a', 50) }), 6, .95, -12, 3.5, -5.9);
  for (let i = 0; i < 16; i++) { const a = hash(i * 3) * Math.PI * 2, r = 25 + hash(i) * 25; block(uzG, C('#6b4423'), .4, 2.4, .4, Math.cos(a) * r, 1.2, Math.sin(a) * r); block(uzG, C('#2f7d32'), 2.4, 2.0, 2.4, Math.cos(a) * r, 3.1, Math.sin(a) * r); }
  for (let i = 0; i < 4; i++) block(uzG, C(['#bbb', '#3b8bff', '#ff6a1a', '#ffd84a'][i]), .5, .4, .5, 3 + i * .7, .2, 3.8 + hash(i) * .5); }
const cloudsU = []; for (let i = 0; i < 18; i++) { const g = new THREE.Group(); g.position.set(UX + (hash(i * 3) - .5) * 60, 30 + hash(i * 5) * 50, (hash(i * 7) - .5) * 60); for (let k = 0; k < 4; k++) block(g, new THREE.MeshLambertMaterial({ color: '#ffffff', transparent: true, opacity: .9 }), 4 + hash(i + k) * 3, 1.5, 3, k * 2 - 3, hash(i * k) * .8, hash(k) - .5); scene.add(g); cloudsU.push(hid(g)); }
// ===== ROKET =====
const rkt = new THREE.Group(); scene.add(hid(rkt)); let rktD;
{ const W = C('#f4f4f4'), R = C('#d63a3a');
  const c1 = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 3, 8), W); c1.position.y = 1.5 + .6; rkt.add(c1);
  const gl = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.16, 2.2, 8, 1, true), new THREE.MeshLambertMaterial({ color: '#9fdcff', transparent: true, opacity: .28, side: THREE.DoubleSide, depthWrite: false })); gl.position.y = 3.6 + 1.1; rkt.add(gl);
  const fl = new THREE.Mesh(new THREE.CylinderGeometry(1.14, 1.14, .1, 8), C('#666')); fl.position.y = 3.62; rkt.add(fl);
  const c2 = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.16, 1.4, 8), W); c2.position.y = 5.8 + .7; rkt.add(c2);
  const ns = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.8, 8), R); ns.position.y = 7.2 + .9; rkt.add(ns);
  [0, 2.094, 4.189].forEach(a => { const f = block(rkt, R, .15, 1.6, 1.2, Math.cos(a) * 1.3, 1.2, Math.sin(a) * 1.3); f.rotation.y = -a; });
  const nz = new THREE.Mesh(new THREE.CylinderGeometry(.55, .8, .6, 8), C('#444')); nz.position.y = .3; rkt.add(nz);
  block(rkt, R, 2.36, .2, 2.36, 0, 3.4, 0);
  plane(rkt, new THREE.MeshBasicMaterial({ map: sgT4(192, 56, '#d63a3a', 'BRO-1', '#fff', 42) }), 1.2, .35, 0, 2.2, 1.2);
  rktD = block(rkt, C('#cfcfcf'), .7, 1.1, .05, 0, 4.15, 1.17); }
// ===== AY =====
const mnG = new THREE.Group(); mnG.position.set(MNX, 0, 0); scene.add(hid(mnG));
{ const MG = L(pixTex(16, 16, (g, w, h) => noisy(g, w, h, [170, 170, 175], 22))); MG.map.wrapS = MG.map.wrapT = THREE.RepeatWrapping; MG.map.repeat.set(150, 150);
  block(mnG, MG, 3000, .2, 3000, 0, -.1, 0);
  for (let i = 0; i < 30; i++) { const a = hash(i * 13) * Math.PI * 2, r = 6 + hash(i * 5) * 50, s = .8 + hash(i * 3) * 3; const x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(x) < 7 && Math.abs(z) < 5) continue;
    const t1 = new THREE.Mesh(new THREE.TorusGeometry(s, s * .25, 6, 16), C('#9a9aa0')); t1.rotation.x = Math.PI / 2; t1.scale.z = .6; t1.position.set(x, .02, z); mnG.add(t1); const d = new THREE.Mesh(new THREE.CircleGeometry(s, 16), C('#7a7a80')); d.rotation.x = -Math.PI / 2; d.position.set(x, .01, z); mnG.add(d); }
  for (let i = 0; i < 20; i++) block(mnG, C('#8a8a90'), .4 + hash(i) * .6, .3 + hash(i * 3) * .4, .4 + hash(i * 5) * .5, (hash(i * 7) - .5) * 40, .15, (hash(i * 11) - .5) * 40 - 8); }
const earth = new THREE.Group(); scene.add(hid(earth));
{ const e = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ map: pixTex(32, 16, (g, w, h) => { g.fillStyle = '#2a6fd6'; g.fillRect(0, 0, w, h); g.fillStyle = '#3fae3a'; [[3, 4, 6, 5], [12, 3, 5, 8], [20, 6, 7, 5], [26, 2, 4, 4], [8, 11, 4, 3]].forEach(([x, y, a, b]) => g.fillRect(x, y, a, b)); g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, 1); g.fillRect(0, h - 1, w, 1); g.fillRect(15, 9, 6, 1); g.fillRect(4, 2, 5, 1); }), fog: false })); earth.add(e); }
const stPts = new THREE.Points((() => { const g = new THREE.BufferGeometry(), p = []; for (let i = 0; i < 900; i++) { const u = hash(i * 3) * 2 - 1, a = hash(i * 7) * Math.PI * 2, s = Math.sqrt(1 - u * u); p.push(Math.cos(a) * s * 400, u * 400, Math.sin(a) * s * 400); } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); return g; })(), new THREE.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, fog: false }));
scene.add(hid(stPts));
const streak = []; for (let i = 0; i < 30; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.06, .06, 1), new THREE.MeshBasicMaterial({ color: '#cfe8ff', fog: false })); scene.add(m); streak.push(hid(m)); }
// bayrak
const flag = new THREE.Group(); scene.add(hid(flag)); let flagT;
{ block(flag, C('#ddd'), .06, 2.4, .06, 0, 1.2, 0); flagT = new THREE.Mesh(new THREE.PlaneGeometry(1.3, .8, 6, 1), new THREE.MeshBasicMaterial({ map: sgT4(160, 96, '#d63a3a', 'BRO 🚀', '#fff', 40), side: THREE.DoubleSide })); flagT.position.set(.68, 1.95, 0); flag.add(flagT); }
// kasklar
const helm = [sen, jonny].map(c => { const m = new THREE.Mesh(new THREE.SphereGeometry(.48, 16, 12), new THREE.MeshLambertMaterial({ color: '#cfefff', transparent: true, opacity: .3, depthWrite: false })); m.position.y = .26; c.head.add(m); return hid(m); });
// ufo + uzaylı
const ufo = new THREE.Group(); scene.add(hid(ufo)); let ufoBeam;
{ const d = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.6, .5, 16), C('#9aa0aa')); ufo.add(d); const tp = new THREE.Mesh(new THREE.SphereGeometry(1.1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#9ff0ff', transparent: true, opacity: .6 })); tp.position.y = .2; ufo.add(tp);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; block(ufo, new THREE.MeshBasicMaterial({ color: i % 2 ? '#ffd84a' : '#7dff5a' }), .25, .15, .25, Math.cos(a) * 2.35, -.1, Math.sin(a) * 2.35); }
  ufoBeam = new THREE.Mesh(new THREE.CylinderGeometry(.9, 1.8, 3, 16, 1, true), new THREE.MeshBasicMaterial({ color: '#b8ff6a', transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false })); ufoBeam.position.y = -1.7; ufo.add(ufoBeam); }
const alien = makeChar({ skin: '#7dff5a', hair: '#5ad83a', bald: true, shirt: '#8a2be2', sleeve: '#7dff5a', pants: '#5a1a9a', shoe: '#222', eye: '#111', scale: 1 }); all.push(alien);
{ block(alien.head, C('#5ad83a'), .05, .4, .05, -.15, .7, 0); block(alien.head, C('#5ad83a'), .05, .4, .05, .15, .7, 0); block(alien.head, new THREE.MeshBasicMaterial({ color: '#ff4fa8' }), .12, .12, .12, -.15, .92, 0); block(alien.head, new THREE.MeshBasicMaterial({ color: '#ff4fa8' }), .12, .12, .12, .15, .92, 0);
  block(alien.head, C('#fff'), .14, .14, .02, 0, .42, .26); block(alien.head, C('#111'), .07, .07, .02, 0, .42, .27); }
