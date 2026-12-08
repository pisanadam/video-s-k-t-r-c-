// ===== LUNAPARK =====
const LPX = GX + 9000; const W3 = (x, y, z) => V3(LPX + x, y, z);
const lpG = new THREE.Group(); lpG.position.set(LPX, 0, 0); scene.add(hid(lpG));
const bulbM = ['#ff3b3b', '#ffd84a', '#3bd1ff', '#ff8ac8', '#7dff5a'].map(c => new THREE.MeshBasicMaterial({ color: c }));
const bulb = (par, x, y, z, i, r = .12) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), bulbM[i % 5]); m.position.set(x, y, z); par.add(m); return m; };
const rodB = (par, mat, a, b, w = .12) => { const d = b.clone().sub(a), L0 = d.length(); const m = block(par, mat, w, w, L0, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); m.rotation.order = 'YXZ'; m.rotation.set(-Math.atan2(d.y, Math.hypot(d.x, d.z)), Math.atan2(d.x, d.z), 0); return m; };
const sgnT = (w, h, bg, txt, col, sz) => pixTex(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = col; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 2); }, true);
{ block(lpG, C('#5f9e3f'), 3000, .2, 3000, 0, -.2, 0); block(lpG, C('#d9c9a8'), 70, .1, 46, 4, .0, -2);
  // giriş kapısı
  const GC = ['#ff3b3b', '#ffffff']; for (let k = 0; k < 6; k++) { block(lpG, C(GC[k % 2]), .9, 1, .9, -4.5, .5 + k, 18); block(lpG, C(GC[(k + 1) % 2]), .9, 1, .9, 4.5, .5 + k, 18); }
  block(lpG, C('#6a2bd6'), 11, 1.3, .9, 0, 6.6, 18); plane(lpG, new THREE.MeshBasicMaterial({ map: sgnT(512, 64, '#6a2bd6', '🎡 LUNAPARK 🎢', '#ffd84a', 50) }), 10, 1.25, 0, 6.6, 18.46);
  for (let k = 0; k < 11; k++) bulb(lpG, -5 + k, 7.4, 18.3, k);
  for (let x = -34; x <= 38; x += 2) if (Math.abs(x) > 5) { block(lpG, C('#e8e8e8'), .15, 1.2, .15, x, .6, 18); block(lpG, C('#e8e8e8'), 2, .12, .1, x + 1, 1.1, 18); }
  for (let k = 0; k < 8; k++) { const f = block(lpG, C(['#ff3b3b', '#ffd84a', '#3bd1ff', '#ff8ac8'][k % 4]), .5, .6, .04, -4 + k * 1.15, 5.7, 18.5); f.rotation.z = .785; }
  // şehir (uzakta)
  for (let i = 0; i < 46; i++) { const x = -90 + i * 4.2 + (hash(i) - .5) * 2, z = 85 + hash(i * 3) * 70, h = 8 + hash(i * 7) * 26, w = 3 + hash(i * 5) * 3; block(lpG, C(['#8a96a8', '#a8b4c4', '#7a8494', '#b8a890', '#94a0b0'][i % 5]), w, h, 4, x, h / 2, z);
    for (let r = 2; r < h - 1; r += 2.4) for (let c = -1; c <= 1; c++) if (hash(i * 13 + r * 3 + c) > .35) block(lpG, new THREE.MeshBasicMaterial({ color: '#ffe9a0' }), .6, .8, .05, x + c * w / 3.2, r, z - 2.03); }
  // ağaçlar
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, x = 6 + Math.cos(a) * 44, z = -4 + Math.sin(a) * 34; if (z > 14) continue; block(lpG, C('#6b4423'), .5, 2.4, .5, x, 1.2, z); block(lpG, C('#2f7d32'), 2.6, 2.2, 2.6, x, 3.2, z); }
  // lamba direkleri
  [[-6, 12], [12, 15], [-6, 2], [10, 2], [-2, -8], [30, 0]].forEach(([x, z], i) => { block(lpG, C('#333'), .15, 3.6, .15, x, 1.8, z); bulb(lpG, x, 3.75, z, i + 1, .25); }); }
