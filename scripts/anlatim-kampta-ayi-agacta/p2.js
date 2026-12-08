// ===== KAMP ALANI =====
const KX = GX + 30000; const K3 = (x, y, z) => V3(KX + x, y, z);
const kpG = new THREE.Group(); kpG.position.set(KX, 0, 0); scene.add(hid(kpG));
const pine = (p, x, z, h, s = 1) => { block(p, C('#6b4423'), .45 * s, h * .45, .45 * s, x, h * .22, z); for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry((1.8 - k * .45) * s, h * .38, 7), C(['#2f7d32', '#357f38', '#3f9a3a'][k])); c.position.set(x, h * (.42 + k * .2), z); p.add(c); } };
const TRX = -7, TRZ = -6;
{ const GR = L(pixTex(16, 16, (g, w, h) => noisy(g, w, h, [95, 158, 63], 16))); GR.map.wrapS = GR.map.wrapT = THREE.RepeatWrapping; GR.map.repeat.set(200, 200);
  block(kpG, GR, 3000, .2, 3000, 0, -.1, 0); block(kpG, C('#8a6a3a'), 5, .02, 5, 0, .01, 0);
  for (let i = 0; i < 70; i++) { const a = hash(i * 7) * Math.PI * 2, r = 12 + hash(i * 3) * 30; const x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > 6 && Math.abs(x) < 9) continue; pine(kpG, x, z, 6 + hash(i) * 5, .9 + hash(i * 5) * .4); }
  // tırmanılan ağaç
  block(kpG, C('#6b4423'), .7, 10, .7, TRX, 5, TRZ); block(kpG, C('#6b4423'), 2.2, .3, .35, TRX + .9, 6.3, TRZ); for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(2.6 - k * .6, 3, 7), C(['#2f7d32', '#357f38', '#3f9a3a'][k])); c.position.set(TRX, 8.4 + k * 1.4, TRZ); kpG.add(c); }
  // ateş taşları + kütük
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; block(kpG, C('#888'), .35, .25, .3, Math.cos(a) * .7, .12, Math.sin(a) * .7).rotation.y = a; }
  for (let i = 0; i < 4; i++) { const g = block(kpG, C('#5a3a1a'), .9, .16, .16, 0, .12, 0); g.rotation.y = i * .8; }
  block(kpG, C('#7a5230'), 3.2, .45, .5, 0, .22, 2.3); block(kpG, C('#c8a070'), .05, .42, .47, 1.6, .22, 2.3); block(kpG, C('#c8a070'), .05, .42, .47, -1.6, .22, 2.3);
  // çalılar
  [[4.5, -6.4], [6, -6.8], [5.2, -7.6], [3.4, -7.4]].forEach(([x, z], i) => block(kpG, C(i % 2 ? '#3a8a2c' : '#2f7a24'), 1.8, 1.4 + i * .1, 1.4, x, .7, z));
  // tabela
  block(kpG, C('#6b4423'), .15, 1.6, .15, 6, .8, 3); const st = pixTex(256, 80, g => { g.fillStyle = '#6b4423'; g.fillRect(0, 0, 256, 80); g.fillStyle = '#ffe9b0'; g.font = '900 40px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('⛺ KAMP ALANI', 128, 42); }, true); plane(kpG, new THREE.MeshBasicMaterial({ map: st }), 1.8, .56, 6, 1.6, 3.08); }
const bush = kpG.children.filter(m => m.isMesh && m.material.color && (m.material.color.getHexString() === '3a8a2c' || m.material.color.getHexString() === '2f7a24'));
// çadır
const tent = new THREE.Group(); tent.position.set(KX - 3.6, 0, -2.8); tent.rotation.y = .5; scene.add(hid(tent));
{ const O = C('#ff7a1a'); const a = block(tent, O, .08, 2.3, 2.6, -.8, 1.0, 0); a.rotation.z = -.62; const b = block(tent, O, .08, 2.3, 2.6, .8, 1.0, 0); b.rotation.z = .62; block(tent, C('#ffd84a'), .1, .1, 2.7, 0, 1.92, 0);
  const tr = new THREE.Mesh(new THREE.ConeGeometry(1.35, 1.95, 3), C('#e8641a')); tr.rotation.y = Math.PI / 2; tr.scale.z = .06; tr.position.set(0, .97, -1.3); tent.add(tr); const fr = tr.clone(); fr.position.z = 1.3; tent.add(fr);
  block(tent, C('#3a2a14'), .7, 1.0, .02, 0, .5, 1.33); }
// ateş
const fire = []; for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(.18, .6, 6), new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? '#ffd84a' : i % 3 === 1 ? '#ff8a1a' : '#ff4a1a', transparent: true, opacity: .9, depthWrite: false })); scene.add(m); fire.push(hid(m)); }
const fLt = new THREE.PointLight('#ff9a3a', 0, 16, 1.5); scene.add(fLt);
const moon = hid(new THREE.Mesh(new THREE.SphereGeometry(4, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff8d8', fog: false }))); scene.add(moon);
const starsK = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.35, 4, 3), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false })); scene.add(m); starsK.push(hid(m)); m.position.set(KX - 120 + hash(i * 3) * 240, 30 + hash(i * 5) * 50, -90 - hash(i) * 30); }
// ayı
const bear = new THREE.Group(); scene.add(hid(bear)); const bLeg = []; let bMo, bHead;
{ const B = C('#6b4226'), D2 = C('#4a2c16'), S = C('#c89a6a');
  block(bear, B, 1.5, 1.3, 2.2, 0, 1.25, 0); block(bear, S, 1.0, .9, .05, 0, 1.15, 1.11);
  bHead = new THREE.Group(); bHead.position.set(0, 1.7, 1.2); bear.add(bHead);
  block(bHead, B, 1.0, .9, .85, 0, .1, .2); block(bHead, S, .5, .35, .35, 0, -.05, .75); block(bHead, C('#111'), .2, .12, .06, 0, .06, .93);
  block(bHead, D2, .25, .25, .15, -.4, .62, .1); block(bHead, D2, .25, .25, .15, .4, .62, .1);
  block(bHead, C('#fff'), .16, .16, .04, -.25, .3, .63); block(bHead, C('#fff'), .16, .16, .04, .25, .3, .63); block(bHead, C('#111'), .08, .08, .05, -.25, .3, .64); block(bHead, C('#111'), .08, .08, .05, .25, .3, .64);
  bMo = block(bHead, C('#5a1010'), .3, .06, .05, 0, -.2, .93);
  [[-.5, .75], [.5, .75], [-.5, -.75], [.5, -.75]].forEach(([x, z]) => { const g = new THREE.Group(); g.position.set(x, .8, z); bear.add(g); block(g, D2, .45, .85, .5, 0, -.4, 0); block(g, C('#d8c8a8'), .46, .06, .16, 0, -.8, .2); bLeg.push(g); }); }
bear.userData.ms = bMo.scale.clone();
// şiş + marshmallow
const stk = [], msh = [];
[sen, jonny].forEach(c => { const g = new THREE.Group(); c.armR.add(g); hid(g); block(g, C('#8a6a3a'), .04, 1.3, .04, 0, -1.1, 0); const m = block(g, C('#ffffff'), .16, .2, .16, 0, -1.8, 0); m.material = new THREE.MeshLambertMaterial({ color: '#ffffff' }); stk.push(g); msh.push(m); });
// bekçi şapkası + gömlek
const rHat = new THREE.Group(); usta.head.add(rHat); hid(rHat); block(rHat, C('#8a6a3a'), .9, .05, .9, 0, .52, 0); block(rHat, C('#8a6a3a'), .52, .25, .52, 0, .65, 0); block(rHat, C('#4a3018'), .53, .06, .53, 0, .56, 0);
const rShirt = hid(block(usta.body, C('#4a6b2a'), .54, .78, .29, 0, 1.125, 0)); const rBadge = hid(block(usta.body, C('#ffd84a'), .1, .12, .02, .13, 1.3, .15));
