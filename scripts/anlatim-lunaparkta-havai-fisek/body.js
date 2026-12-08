const GX = 24000, DSX = GX + 6000;
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const bM = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false });
const txtS = (g, W, H, bg, lines, col = '#fff') => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; const n = lines.length; lines.forEach(([s, sz], i) => { g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; while (sz > 8 && g.measureText(s).width > W * .92) { sz -= 2; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; } g.lineWidth = sz / 7; g.strokeStyle = 'rgba(0,0,0,.6)'; g.strokeText(s, W / 2, H * (i + .5) / n); g.fillStyle = col; g.fillText(s, W / 2, H * (i + .5) / n); }); };
// ===== KARAKTERLER =====
const jonny = makeChar({ skin: '#f2cba8', hair: '#e8c34a', shirt: '#2f5d9e', sleeve: '#f2cba8', pants: '#2f5d9e', shoe: '#5a3a20', eye: '#2a6bd0', bangs: true }); all.push(jonny);
{ block(jonny.head, C('#d63a3a'), .54, .14, .54, 0, .55, 0); block(jonny.head, C('#d63a3a'), .44, .04, .26, 0, .5, -.36); block(jonny.body, C('#1f3f70'), .52, .04, .27, 0, 1.25, 0); }
const wrn = new THREE.Group(); scene.add(hid(wrn)); block(wrn, C('#9a9a9a'), .06, .45, .04, 0, 0, 0); block(wrn, C('#9a9a9a'), .16, .08, .04, 0, .24, 0);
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
CAPS_PLACEHOLDER
const WHEEL = 3.1, JL = 5.3, CITY = 6.6, COAST = 10.0, CAP = 15.6, CANDY = 17.3, HAND = 18.7, TURN = 19.5, GULP = 21.6, RUMB = 23.1, BUMP = 25.9, LANE = 28.9, HIT = 30.2, FART = 31.57, ROCK = 33.6, LAUNCH = 37.1, FW = 38.8, LAND = 44.4, GOR = 45.6, JSAY = 48.6, ASH = 51.6, ENDC = 53.2;
const STAMPS2 = [[7.95, '📸 ŞEHİR', '#ffd84a'], [11.75, 'AAAAAA 😱', '#ff6b6b'], [CAP + .1, 'ŞAPKA GİTTİ 🧢💨', '#ff3b3b'], [HAND, 'KOCAMAN 🍭', '#ff8ac8'], [GULP + .3, 'HAM! 😋', '#ff8ac8'], [23.7, 'GURUL GURUL 🌀', '#9ccf5a'], [HIT + .02, 'BAM! 💥', '#ffd84a'], [FART + .3, 'pırt 💨', '#9ccf5a'], [ROCK + .05, '🚀🚀🚀', '#ff9f1a'], [36.1, 'STRIKE 🎳', '#ffd84a'], [42.45, '🎆🎆🎆', '#ff8ac8'], [LAND + .5, 'GÜM 💥', '#ffd84a'], [JSAY + .55, '🧢 GERİ GELDİ', '#ff3b3b']];
const NPK = [1.3, 2.3, 3.3, 4.3, 5.3];
const FWB = [[39.3, -6, 20, -20, '#ff3b3b', 6], [39.9, 12, 22, -24, '#ffd84a', 7], [40.5, 2, 25, -28, '#3bd1ff', 8], [41.1, -12, 18, -18, '#7dff5a', 6], [41.6, 18, 19, -20, '#ff8ac8', 7], [42.42, 0, 24, -22, '#ffd84a', 10], [42.45, -10, 21, -26, '#ff3b3b', 8], [42.5, 12, 23, -26, '#3bd1ff', 8], [43.1, 6, 26, -30, '#b06cff', 9], [43.7, -4, 22, -24, '#ff9f1a', 7],
  [ASH + .1, ACX - 3, 12, ACZ - 20, '#ffd84a', 7], [ASH + .5, ACX + 4, 14, ACZ - 22, '#ff3b3b', 7], [ASH + .9, ACX, 16, ACZ - 24, '#3bd1ff', 8], [ENDC - .2, ACX - 6, 15, ACZ - 22, '#ff8ac8', 7]];