// ===== DÖNME DOLAP =====
const WHX = -14, WHY = 10.5, WHZ = -6, WR = 7.5;
const whR = new THREE.Group(); whR.position.set(WHX, WHY, WHZ); lpG.add(whR); const gnd = [];
{ const S = C('#e8e8e8'), Rm = C('#ff3b3b');
  [-1, 1].forEach(s => { const r = new THREE.Mesh(new THREE.TorusGeometry(WR, .16, 6, 56), Rm); r.position.z = s; whR.add(r); const r2 = new THREE.Mesh(new THREE.TorusGeometry(WR * .55, .1, 6, 40), C('#ffd84a')); r2.position.z = s; whR.add(r2);
    for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * Math.PI * 2; const m = block(whR, S, .12, WR, .12, Math.cos(a) * WR / 2, Math.sin(a) * WR / 2, s); m.rotation.z = a - Math.PI / 2; }
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; bulb(whR, Math.cos(a) * (WR + .05), Math.sin(a) * (WR + .05), s + s * .18, i, .13); } });
  block(whR, C('#555'), .7, .7, 2.6, 0, 0, 0);
  [-1.6, 1.6].forEach(z => [-1, 1].forEach(sx => rodB(lpG, S, V3(WHX + sx * 5.5, 0, WHZ + z), V3(WHX, WHY, WHZ + z * .9), .3)));
  block(lpG, C('#b0b0b0'), 5, .5, 4, WHX, .25, WHZ); plane(lpG, new THREE.MeshBasicMaterial({ map: sgnT(256, 64, '#ff3b3b', 'DÖNME DOLAP', '#fff', 40) }), 3.6, .9, WHX, 1.0, WHZ + 2.02);
  const GCOL = ['#3bd1ff', '#ffd84a', '#ff8ac8', '#7dff5a', '#ff9f1a', '#b06cff', '#ff3b3b', '#3b8bff'];
  for (let i = 0; i < 8; i++) { const g = new THREE.Group(); scene.add(hid(g)); const c = C(GCOL[i]);
    block(g, C('#888'), .08, .85, .08, 0, -.42, 0); block(g, c, 2.2, .12, 1.4, 0, -.88, 0); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => block(g, C('#ddd'), .06, 1.5, .06, a * 1.02, -1.62, b * .64));
    block(g, c, 2.2, .15, 1.4, 0, -2.42, 0); block(g, C('#f4f4f4'), 1.9, .12, .55, 0, -1.95, -.32); block(g, c, 1.9, .55, .1, 0, -1.62, -.62); block(g, c, 2.2, .4, .08, 0, -2.18, .68);
    gnd.push(g); } }
// ===== HIZ TRENİ =====
const CSX = 14, CSZ = -19;
const cP = (u, v = new THREE.Vector3()) => v.set(LPX + CSX + 13 * Math.cos(u), 1.4 + 2.8 * (1 - Math.cos(2 * u)), CSZ + 6 * Math.sin(u));
{ const N = 140, Rl = C('#d63a3a'), Sp = C('#ffd84a'), P0 = new THREE.Vector3(), P1 = new THREE.Vector3(), up = V3(0, 1, 0);
  for (let i = 0; i < N; i++) { const u0 = i / N * Math.PI * 2, u1 = (i + 1) / N * Math.PI * 2; cP(u0, P0); cP(u1, P1); P0.x -= LPX; P1.x -= LPX; const d = P1.clone().sub(P0), lat = d.clone().cross(up).normalize().multiplyScalar(.45);
    rodB(lpG, Rl, P0.clone().add(lat), P1.clone().add(lat), .1); rodB(lpG, Rl, P0.clone().sub(lat), P1.clone().sub(lat), .1);
    if (i % 2 === 0) rodB(lpG, C('#8a5a2a'), P0.clone().add(lat.clone().multiplyScalar(1.3)).add(V3(0, -.08, 0)), P0.clone().sub(lat.clone().multiplyScalar(1.3)).add(V3(0, -.08, 0)), .1);
    if (i % 4 === 0) block(lpG, Sp, .14, P0.y - .1, .14, P0.x, (P0.y - .1) / 2, P0.z); }
  plane(lpG, new THREE.MeshBasicMaterial({ map: sgnT(256, 64, '#111', 'HIZ TRENİ 🎢', '#ffd84a', 40) }), 4, 1, CSX, 1.2, CSZ + 6.9); block(lpG, C('#333'), 4.2, 1.2, .1, CSX, 1.2, CSZ + 6.83); }
const cart = new THREE.Group(); cart.rotation.order = 'YXZ'; scene.add(hid(cart));
{ const R = C('#e03030'), Y = C('#ffd84a'); block(cart, R, 1.5, .55, 1.5, 0, .4, 0); block(cart, Y, 1.5, .4, .35, 0, .5, .9); block(cart, C('#222'), 1.3, .5, .12, 0, .8, -.7); block(cart, C('#c0c0c0'), 1.3, .08, .08, 0, 1.0, .55);
  block(cart, Y, 1.5, .55, 1.4, 0, .4, -1.75); block(cart, C('#222'), 1.3, .5, .12, 0, .8, -2.4); block(cart, C('#444'), .2, .2, .4, 0, .3, -.9); }
// şapka (uçan)
const capF = new THREE.Group(); scene.add(hid(capF)); block(capF, C('#d63a3a'), .54, .14, .54, 0, 0, 0); block(capF, C('#d63a3a'), .44, .04, .26, 0, -.05, .36);
const capB = jonny.head.children.slice(-2);
// ===== PAMUK ŞEKER =====
const STL = V3(2.2, 0, 5.2);
{ const P = C('#ff8ac8'), Wt = C('#ffffff'); block(lpG, P, 3.6, 1.1, 1.2, STL.x, .55, STL.z + .9); block(lpG, Wt, 3.7, .1, 1.3, STL.x, 1.12, STL.z + .9);
  [-1.7, 1.7].forEach(x => block(lpG, Wt, .15, 3, .15, STL.x + x, 1.5, STL.z + 1.4)); block(lpG, Wt, .15, 3, .15, STL.x - 1.7, 1.5, STL.z - .6); block(lpG, Wt, .15, 3, .15, STL.x + 1.7, 1.5, STL.z - .6);
  for (let k = 0; k < 6; k++) block(lpG, k % 2 ? Wt : P, .62, .2, 2.4, STL.x - 1.55 + k * .62, 3.05, STL.z + .4);
  plane(lpG, new THREE.MeshBasicMaterial({ map: sgnT(256, 64, '#ffffff', 'PAMUK ŞEKER 🍭', '#ff4fa8', 38) }), 3.4, .85, STL.x, 3.55, STL.z + 1.62);
  for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.22, 10, 8), C(['#ff8ac8', '#8ad8ff', '#fff07a'][k])); m.position.set(STL.x - .9 + k * .9, 1.45, STL.z + 1.0); lpG.add(m); } }
const cnd = new THREE.Group(); scene.add(hid(cnd));
{ block(cnd, C('#f4e6c8'), .05, 1.0, .05, 0, .5, 0); const PM = new THREE.MeshLambertMaterial({ color: '#ff9ad2', emissive: '#4a1030' });
  [[0, 1.45, 0, .55], [.3, 1.3, .15, .4], [-.3, 1.35, -.1, .42], [.1, 1.75, -.15, .38], [-.15, 1.15, .2, .35], [.25, 1.6, -.25, .33]].forEach(([x, y, z, r]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), PM); m.position.set(x, y, z); cnd.add(m); }); }