const qX90 = new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), -Math.PI / 2), dmy = new THREE.Object3D(); dmy.rotation.order = 'YXZ';
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-4);
  if (CARD !== null) return renderCard(t);
  el.title.style.top = ''; el.small.style.top = ''; el.title.style.fontSize = ''; el.title.style.transform = ''; el.title.style.color = ''; el.small.style.fontSize = '';
  all.concat([usta]).forEach(c => { c.reset(); c.root.rotation.order = 'YXZ'; c.root.quaternion.identity(); c.root.scale.setScalar(c === osman ? 1.1 : c === usta ? 1.15 : c === hoca ? 1.13 : c === doc ? 1.05 : c === yusuf ? 1.08 : 1); c.head.rotation.set(0, 0, 0); c.root.visible = false; c.body.rotation.set(0, 0, 0); }); parts.forEach(m => m.visible = false);
  sen.body.children[0].scale.set(1, 1, 1);
  big.visible = false; heli.forEach(m => m.visible = false); heliStr.visible = false; pool.visible = false;
  G.forEach(g => g.visible = false); room.visible = false; gM.visible = false; gO.visible = false; G2.visible = false; G2.position.set(OX, 0, 0); bus.visible = false;
  drops.forEach(m => m.visible = false); splats2.forEach(m => m.visible = false); geyser.forEach(m => m.visible = false); pipeSegs.forEach(([m, j]) => { m.visible = false; j.visible = false; }); tipCap.visible = false; flood.visible = false; vPipe.forEach(m => m.visible = false); tramp.visible = false; clouds.forEach(m => m.visible = false);
  amb.visible = false; heliG.visible = false; rope.visible = false; kit.visible = false; simit.visible = false; tube.visible = false; ambGlow.intensity = 0; pink.intensity = 0; glow.visible = false; auraP.forEach(m => m.visible = false);
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false; shades.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.2) contrast(1.06)';
  const A = sen, J = jonny, U = usta; const f8 = Math.floor(t * 8);
  const O = osman, Y = yusuf; const sm = x => x * x * (3 - 2 * x);
  const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const seatIn = (c, obj, x, s, z) => { obj.updateMatrixWorld(true); obj.getWorldQuaternion(c.root.quaternion); c.root.position.copy(obj.localToWorld(V3(x, s - .8, z))); c.legL.rotation.x = c.legR.rotation.x = -Math.PI / 2; };
  lpG.visible = true; A.root.visible = J.root.visible = true;
  if (t < FW) lights('#8fd0ff', new THREE.Fog('#cfe8ff', 90, 340), .95, .85, W3(30, 40, 30), W3(0, 0, 0));
  else lights('#141a3a', new THREE.Fog('#141a3a', 90, 340), .62, .38, W3(-30, 40, 30), W3(0, 0, 0));
  capB.forEach(m => m.visible = !(t > CAP && t < JSAY + .5));
  // ===== dönme dolap =====
  const phi = t < WHEEL ? .1 * (t - WHEEL) : Math.PI * sm(seg(t, WHEEL, 7.4)) + .05 * Math.max(0, t - 7.4);
  whR.rotation.z = phi; gnd.forEach((g, i) => { const a = -Math.PI / 2 + phi + i * Math.PI / 4; g.visible = true; g.position.set(LPX + WHX + WR * Math.cos(a), WHY + WR * Math.sin(a), WHZ); g.rotation.z = .04 * Math.sin(t * 2 + i); });
  // ===== hız treni =====
  const cartPose = (tt, o) => { const e = Math.max(0, tt - COAST); const u = 3.44 + .8 * Math.min(e, 1.6) + 1.9 * Math.max(0, e - 1.6); const p = cP(u), d = cP(u + .02).sub(p); o.position.copy(p).add(V3(0, .12, 0)); o.rotation.set(-Math.atan2(d.y, Math.hypot(d.x, d.z)), Math.atan2(d.x, d.z), 0); return u; };
  cart.visible = true; cartPose(t < CANDY ? t : COAST, cart);
  // ===== karakterler =====
  A.face('happy'); J.face('happy'); const torso = A.body.children[0];
  let bell = eo(seg(t, GULP + .3, GULP + .7)) * (1 - seg(t, FART, FART + .6)); torso.scale.set(1 + .35 * bell, 1 + .05 * bell, 1 + 1.0 * bell);
  if (t < WHEEL) { const k = seg(t, 0, WHEEL); stand(A, LPX - .7, lerp(28, 21, k), Math.PI); stand(J, LPX + .7, lerp(28.4, 21.4, k), Math.PI); A.walk(t, 8, .6); J.walk(t + .2, 8, .6); A.head.rotation.y = -.5; J.head.rotation.y = -.6; }
  else if (t < COAST) { seatIn(A, gnd[0], -.45, -1.89, -.3); seatIn(J, gnd[0], .45, -1.89, -.3); talk(J, 5.4, 8.9);
    if (t > CITY) { J.armR.rotation.x = -1.7; J.armR.rotation.z = .2; A.face(t > 7.9 ? 'shock' : 'happy'); } else { A.head.rotation.y = .3 * Math.sin(t * 1.5); J.head.rotation.y = -.3; } }
  else if (t < CANDY) { seatIn(A, cart, -.38, .62, -.15); seatIn(J, cart, .38, .62, -.15);
    if (t > 11.6) { const sc = Math.floor(t * 6) % 2 ? 'shock' : 'scared'; A.face(sc); J.face(sc); A.armL.rotation.x = A.armR.rotation.x = -2.8; J.armL.rotation.x = J.armR.rotation.x = -2.8; A.armL.rotation.z = -.3; A.armR.rotation.z = .3; J.armL.rotation.z = -.3; J.armR.rotation.z = .3; }
    if (t > CAP && t < CAP + 1.2) { J.face('shock'); J.armR.rotation.x = -3.0; J.armL.rotation.x = -3.0; J.head.rotation.y = .5; } }
  else if (t < BUMP) { const tr = t < TURN; stand(A, LPX + 1.5, 8.6, tr ? Math.PI : 0); stand(J, LPX + 3.1, 8.7, tr ? Math.PI : -.5);
    Y.root.visible = true; stand(Y, LPX + 2.2, 4.9, 0); Y.face('happy'); talk(Y, 17.4, 18.6); Y.armR.rotation.x = t < TURN ? -1.4 : 0;
    cnd.visible = true; let cp, cs = .3 + 1.2 * eo(seg(t, 17.5, 18.6));
    if (t < HAND) cp = handPos(Y, true);
    else if (t < TURN) { A.armR.rotation.x = -1.4; cp = handPos(Y, true).lerp(handPos(A, true), eo(seg(t, HAND, HAND + .5))); if (t > HAND + .5) Y.armR.rotation.x = -.3; }
    else { A.armR.rotation.x = -1.0; A.armR.rotation.z = .25; cp = handPos(A, true); A.face(t > 20.2 ? 'sneaky' : 'happy'); J.face('shock'); J.head.rotation.y = -.5;
      if (t > GULP) { const k = clamp((t - GULP) / .3); const mo = A.headPos().sub(V3(0, .48, -.2)); cs = 1.5 * (1 - k); cp = cp.clone().lerp(mo.sub(V3(0, 1.45 * cs, 0)), eo(k)); A.face('talk'); if (k >= 1) cnd.visible = false; }
      if (t > GULP + .3) { A.face(t < RUMB ? 'happy' : 'scared'); A.armR.rotation.set(0, 0, 0); }
      if (t > RUMB) { torso.scale.x += .1 * Math.sin(t * 25); torso.scale.z += .14 * Math.sin(t * 31); A.armL.rotation.x = A.armR.rotation.x = -.55; A.armL.rotation.z = .35; A.armR.rotation.z = -.35; A.root.position.x += Math.sin(t * 40) * .02; J.face('shock'); J.head.rotation.y = -.8; } }
    cnd.position.copy(cp); cnd.scale.setScalar(Math.max(.001, cs)); cnd.rotation.set(0, 0, 0);
    if (t < TURN && t > 17.6) { A.head.rotation.x = -.15; } }
  // ===== çarpışan arabalar =====
  const setCar = (g, x, z, yaw, y = 0, rx = 0, rz = 0) => { g.visible = true; g.position.set(AX + x, y, AZ + z); g.rotation.set(rx, yaw, rz); };
  const E = th => [8 * Math.cos(th), -.5 + 5 * Math.sin(th), Math.atan2(8 * Math.sin(th), -5 * Math.cos(th))];
  const aP = tt => E(Math.PI / 2 - 1.6 * (tt - ROCK));
  const skyP = e => [4 + 14 * Math.sin(1.1 * e), 19 + 4 * Math.sin(2.2 * e)];
  let carA = null;
  if (t >= BUMP) {
    bcars.forEach((g, i) => { if (i < 2) return; const u = g.userData; const k = NPK[i - 2]; const hT = ROCK + k / 1.6; const th = Math.PI / 2 - k + .15 * Math.max(0, ROCK - t); const [x, z, yaw] = E(th);
      u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0); u.mo.scale.copy(u.ms);
      if (t < hT) { setCar(g, x, z, yaw); if (t > FART) { u.aL.rotation.x = -.5; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); } }
      else if (t < FW) { const e = t - hT; setCar(g, x + Math.cos(th) * 4 * e, z + Math.sin(th) * 3 * e, yaw + e * 3, 10 * e + 3 * e * e, -e * 5 * (i % 2 ? 1 : -1), e * 4); u.aL.rotation.x = u.aR.rotation.x = -2.9; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); } });
    // J arabası
    if (t < HIT) { const k = seg(t, LANE, HIT); const ax = lerp(-9, -.8, seg(t, BUMP, HIT)); setCar(bcars[1], ax - 2.3 - 3 * (1 - k) * (1 - k), 4.5, Math.PI / 2); }
    else setCar(bcars[1], -3.1 - .4 * eo(seg(t, HIT, HIT + .3)), 4.5, Math.PI / 2);
    // A arabası
    const cA = bcars[0];
    if (t < HIT) setCar(cA, lerp(-9, -.8, seg(t, BUMP, HIT)), 4.5, Math.PI / 2);
    else if (t < ROCK) { const k = eo(seg(t, HIT, HIT + .35)); setCar(cA, -.8 + .8 * k, 4.5, Math.PI / 2, 0, t < HIT + .4 ? -.15 * Math.sin(seg(t, HIT, HIT + .4) * Math.PI) : 0); if (t > 32.4) { const v = seg(t, 32.4, ROCK); cA.position.y = Math.abs(Math.sin(t * 40)) * .07 * v; cA.rotation.z = Math.sin(t * 33) * .04 * v; shk = Math.max(shk, .02 * v); } }
    else if (t < LAUNCH) { const [x, z, yaw] = aP(t); setCar(cA, x, z, yaw, 0, 0, -.12); shk = Math.max(shk, .03); }
    else if (t < FW) { const e = t - LAUNCH; const [x, z, yaw] = aP(LAUNCH); setCar(cA, x, z, yaw, 9 * e + 6 * e * e, -1.2 * eo(seg(e, 0, .4)), Math.sin(e * 8) * .2); }
    else if (t < LAND) { const e = t - FW; const [x, y] = skyP(e); const dx = 15.4 * Math.cos(1.1 * e), dy = 8.8 * Math.cos(2.2 * e); cA.visible = true; cA.position.set(LPX + x, y, -14); cA.rotation.set(-Math.atan2(dy, Math.abs(dx)), dx > 0 ? Math.PI / 2 : -Math.PI / 2, Math.sin(e * 3) * .3); carA = 'sky'; }
    else { const k = seg(t, LAND, LAND + .5); setCar(cA, 0, 0, 0, 25 * (1 - k) * (1 - k), 0, k < 1 ? 0 : .08); if (t > LAND + .5 && t < LAND + 1.0) shk = Math.max(shk, .12 * (1 - seg(t, LAND + .5, LAND + 1.0))); }
    if (t < HIT + .3 && t > HIT) shk = Math.max(shk, .08);
    seatIn(A, cA, 0, .82, -.25);
    if (t < FW || t > LAND) { if (t < LAND) seatIn(J, bcars[1], 0, .82, -.25); else { stand(J, AX + 2.3, AZ + .9, -1.2); } } else J.root.visible = false;
    // yüzler
    if (t < HIT) { A.face('happy'); J.face(t > LANE ? 'sneaky' : 'happy'); }
    else if (t < FART) { A.face('shock'); J.face('happy'); A.head.rotation.y = .6; }
    else if (t < ROCK) { A.face(t < 32.3 ? 'shock' : t < 32.9 ? 'sneaky' : 'scared'); J.face('shock'); }
    else if (t < FW) { A.face('shock'); A.armL.rotation.x = A.armR.rotation.x = -2.8; J.face('shock'); }
    else if (t < LAND) { A.face('happy'); A.armL.rotation.x = A.armR.rotation.x = -2.8; A.armL.rotation.z = -.4; A.armR.rotation.z = .4; }
    else if (t < GOR) { A.face('shock'); J.face('shock'); }
    else if (t < JSAY) { A.face('sneaky'); J.face('relaxed'); A.head.rotation.y = -.3; }
    else { talk(J, 48.7, 52.5); J.armR.rotation.x = -1.6; J.armR.rotation.z = .35; A.face('happy'); if (t > ASH) { shades.visible = true; A.armR.rotation.x = -2.7; } }
    // osuruk bulutu
    if (t > FART && t < FART + 2.2) { const src = cA.localToWorld(V3(0, .8, -1.2)); const ee = t - FART; fC.forEach((m, j) => { if (j > 22) return; const q = (ee * .8 + hash(j)) % 1; m.visible = true; m.position.copy(src).add(V3(-q * 1.8, q * 1.1, (hash(j * 3) - .5) * q * 1.2)); m.scale.setScalar(.1 + q * .35); m.material.opacity = .6 * (1 - q) * (1 - seg(ee, 1.6, 2.2)); }); }
    // roket alevi
    if (t > 33.0 && t < LAND) { const sz = t < ROCK ? seg(t, 33.0, ROCK) : 1.6; cA.updateMatrixWorld(true); flmB.forEach((m, i) => { const q = (t * 4 + hash(i)) % 1; m.visible = true; m.position.copy(cA.localToWorld(V3((hash(i * 3) - .5) * .7, .5 + (hash(i * 5) - .5) * .3, -1.2 - q * 1.6 * sz))); m.quaternion.copy(cA.quaternion).multiply(qX90); m.scale.setScalar((1 - q) * sz + .2); m.material.opacity = 1 - q; }); }
    // gökyüzünde yeşil iz
    if (carA === 'sky') { const e = t - FW; fC.forEach((m, j) => { const q = (e * 1.5 + hash(j)) % 1; const [x, y] = skyP(e - q * .9); m.visible = true; m.position.set(LPX + x + (hash(j * 3) - .5) * q, y + (hash(j * 5) - .5) * q, -14.5); m.scale.setScalar(.25 + q * .7); m.material.opacity = .55 * (1 - q); }); }
    // iniş dumanı
    if (t > LAND + .5) { const e = t - LAND - .5; smk.forEach((m, j) => { const q = (e * .35 + hash(j)) % 1; m.visible = true; m.position.set(AX + (hash(j * 3) - .5) * 1.5 + q * .5, .8 + q * 3.5, AZ - .6 + (hash(j * 7) - .5)); m.scale.setScalar(.2 + q * .6); m.material.opacity = .55 * (1 - q) * Math.min(1, e * 3); });
      if (e < .9) rings.forEach((r, i) => { const q = e / .9 + i * .1; if (q > 1) return; r.visible = true; r.material.color.set('#ffd84a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.set(AX, .3, AZ); r.scale.setScalar(.5 + q * 6); r.material.opacity = .8 * (1 - q); }); }
  } else { bcars.forEach(g => g.visible = false); }
  // ===== uçan şapka =====
  if (t > CAP && t < CANDY) { cartPose(CAP, dmy); dmy.updateMatrixWorld(true); const p0 = dmy.localToWorld(V3(.38, 1.85, -.15)); const fw = V3(0, 0, 1).applyQuaternion(dmy.quaternion); const e = t - CAP; capF.visible = true; capF.position.copy(p0).addScaledVector(fw, 7.5 * (1 - Math.exp(-2 * e))).add(V3(0, 2.5 * e, 0)); capF.rotation.set(e * 7, e * 5, e * 3); }
  if (t > JSAY && t < JSAY + .5) { const k = seg(t, JSAY, JSAY + .5); capF.visible = true; capF.position.copy(J.headPos()).add(V3(0, -.07 + 6 * (1 - k) * (1 - k), 0)); capF.rotation.set(0, J.root.rotation.y + (1 - k) * 9, 0); }
  // ===== görevli =====
  if (t > GOR) { O.root.visible = true; const k = seg(t, GOR, GOR + 1.0); stand(O, lerp(AX - 7, AX - 2.1, k), lerp(AZ + 3.2, AZ + 1.0, k), k < 1 ? Math.PI / 2 + .3 : Math.PI / 2 - .35); if (k < 1) O.walk(t, 9, .6);
    O.face('angry'); if (t > 46.5 && t < 48.3) { talk(O, 46.6, 48.1, 'angry'); O.armR.rotation.x = -1.5; O.armR.rotation.z = Math.sin(t * 10) * .25; O.armL.rotation.x = -.4; }
    if (t > ASH) O.face('shock'); }
  // ===== havai fişekler =====
  FWB.forEach(([t0, x, y, z, col, sz], b) => { const base = (b % 6) * 30; const e = t - t0; if (e < -.7 || e > 2.2) return; const c = W3(x, y, z);
    if (e < 0) { const s = fwP[base + 29]; s.visible = true; const k = 1 + e / .7; s.position.set(c.x, lerp(0, c.y, k), c.z); s.scale.setScalar(.6); s.material.color.set('#ffe9a0'); s.material.opacity = 1; return; }
    for (let j = 0; j < 28; j++) { const s = fwP[base + j]; const yy = 1 - 2 * (j + .5) / 28, rr = Math.sqrt(1 - yy * yy), ph = j * 2.39996; const r = sz * (1 - Math.pow(1 - Math.min(e / 1.2, 1), 3));
      s.visible = true; s.position.set(c.x + Math.cos(ph) * rr * r, c.y + yy * r - 1.2 * e * e, c.z + Math.sin(ph) * rr * r); s.scale.setScalar((sz / 7) * (1.4 * (1 - e / 2.4) + .3)); s.material.color.set(col); s.material.opacity = (1 - seg(e, 1.0, 2.1)) * (.75 + .25 * Math.sin(t * 40 + j)); } });
  // ===== kamera =====
  if (t < WHEEL) { cam.copy(W3(7, 2.4, 34)); look.copy(W3(-.5, 3.2, 19)); fov = 56; }
  else if (t < JL) { cam.copy(W3(WHX + 7, 3.2, 14)); look.copy(W3(WHX, 9.5, WHZ)); fov = 62; }
  else if (t < CITY) { const h = J.headPos(); cam.set(h.x - .5, h.y - .5, h.z + 1.6); look.set(h.x - .1, h.y - .45, h.z); fov = 50; }
  else if (t < COAST) { const g = gnd[0].position; cam.set(g.x + 1.7, g.y - 1.2, g.z - 1.1); look.set(g.x - 3, g.y - 9, g.z + 40); fov = 62; }
  else if (t < 11.6) { cam.copy(W3(CSX + 2, 4.5, CSZ + 16)); look.copy(W3(CSX, 3, CSZ)); fov = 62; }
  else if (t < 13.2 || (t > 15.3 && t < CANDY)) { cart.updateMatrixWorld(true); cam.copy(cart.localToWorld(V3(0, 1.7, 2.8))); look.copy(cart.localToWorld(V3(0, 1.1, -.2))); fov = 60; }
  else if (t < 15.3) { const p = cart.position; const out = p.clone().sub(W3(CSX, 0, CSZ)).setY(0).normalize(); cam.copy(p).addScaledVector(out, 6).add(V3(0, 2, 0)); look.copy(p).add(V3(0, .8, 0)); fov = 56; }
  else if (t < TURN) { cam.copy(W3(STL.x + 5.5, 2.4, 13.5)); look.copy(W3(STL.x, 1.6, 7.2)); fov = 56; }
  else if (t < RUMB) { const h = A.headPos(); cam.set(h.x + .4, h.y + .2, h.z + 3.6); look.set(h.x, h.y + .2, h.z); fov = 55; }
  else if (t < BUMP) { cam.copy(W3(2.4, 1.4, 12.8)); look.copy(W3(2.2, 1.2, 8.6)); fov = 55; }
  else if (t < LANE) { cam.copy(W3(ACX - 12, 7.5, ACZ + 15)); look.copy(W3(ACX, 0, ACZ)); fov = 60; }
  else if (t < 30.8) { cam.copy(W3(ACX - 2, 2.7, ACZ + 11.5)); look.copy(W3(ACX - 2, .9, ACZ + 4.5)); fov = 58; }
  else if (t < ROCK) { const h = A.headPos(); cam.set(h.x + 1.5, h.y - .1, h.z + 1.4); look.set(h.x - .4, h.y - .4, h.z); fov = 52; }
  else if (t < 34.3) { cam.copy(W3(ACX + 1, 1.6, ACZ + 13)); look.copy(bcars[0].position).add(V3(0, .8, 0)); fov = 60; }
  else if (t < LAUNCH) { cam.copy(W3(ACX - 12, 7.5, ACZ + 15)); look.copy(W3(ACX, 1.5, ACZ)); fov = 64; }
  else if (t < FW) { cam.copy(W3(ACX - 4, 1.6, ACZ + 14)); look.copy(bcars[0].position); fov = 64; }
  else if (t < LAND) { cam.copy(W3(0, 1.7, 14)); look.copy(W3(2, 16, -14)); fov = 64; }
  else if (t < GOR) { cam.copy(W3(ACX - 9, 6, ACZ + 14)); look.copy(W3(ACX, 1, ACZ)); fov = 58; }
  else if (t < JSAY) { cam.copy(W3(ACX - .3, 2.2, ACZ + 6.5)); look.copy(W3(ACX - .4, 1.3, ACZ)); fov = 56; }
  else if (t < ASH) { const h = J.headPos(); const f = V3(Math.sin(-1.2), 0, Math.cos(-1.2)); cam.copy(h).addScaledVector(f, 1.5).add(V3(0, -.05, 0)); look.copy(h).add(V3(0, -.3, 0)); fov = 50; }
  else { const h = A.headPos(); cam.set(h.x + .7, h.y - .2, h.z + 2.5); look.set(h.x, h.y + .1, h.z - 1); fov = 55; }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > ENDC) filt += ` brightness(${1 - .6 * seg(t, ENDC, ENDC + .4)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > ENDC ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /"/.test(cap) ? '#ff6b6b' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>LUNAPARKTA 🎡🎢'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'LUNAPARKTA OSURAN<br>ARKADAŞINA GÖNDER 🎡💨'); setHTML(el.small, 'şapka: geri geldi · arabalar: yörüngede · havai fişek: abdullah'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ffd84a'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > HIT && t < HIT + .15) { fl = Math.max(fl, .35); fcol = '#fff'; }
  if (t > ROCK && t < ROCK + .25) { fl = Math.max(fl, .4 * (1 - (t - ROCK) / .25)); fcol = '#ffb070'; }
  if (t > 42.42 && t < 42.6) { fl = Math.max(fl, .3); fcol = '#fff3c0'; }
  if (t > LAND + .5 && t < LAND + .65) { fl = Math.max(fl, .4); fcol = '#fff'; }
  if (t > 7.95 && t < 8.1) { fl = Math.max(fl, .6); fcol = '#fff'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