// ===== ÇARPIŞAN ARABALAR =====
const ACX = 24, ACZ = 10, AX = LPX + ACX, AZ = ACZ;
{ block(lpG, C('#4a4a5a'), 22, .12, 16, ACX, .06, ACZ); for (let x = -11; x < 11; x += 1) { block(lpG, C(Math.round(x) % 2 ? '#ffd84a' : '#222'), 1, .45, .3, ACX + x + .5, .22, ACZ - 8); block(lpG, C(Math.round(x) % 2 ? '#ffd84a' : '#222'), 1, .45, .3, ACX + x + .5, .22, ACZ + 8); }
  for (let z = -8; z < 8; z += 1) { block(lpG, C(Math.round(z) % 2 ? '#ffd84a' : '#222'), .3, .45, 1, ACX - 11, .22, ACZ + z + .5); block(lpG, C(Math.round(z) % 2 ? '#ffd84a' : '#222'), .3, .45, 1, ACX + 11, .22, ACZ + z + .5); }
  [[-11, -8], [11, -8], [-11, 8], [11, 8]].forEach(([x, z]) => block(lpG, C('#ff3b3b'), .3, 4.8, .3, ACX + x, 2.4, ACZ + z));
  block(lpG, C('#ff3b3b'), 22.3, .3, .3, ACX, 4.8, ACZ - 8); block(lpG, C('#ff3b3b'), 22.3, .3, .3, ACX, 4.8, ACZ + 8); block(lpG, C('#ff3b3b'), .3, .3, 16, ACX - 11, 4.8, ACZ); block(lpG, C('#ff3b3b'), .3, .3, 16, ACX + 11, 4.8, ACZ);
  for (let x = -10; x <= 10; x += 2) block(lpG, C('#666'), .06, .06, 16, ACX + x, 4.7, ACZ);
  for (let k = 0; k < 22; k++) { bulb(lpG, ACX - 10.5 + k, 5.05, ACZ + 8.15, k); bulb(lpG, ACX - 10.5 + k, 5.05, ACZ - 8.15, k + 2); }
  block(lpG, C('#111'), 8, 1.2, .2, ACX, 5.6, ACZ + 8.1); plane(lpG, new THREE.MeshBasicMaterial({ map: sgnT(512, 80, '#111', 'ÇARPIŞAN ARABALAR 💥', '#ffd84a', 54) }), 7.8, 1.15, ACX, 5.6, ACZ + 8.22); }
const bcars = []; const BCC = ['#2f7de1', '#e03030', '#ffd84a', '#2ecc71', '#b06cff', '#ff9f1a', '#ff8ac8'];
for (let i = 0; i < 7; i++) { const g = new THREE.Group(); g.rotation.order = 'YXZ'; scene.add(hid(g)); const c = C(BCC[i]);
  block(g, C('#1a1a1a'), 1.9, .28, 2.3, 0, .2, 0); block(g, c, 1.7, .45, 2.0, 0, .5, 0); block(g, c, 1.5, .35, .6, 0, .85, .65); block(g, C('#222'), 1.2, .12, .8, 0, .76, -.3); block(g, c, 1.3, .7, .2, 0, 1.0, -.8);
  rodB(g, C('#333'), V3(0, .9, .55), V3(0, 1.3, .25), .07); const sw = new THREE.Mesh(new THREE.TorusGeometry(.17, .035, 6, 14), C('#111')); sw.position.set(0, 1.33, .22); sw.rotation.x = -.9; g.add(sw);
  block(g, C('#bbbbbb'), .06, 3.9, .06, 0, 2.95, -.85); const sp = new THREE.Mesh(new THREE.SphereGeometry(.1, 6, 4), bulbM[1]); sp.position.set(0, 4.9, -.85); g.add(sp);
  if (i > 1) { const p = new THREE.Group(); p.position.set(0, .3, -.25); g.add(p); const sh = C(['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#1abc9c'][i % 5]);
    block(p, C('#2c3e50'), .44, .5, .26, 0, .25, 0); block(p, sh, .5, .6, .3, 0, .8, 0); block(p, C(['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'][i % 4]), .42, .42, .42, 0, 1.32, 0); block(p, C(['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i % 4]), .44, .12, .44, 0, 1.54, 0);
    block(p, C('#111'), .06, .06, .02, -.1, 1.36, .22); block(p, C('#111'), .06, .06, .02, .1, 1.36, .22); const mo = block(p, C('#5a1a1a'), .14, .04, .02, 0, 1.22, .22);
    const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); p.add(aL); p.add(aR); block(aL, sh, .16, .55, .16, 0, -.25, 0); block(aR, sh, .16, .55, .16, 0, -.25, 0); g.userData = { aL, aR, mo, ms: mo.scale.clone() }; }
  bcars.push(g); }
// görevli yeleği (osman)
block(osman.body, C('#ff8c1a'), .54, .62, .29, 0, 1.15, 0); block(osman.body, C('#f4f4f4'), .55, .08, .3, 0, 1.0, 0);
// efekt havuzları
const fwP = []; for (let i = 0; i < 180; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#fff', blending: THREE.AdditiveBlending })); scene.add(s); fwP.push(hid(s)); }
const flmB = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(.16, .6, 6), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ff6a1a' : '#ffd84a', transparent: true })); scene.add(m); flmB.push(hid(m)); }
const smk = []; for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshLambertMaterial({ color: '#777', transparent: true, depthWrite: false })); scene.add(m); smk.push(hid(m)); }
