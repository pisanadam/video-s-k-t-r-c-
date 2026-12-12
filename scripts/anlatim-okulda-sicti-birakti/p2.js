// ===== SINIF =====
const SNX = GX + 48000; const C3 = (x, y, z) => V3(SNX + x, y, z);
const clG = new THREE.Group(); clG.position.set(SNX, 0, 0); scene.add(hid(clG));
let clkH, door;
{ const WD = L(pixTex(16, 16, (g, w, h) => { g.fillStyle = '#b8864e'; g.fillRect(0, 0, w, h); g.fillStyle = '#a0743e'; for (let y = 0; y < 16; y += 4) g.fillRect(0, y, 16, 1); })); WD.map.wrapS = WD.map.wrapT = THREE.RepeatWrapping; WD.map.repeat.set(8, 8);
  const WL = C('#e8e0c8'), WL2 = C('#9fc4a8');
  block(clG, WD, 15, .2, 13.5, 0, -.1, .75); block(clG, WL, 15, 4.5, .3, 0, 2.25, -5.6); block(clG, WL, .3, 4.5, 13.5, -7.5, 2.25, .75); block(clG, WL, .3, 4.5, 13.5, 7.5, 2.25, .75);
  block(clG, WL2, 14.9, 1.1, .32, 0, .55, -5.58); block(clG, WL2, .32, 1.1, 13.4, -7.48, .55, .75); block(clG, WL2, .32, 1.1, 13.4, 7.48, .55, .75); block(clG, C('#f4f4f4'), 15, .2, 13.5, 0, 4.5, .75);
  for (let i = 0; i < 3; i++) { block(clG, new THREE.MeshBasicMaterial({ color: '#fffbe8' }), 2.4, .06, .4, -4 + i * 4, 4.37, .5); block(clG, new THREE.MeshBasicMaterial({ color: '#bfe6ff' }), .05, 1.8, 2.2, -7.33, 2.4, -3 + i * 3.5); }
  // tahta
  block(clG, C('#6b4423'), 6.4, 2.4, .1, 0, 2.2, -5.42); const bt = pixTex(320, 112, g => { g.fillStyle = '#24463a'; g.fillRect(0, 0, 320, 112); g.fillStyle = '#f4f4f4'; g.font = '900 44px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.fillText('SINAV 📝', 160, 50); g.font = '700 24px "DejaVu Sans",sans-serif'; g.fillText('SESSİZ OLUN! 🤫', 160, 92); }, true);
  plane(clG, new THREE.MeshBasicMaterial({ map: bt }), 6.1, 2.15, 0, 2.2, -5.36);
  block(clG, C('#8a5a2a'), 2.2, .9, 1.0, -4.5, .45, -4); block(clG, C('#6b4423'), 2.3, .08, 1.1, -4.5, .92, -4);
  // saat
  const ck = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .08, 20), C('#ffffff')); ck.rotation.x = Math.PI / 2; ck.position.set(4.5, 3.5, -5.4); clG.add(ck); clkH = block(clG, C('#111'), .04, .36, .02, 4.5, 3.5, -5.34); block(clG, C('#111'), .04, .25, .02, 4.5, 3.6, -5.34);
  // kapı
  block(clG, C('#4a2a14'), .1, 3.0, 1.8, 7.32, 1.5, -3.6); door = new THREE.Group(); door.position.set(7.3, 0, -4.5); clG.add(door); block(door, C('#8a5a2a'), .08, 2.8, 1.6, 0, 1.4, .8); block(door, C('#ffd84a'), .1, .1, .1, -.08, 1.4, 1.4); }
// sıralar (devrilebilir)
const DROWS = [-1.6, 1.0, 3.6], DCOLS = [-4.5, -1.5, 1.5, 4.5]; const deskG = [];
DROWS.forEach((z, r) => DCOLS.forEach((x, c) => { const g = new THREE.Group(); g.position.set(SNX + x, 0, z); scene.add(hid(g)); g.userData = { x, z, r, c };
  block(g, C('#c89a5a'), 2.4, .08, .8, 0, .78, -.55); block(g, C('#6b4423'), .08, .78, .7, -1.1, .39, -.55); block(g, C('#6b4423'), .08, .78, .7, 1.1, .39, -.55);
  [-.6, .6].forEach(dx => { block(g, C('#2e6b9e'), .6, .06, .55, dx, .45, 0); block(g, C('#2e6b9e'), .6, .6, .06, dx, .78, .28); block(g, C('#888'), .05, .45, .05, dx, .22, 0); block(g, new THREE.MeshBasicMaterial({ color: '#ffffff' }), .45, .01, .55, dx, .83, -.55); }); deskG.push(g); }));
// arka duvar tuğlaları
const bricks = []; { const WL3 = C('#e8e0c8'), WL4 = C('#9fc4a8'); for (let y = 0; y < 6; y++) for (let x = 0; x < 10; x++) { const m = block(scene, y < 2 && false ? WL4 : WL3, 1.5, .75, .3, 0, 0, 0); m.userData = { bx: -6.75 + x * 1.5, by: .375 + y * .75, hole: x >= 1 && x <= 3 && y <= 3 }; bricks.push(hid(m)); } }
// öğrenciler
const mkS = (shirt, skin, hair) => { const g = new THREE.Group(); scene.add(hid(g)); const sh = C(shirt);
  const lL = new THREE.Group(), lR = new THREE.Group(); lL.position.set(-.11, .5, 0); lR.position.set(.11, .5, 0); g.add(lL); g.add(lR); block(lL, C('#2c3e50'), .2, .5, .24, 0, -.25, 0); block(lR, C('#2c3e50'), .2, .5, .24, 0, -.25, 0);
  block(g, sh, .5, .6, .3, 0, .8, 0); const hd = new THREE.Group(); hd.position.y = 1.1; g.add(hd); block(hd, C(skin), .42, .42, .42, 0, .22, 0); block(hd, C(hair), .44, .12, .44, 0, .44, 0); block(hd, C('#111'), .06, .06, .02, -.1, .26, .22); block(hd, C('#111'), .06, .06, .02, .1, .26, .22);
  const mo = block(hd, C('#5a1a1a'), .14, .04, .02, 0, .12, .22);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, sh, .16, .55, .16, 0, -.25, 0); block(aR, sh, .16, .55, .16, 0, -.25, 0);
  g.userData = { aL, aR, lL, lR, hd, mo, ms: mo.scale.clone() }; return g; };
const SPOS = []; DROWS.forEach((z, r) => DCOLS.forEach((x, c) => [-.6, .6].forEach(dx => { if (r === 1 && (c === 1 || c === 2) && ((c === 1 && dx > 0) || (c === 2 && dx < 0))) return; if (c < 2 && r > 0) return; if (hash(x * 7 + z * 3 + dx) < .3) return; SPOS.push([x + dx, z]); })));
const stud = SPOS.map((p, i) => mkS(['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71', '#ff8ac8', '#e67e22', '#1abc9c'][i % 8], ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'][i % 4], ['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i % 4]));
// basur balonu + konfeti
const blon = hid(new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshLambertMaterial({ color: '#ff5a7a', emissive: '#3a0a10' }))); scene.add(blon);
const cnf = []; for (let i = 0; i < 50; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.12, .12, .03), new THREE.MeshBasicMaterial({ color: ['#ff5a7a', '#ffd84a', '#7dff5a', '#3bd1ff', '#ffffff'][i % 5], side: THREE.DoubleSide })); scene.add(m); cnf.push(hid(m)); }
// SOS cihazı
const sosT = pixTex(96, 48, g => { g.fillStyle = '#ffd84a'; g.fillRect(0, 0, 96, 48); g.fillStyle = '#b00000'; g.font = '900 34px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SOS', 48, 26); }, true);
const sos = new THREE.Group(); scene.add(hid(sos)); let sosBtn;
{ block(sos, C('#ffcc1a'), .3, .38, .1, 0, 0, 0); plane(sos, new THREE.MeshBasicMaterial({ map: sosT }), .24, .12, 0, .11, .051); sosBtn = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .05, 16), new THREE.MeshBasicMaterial({ color: '#c01010' })); sosBtn.rotation.x = Math.PI / 2; sosBtn.position.set(0, -.05, .07); sos.add(sosBtn); block(sos, C('#333'), .02, .14, .02, .1, .25, 0); }
// ambulans
const amb2 = new THREE.Group(); scene.add(hid(amb2)); const amL2 = [];
{ const W = C('#f8f8f8'), R = C('#e02020'); block(amb2, W, 2.4, 2.4, 5, 0, 1.6, 0); block(amb2, W, 2.3, 1.6, 1.4, 0, 1.2, -3.1); block(amb2, new THREE.MeshBasicMaterial({ color: '#9fdcff' }), 2.0, .7, .05, 0, 1.7, -3.82); block(amb2, R, 2.42, .3, 5.02, 0, 1.3, 0);
  plane(amb2, new THREE.MeshBasicMaterial({ map: pixTex(128, 32, g => { g.fillStyle = '#f8f8f8'; g.fillRect(0, 0, 128, 32); g.fillStyle = '#e02020'; g.font = '900 24px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('AMBULANS', 64, 17); }, true) }), 1.9, .45, 0, 1.0, -3.81);
  amL2.push(block(amb2, new THREE.MeshBasicMaterial({ color: '#ff2020' }), .4, .2, .4, -.6, 2.9, -1.8), block(amb2, new THREE.MeshBasicMaterial({ color: '#2060ff' }), .4, .2, .4, .6, 2.9, -1.8));
  [[-1.1, -2.6], [1.1, -2.6], [-1.1, 1.6], [1.1, 1.6]].forEach(([x, z]) => { const cy = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .3, 14), C('#151515')); cy.rotation.z = Math.PI / 2; cy.position.set(x, .42, z); amb2.add(cy); }); }
// sağlık ekibi
const pmd = [0, 1].map(i => mkS(i ? '#3fa79a' : '#f8f8f8', ['#c98e6a', '#f2cba8'][i], ['#111', '#6b3a1a'][i]));
const strch = new THREE.Group(); scene.add(hid(strch)); block(strch, C('#ff8a1a'), .7, .08, 2.0, 0, 0, 0); block(strch, C('#ddd'), .05, .05, 2.6, -.36, 0, 0); block(strch, C('#ddd'), .05, .05, 2.6, .36, 0, 0);
// müdür kravat + gözlük
const tie = hid(block(usta.body, C('#1b3f8a'), .09, .45, .02, 0, 1.25, .14)); const gls = new THREE.Group(); usta.head.add(gls); hid(gls); block(gls, C('#111'), .42, .05, .02, 0, .3, .26); block(gls, C('#111'), .14, .1, .02, -.11, .28, .265); block(gls, C('#111'), .14, .1, .02, .11, .28, .265);
// basur alarmları (önceki videodan)
const mkB = (col) => { const g = new THREE.Group(); hid(g); block(g, C('#333'), .22, .06, .22, 0, 0, 0); const d = new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .9 })); d.position.y = .03; g.add(d);
  const bm = new THREE.Mesh(new THREE.ConeGeometry(.5, 1.6, 12, 1, true), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .25, side: THREE.DoubleSide, depthWrite: false })); bm.rotation.z = Math.PI / 2; bm.position.set(.8, .1, 0); const piv = new THREE.Group(); piv.position.y = .1; g.add(piv); piv.add(bm); g.userData = { d, piv }; return g; };
const bcn1 = mkB('#ff2020'); sen.head.add(bcn1); bcn1.position.set(-.17, .52, 0);
const bcn2 = mkB('#2060ff'); sen.head.add(bcn2); bcn2.position.set(.17, .52, 0);
// ===== 5 senaryo dekorları =====
const prt = []; for (let i = 0; i < 46; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, depthWrite: false })); scene.add(m); prt.push(hid(m)); }
const pen = hid(new THREE.Group()); scene.add(pen); { block(pen, C('#ffd23a'), .07, .07, .92, 0, 0, -.04); block(pen, C('#f2c48a'), .05, .05, .06, 0, 0, .45); block(pen, C('#ff8ac8'), .072, .072, .06, 0, 0, -.5); }
const pep = hid(new THREE.Group()); scene.add(pep); { block(pep, C('#e01a1a'), .12, .3, .12, 0, 0, 0); block(pep, C('#2e8b2e'), .05, .1, .05, 0, .19, 0); }
const ext = hid(new THREE.Group()); scene.add(ext); { const cy = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .6, 12), C('#d01818')); ext.add(cy); block(ext, C('#222'), .1, .1, .12, 0, .34, 0); block(ext, C('#222'), .05, .05, .35, 0, .36, .2); }
const ndl = hid(new THREE.Group()); scene.add(ndl); { block(ndl, C('#cfd6dd'), .02, .02, .5, 0, 0, .25); block(ndl, C('#3b8bff'), .07, .07, .14, 0, 0, 0); }
const chr = new THREE.Group(); sen.root.add(chr); hid(chr); { block(chr, C('#2e6b9e'), .6, .06, .55, 0, .72, -.05); block(chr, C('#2e6b9e'), .6, .6, .06, 0, 1.05, -.33); block(chr, C('#888'), .05, .45, .05, 0, .47, -.05); }
const chrF = hid(new THREE.Group()); scene.add(chrF); { block(chrF, C('#2e6b9e'), .6, .06, .55, 0, 0, 0); block(chrF, C('#2e6b9e'), .6, .6, .06, 0, .33, -.28); block(chrF, C('#888'), .05, .45, .05, 0, -.25, 0); }
const aSeat = (() => { const g = deskG.find(d => d.userData.c === 1 && d.userData.r === 1); return g.children.filter(m => Math.abs(m.position.x - .6) < .01 && m.position.y < .8); })();
// ===== GARİP YERLER =====
const LQ = (i, x, y, z) => V3(SNX + x, y, z - 300 * i);
const mkSet = i => { const g = new THREE.Group(); g.position.copy(LQ(i, 0, 0, 0)); scene.add(hid(g)); return g; };
const lbl = (txt, w, h, bg, fg, font) => new THREE.MeshBasicMaterial({ map: pixTex(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 2); }, true) });
const fogS = new THREE.Fog('#cfeaff', 90, 320), fogF = new THREE.Fog('#dff2ff', 9, 34), fogU = new THREE.Fog('#0b3a5a', 3, 34), fogZ = new THREE.Fog('#cfeaff', 30, 120);
// 1 asansör
const elv = mkSet(1); const hatch = new THREE.Group();
{ const M = C('#aeb6bf'), M2 = C('#8c949c'), CE = C('#dfe3e6');
  block(elv, C('#4a4f55'), 2.6, .1, 2.6, 0, -.05, 0); block(elv, M, 2.6, 3.0, .1, 0, 1.5, -1.3); block(elv, M2, .1, 3.0, 2.6, -1.3, 1.5, 0); block(elv, M2, .1, 3.0, 2.6, 1.3, 1.5, 0);
  block(elv, CE, 2.6, .1, .9, 0, 3.0, -.85); block(elv, CE, 2.6, .1, .9, 0, 3.0, .85); block(elv, CE, .85, .1, .8, -.88, 3.0, 0); block(elv, CE, .85, .1, .8, .88, 3.0, 0);
  hatch.position.set(-.45, 2.98, 0); elv.add(hatch); block(hatch, C('#9aa1a8'), .9, .06, .8, .45, 0, 0);
  block(elv, C('#c9d0d6'), .62, 2.3, .04, -.32, 1.15, -1.24); block(elv, C('#c9d0d6'), .62, 2.3, .04, .32, 1.15, -1.24); block(elv, C('#333'), .02, 2.3, .05, 0, 1.15, -1.23);
  plane(elv, lbl('▲ 7', 128, 48, '#111', '#ff3a2a', '900 34px "DejaVu Sans",sans-serif'), .6, .22, 0, 2.6, -1.24);
  block(elv, C('#333'), .04, .7, .35, 1.24, 1.3, -.6); for (let k = 0; k < 6; k++) block(elv, new THREE.MeshBasicMaterial({ color: '#ffd84a' }), .03, .07, .07, 1.22, 1.5 - (k >> 1) * .18, -.68 + (k & 1) * .16);
  block(elv, new THREE.MeshBasicMaterial({ color: '#fffbe8' }), 1.0, .02, .4, 0, 2.94, -.85); block(elv, C('#e0c070'), 2.4, .05, .05, 0, .95, -1.2); }
const gmask = new THREE.Group(); doc.head.add(gmask); hid(gmask); block(gmask, C('#333'), .44, .24, .1, 0, .12, .28); block(gmask, C('#666'), .14, .14, .16, -.15, .05, .37); block(gmask, C('#666'), .14, .14, .16, .15, .05, .37); block(gmask, new THREE.MeshBasicMaterial({ color: '#9fdcff' }), .36, .12, .02, 0, .32, .27);
// 2 sıcak hava balonu
const bal = mkSet(2); const kaka = new THREE.Group(), cow = new THREE.Group(), pinM = new THREE.Group(), rope2 = hid(block(scene, C('#d8c8a0'), .04, 1, .04, 0, 0, 0)); const cloudsB = [];
{ const W = C('#8a5a2a'); block(bal, W, 1.9, .1, 1.9, 0, 0, 0); block(bal, W, 1.9, 1.0, .1, 0, .5, .95); block(bal, W, 1.9, 1.0, .1, 0, .5, -.95); block(bal, W, .1, 1.0, 1.9, .95, .5, 0); block(bal, W, .1, 1.0, 1.9, -.95, .5, 0);
  [[.9, .9], [-.9, .9], [.9, -.9], [-.9, -.9]].forEach(([x, z]) => block(bal, C('#5a3a1a'), .04, 2.6, .04, x, 2.3, z));
  const env = new THREE.Mesh(new THREE.SphereGeometry(3.2, 18, 12), new THREE.MeshLambertMaterial({ map: pixTex(16, 4, g => { for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? '#ff4a3a' : '#ffd84a'; g.fillRect(k, 0, 1, 4); } }) })); env.scale.y = 1.15; env.position.y = 6.9; bal.add(env);
  block(bal, C('#333'), .4, .3, .4, 0, 3.4, 0);
  for (let i = 0; i < 9; i++) { const c = block(bal, new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#556070' }), 3 + hash(i) * 4, 1 + hash(i * 3), 2 + hash(i * 5) * 2, (hash(i * 7) - .5) * 40, -6 + hash(i * 9) * 16, -14 - hash(i * 11) * 20); cloudsB.push(c); }
  block(bal, C('#5fae4a'), 260, 1, 260, 0, -60.5, 0); for (let i = 0; i < 8; i++) block(bal, C(i % 2 ? '#8bc34a' : '#c8b04a'), 12, .2, 40, -50 + i * 13, -59.95, -30);
  cow.position.set(0, -60, 0); bal.add(cow); const CW = L(pixTex(16, 8, g => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 16, 8); g.fillStyle = '#111'; [[2, 1, 3, 3], [8, 4, 4, 3], [12, 0, 2, 2]].forEach(r => g.fillRect(...r)); }));
  block(cow, CW, .9, .8, 1.7, 0, 1.15, 0); [[-.3, -.6], [.3, -.6], [-.3, .6], [.3, .6]].forEach(([x, z]) => block(cow, C('#f4f4f4'), .2, .75, .2, x, .38, z));
  block(cow, C('#ffffff'), .6, .6, .6, 0, 1.45, 1.05); block(cow, C('#ffb0b8'), .5, .26, .12, 0, 1.28, 1.38); block(cow, C('#111'), .08, .08, .02, -.15, 1.58, 1.36); block(cow, C('#111'), .08, .08, .02, .15, 1.58, 1.36);
  block(cow, C('#e8e0c8'), .08, .2, .08, -.22, 1.84, 1.0); block(cow, C('#e8e0c8'), .08, .2, .08, .22, 1.84, 1.0);
  scene.add(kaka); hid(kaka); [[.24, .16, 0], [.18, .14, .13], [.12, .12, .25]].forEach(([r, h, y]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r * .85, r, h, 12), C('#7a4a1e')); m.position.y = y; kaka.add(m); }); { const m = new THREE.Mesh(new THREE.ConeGeometry(.07, .14, 10), C('#7a4a1e')); m.position.y = .37; kaka.add(m); }
  doc.head.add(pinM); hid(pinM); block(pinM, C('#e8c070'), .06, .2, .05, 0, .18, .3); block(pinM, C('#ff5a7a'), .08, .05, .07, 0, .24, .3); }
// 3 dev buzdolabı
const frg = mkSet(3); const iceC = hid(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: '#a8ffd0', emissive: '#205a3a', transparent: true, opacity: .55, depthWrite: false }))); scene.add(iceC);
const pud2 = hid(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, .02, 24), new THREE.MeshBasicMaterial({ color: '#7fd0ff', transparent: true, opacity: .6 }))); scene.add(pud2);
const dryer = hid(new THREE.Group()); scene.add(dryer); block(dryer, C('#ff6fb5'), .18, .18, .38, 0, 0, 0); block(dryer, C('#333'), .12, .12, .14, 0, 0, .25); block(dryer, C('#ff6fb5'), .1, .3, .1, 0, -.2, -.08);
{ const WT = C('#eef6fb'), WT2 = C('#dfeaf2'); block(frg, new THREE.MeshLambertMaterial({ color: '#cfefff', transparent: true, opacity: .7 }), 7, .1, 5, 0, -.05, 0); block(frg, WT2, 7, .1, 5, 0, -2.5, 0);
  block(frg, WT, 7, 6, .1, 0, 1.5, -2.5); block(frg, WT2, .1, 6, 5, -3.5, 1.5, 0); block(frg, WT2, .1, 6, 5, 3.5, 1.5, 0); block(frg, WT, 7, .1, 5, 0, 4.5, 0);
  for (let k = 0; k < 6; k++) block(frg, C('#c8d6e0'), 6, .06, .06, 0, .5 + k * .6, -2.44);
  const egg = new THREE.Mesh(new THREE.SphereGeometry(.85, 16, 12), C('#f4e6c8')); egg.scale.set(1, 1.3, 1); egg.position.set(-2.2, 1.1, -1.2); frg.add(egg);
  block(frg, C('#ffffff'), 1.2, 2.6, 1.2, 2.3, 1.3, -1.3); plane(frg, lbl('SÜT 🐄', 128, 64, '#3b8bff', '#ffffff', '900 34px "DejaVu Sans",sans-serif'), 1.0, .5, 2.3, 1.6, -.69);
  block(frg, C('#ffd23a'), 1.4, .7, 1.0, -2.4, .35, .9); block(frg, C('#e05a3a'), .9, .3, .9, 2.4, .15, .9);
  block(frg, new THREE.MeshBasicMaterial({ color: '#ffffee' }), .5, .1, .3, 0, 4.42, -1.5); }
// 4 denizaltı (iç) + dış
const subI = mkSet(4); const subX = new THREE.Group(); scene.add(hid(subX)); const sea = hid(new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ color: '#3fa7e0', transparent: true, opacity: .75, side: THREE.DoubleSide }))); sea.rotation.x = -Math.PI / 2; scene.add(sea);
const sand = hid(block(scene, C('#d8c088'), 400, 1, 400, 0, 0, 0));
{ const G1 = C('#4d5a62'), G2 = C('#38434a'); block(subI, G2, 4.2, .1, 3.2, 0, -.05, 0); block(subI, G1, 4.2, 3, .1, 0, 1.5, -1.6); block(subI, G1, .1, 3, 3.2, -2.1, 1.5, 0); block(subI, G1, .1, 3, 3.2, 2.1, 1.5, 0); block(subI, G2, 4.2, .1, 3.2, 0, 3.0, 0);
  [-1.3, 0, 1.3].forEach(x => { const r = new THREE.Mesh(new THREE.TorusGeometry(.42, .08, 8, 20), C('#c8a040')); r.position.set(x, 1.7, -1.54); subI.add(r); const g = new THREE.Mesh(new THREE.CircleGeometry(.42, 20), new THREE.MeshBasicMaterial({ color: '#2a8ac0' })); g.position.set(x, 1.7, -1.55); subI.add(g); });
  [[-1.0, .4], [1.0, .6]].forEach(([z, r]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 4.2, 8), C('#a07040')); p.rotation.z = Math.PI / 2; p.position.set(0, 2.75, z); subI.add(p); });
  const per = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, 1.4, 8), C('#777')); per.position.set(1.4, 2.3, .4); subI.add(per); block(subI, C('#555'), .3, .2, .3, 1.4, 1.55, .4);
  block(subI, C('#2c3338'), 1.2, .9, .4, -1.5, .45, -1.3); for (let k = 0; k < 6; k++) block(subI, new THREE.MeshBasicMaterial({ color: ['#ff3030', '#30ff60', '#ffd84a'][k % 3] }), .1, .1, .02, -1.8 + (k % 3) * .3, .75 - (k > 2 ? .2 : 0), -1.09);
  const Y = C('#ffd23a'); const hull = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 5, 16), Y); hull.rotation.z = Math.PI / 2; subX.add(hull); [-2.5, 2.5].forEach(x => { const s = new THREE.Mesh(new THREE.SphereGeometry(1.2, 16, 12), Y); s.position.x = x; s.scale.x = .8; subX.add(s); });
  block(subX, Y, 1.4, 1.2, 1.0, .3, 1.5, 0); block(subX, C('#777'), .1, 1.0, .1, .6, 2.5, 0); block(subX, C('#333'), .1, .9, .9, -3.6, 0, 0);
  [-1.2, 0, 1.2].forEach(x => { const g = new THREE.Mesh(new THREE.CircleGeometry(.3, 16), new THREE.MeshBasicMaterial({ color: '#9fdcff' })); g.position.set(x, .2, 1.21); subX.add(g); }); }
// 5 hayvanat bahçesi
const zoo = mkSet(5); const bars2 = []; const ele = new THREE.Group(), eleT = [];
{ block(zoo, C('#6fbf4a'), 120, .2, 120, 0, -.1, 0); block(zoo, C('#c8a878'), 4, .05, 30, 1.2, .01, 16); block(zoo, C('#8a7a5a'), 8.4, .06, 8.4, 0, .02, 0);
  for (let k = 0; k < 7; k++) { const x = -30 + k * 10, z = -14 - hash(k) * 10; block(zoo, C('#6b4423'), .5, 2.4, .5, x, 1.2, z); block(zoo, C('#3f8f3a'), 2.6, 2.4, 2.6, x, 3.4, z); }
  const BM = C('#555c63'); for (let k = 0; k <= 16; k++) { const v = -4 + k * .5; [[v, -4], [-4, v], [4, v]].forEach(([x, z]) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 3.6, 6), BM); b.position.set(x, 1.8, z); zoo.add(b); });
    const b = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 3.6, 6), BM); scene.add(b); b.userData = { x: v }; bars2.push(hid(b)); }
  block(zoo, BM, 8.1, .12, .12, 0, 3.6, -4); block(zoo, BM, .12, .12, 8.1, -4, 3.6, 0); block(zoo, BM, .12, .12, 8.1, 4, 3.6, 0);
  block(zoo, C('#6b4423'), .1, 1.6, .1, -5.2, .8, 4.4); plane(zoo, lbl('FİL 🐘', 160, 64, '#f4e0b0', '#5a3a1a', '900 38px "DejaVu Sans",sans-serif'), 1.4, .56, -5.2, 1.9, 4.46);
  zoo.add(ele); const E = C('#8e9499'); block(ele, E, 2.0, 1.7, 3.0, 0, 2.05, 0); [[-.6, -1.0], [.6, -1.0], [-.6, 1.0], [.6, 1.0]].forEach(([x, z]) => block(ele, E, .55, 1.25, .55, x, .62, z));
  const hd = new THREE.Group(); hd.position.set(0, 2.4, 1.6); ele.add(hd); block(hd, E, 1.3, 1.2, 1.0, 0, 0, .3); block(hd, C('#7d8388'), .12, 1.2, .9, -.75, 0, .1).rotation.y = -.4; block(hd, C('#7d8388'), .12, 1.2, .9, .75, 0, .1).rotation.y = .4;
  block(hd, C('#111'), .12, .12, .02, -.35, .2, .81); block(hd, C('#111'), .12, .12, .02, .35, .2, .81); block(hd, C('#fffbe8'), .08, .08, .5, -.4, -.4, .9); block(hd, C('#fffbe8'), .08, .08, .5, .4, -.4, .9);
  let par = hd, y0 = -.4, z0 = .7; for (let k = 0; k < 4; k++) { const s = new THREE.Group(); s.position.set(0, y0, z0); par.add(s); block(s, E, .32 - k * .04, .45, .32 - k * .04, 0, -.22, 0); eleT.push(s); par = s; y0 = -.45; z0 = 0; }
  ele.userData.hd = hd; }
// ===== VOLEYBOL HABER SETLERİ =====
const F1 = '900 40px "DejaVu Sans",sans-serif';
// 6 stüdyo
const stu = mkSet(6); const bnrA = [], tvS = [];
{ block(stu, C('#0d1f44'), 30, .1, 20, 0, -.05, 0); block(stu, C('#132a5c'), 30, 9, .1, 0, 4.5, -4);
  for (let k = 0; k < 7; k++) block(stu, new THREE.MeshBasicMaterial({ color: k % 2 ? '#1e4fb0' : '#2a6ad8' }), .25, 9, .05, -9 + k * 3, 4.5, -3.9);
  const scr = plane(stu, lbl('🏐 SON DAKİKA 🏐', 512, 256, '#c0001a', '#ffffff', '900 54px "DejaVu Sans",sans-serif'), 5.2, 2.6, 0, 3.4, -3.85);
  const scr2 = plane(stu, lbl('🏐 GERİ DÖNDÜ! 🏐', 512, 256, '#0a7a2a', '#ffffff', '900 54px "DejaVu Sans",sans-serif'), 5.2, 2.6, 0, 3.4, -3.84); tvS.push(scr, scr2);
  block(stu, C('#e8eef8'), 3.6, 1.0, 1.1, 0, .5, .3); block(stu, C('#1e4fb0'), 3.8, .08, 1.3, 0, 1.04, .3);
  plane(stu, lbl('ABD HABER 📺', 512, 128, '#1e4fb0', '#ffffff', F1), 3.4, .5, 0, .55, .86);
  bnrA.push(plane(stu, lbl('SON DAKİKA: VOLEYBOLCUNUN BASURU PATLADI!', 1024, 96, '#d0001a', '#ffffff', '900 46px "DejaVu Sans",sans-serif'), 4.6, .43, 0, -.05, 1.6));
  bnrA.push(plane(stu, lbl('SON DAKİKA: ABDULLAH 11 AY SONRA SAHALARDA!', 1024, 96, '#0a8a2a', '#ffffff', '900 44px "DejaVu Sans",sans-serif'), 4.6, .43, 0, -.05, 1.6));
  block(stu, C('#222'), .05, .25, .05, .4, 1.2, .6); block(stu, C('#111'), .09, .1, .09, .4, 1.36, .6); }
// 7 spor salonu
const gym = mkSet(7); const netA = new THREE.Group(), netB = new THREE.Group(); const vball = new THREE.Group(); scene.add(hid(vball));
{ block(gym, C('#d89a52'), 40, .1, 40, 0, -.05, 0); const W = C('#e6e2d8'); block(gym, W, 40, 12, .2, 0, 6, -17); block(gym, W, 40, 12, .2, 0, 6, 17); block(gym, W, .2, 12, 40, -16, 6, 0); block(gym, W, .2, 12, 40, 16, 6, 0);
  block(gym, C('#cfcac0'), 40, .2, 40, 0, 10.1, 0); for (let k = 0; k < 5; k++) for (let j = 0; j < 3; j++) block(gym, new THREE.MeshBasicMaterial({ color: '#fffbe0' }), 1.6, .1, .5, -8 + k * 4, 9.98, -8 + j * 8);
  for (let k = 0; k < 6; k++) block(gym, C('#c8873e'), 40, .02, .05, 0, .005, -15 + k * 6);
  block(gym, C('#2f7fd8'), 9, .02, 18, 0, .01, 0); const LN = C('#ffffff'); [[9.1, .06, 0, -9], [9.1, .06, 0, 9], [9.1, .06, 0, -3], [9.1, .06, 0, 3], [9.1, .06, 0, 0]].forEach(([w, d, x, z]) => block(gym, LN, w, .03, d, x, .015, z)); [-4.5, 4.5].forEach(x => block(gym, LN, .06, .03, 18, x, .015, 0));
  [-5.2, 5.2].forEach(x => block(gym, C('#666'), .14, 2.6, .14, x, 1.3, 0));
  const nT = pixTex(64, 16, g => { g.clearRect(0, 0, 64, 16); g.fillStyle = '#111'; for (let k = 0; k < 64; k += 4) g.fillRect(k, 0, 1, 16); for (let k = 0; k < 16; k += 4) g.fillRect(0, k, 64, 1); g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 2); });
  const nM = new THREE.MeshBasicMaterial({ map: nT, transparent: true, side: THREE.DoubleSide, alphaTest: .3 });
  netA.position.set(-5.2, 2.45, 0); netB.position.set(5.2, 2.45, 0); gym.add(netA); gym.add(netB); const pa = plane(netA, nM, 5.2, 1, 2.6, -.5, 0); const pb = plane(netB, nM, 5.2, 1, -2.6, -.5, 0);
  for (let s = 0; s < 6; s++) block(gym, C(s % 2 ? '#2a5ad0' : '#3a6ae0'), 1.2, (s + 1) * .6, 30, -7.6 - s * 1.2, (s + 1) * .3, 0);
  plane(gym, lbl('EV 24  -  23 RAKİP', 512, 128, '#111', '#ffd84a', '900 56px "DejaVu Sans",sans-serif'), 6, 1.5, 0, 7, -16.85);
  plane(gym, lbl('🏐 ABDULLAH ARENA 🏐', 1024, 128, '#d0001a', '#ffffff', '900 64px "DejaVu Sans",sans-serif'), 12, 1.5, 0, 7, 16.85, Math.PI);
  const VT = L(pixTex(16, 16, g => { g.fillStyle = '#ffd23a'; g.fillRect(0, 0, 16, 16); g.fillStyle = '#2a5ad0'; g.fillRect(0, 5, 16, 3); g.fillStyle = '#fff'; g.fillRect(0, 11, 16, 3); }));
  const b = new THREE.Mesh(new THREE.SphereGeometry(.2, 14, 10), VT); vball.add(b); }
// 8 hastane önü
const hos = mkSet(8); const sign11 = new THREE.Group(); scene.add(hid(sign11)); const bnrF = new THREE.Group(); scene.add(hid(bnrF));
{ block(hos, C('#7fbf4a'), 200, .1, 200, 0, -.05, 0); block(hos, C('#b8b8b8'), 30, .06, 10, 0, .01, 1); block(hos, C('#f2f2ee'), 22, 12, 6, 0, 6, -7);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) block(hos, C('#7fc8ff'), 1.4, 1.6, .05, -9 + k * 3, 5 + r * 2.6, -3.98);
  plane(hos, lbl('HASTANE', 512, 128, '#ffffff', '#d0001a', '900 80px "DejaVu Sans",sans-serif'), 6, 1.5, 0, 11, -3.94);
  block(hos, C('#d0001a'), 1.6, .5, .1, 0, 3, -3.93); block(hos, C('#d0001a'), .5, 1.6, .1, 0, 3, -3.93); block(hos, C('#4a6a8a'), 3, 2.6, .1, 0, 1.3, -3.95);
  block(hos, C('#5a3a1a'), 1.0, 1.1, .6, 0, .55, -1.2); block(hos, C('#1e4fb0'), 1.02, .3, .62, 0, .9, -1.2); [-.2, 0, .2].forEach((x, i) => { block(hos, C(['#d0001a', '#111', '#1e4fb0'][i]), .08, .28, .08, x, 1.25, -.95).rotation.x = .4; });
  plane(sign11, lbl('11 AY', 256, 128, '#ffffff', '#d0001a', '900 90px "DejaVu Sans",sans-serif'), .9, .45, 0, 0, 0); block(sign11, C('#8a5a2a'), .05, .5, .03, 0, -.45, -.02);
  plane(bnrF, lbl('ABDULLAH DAYAN 💪', 512, 96, '#ffd84a', '#d0001a', '900 54px "DejaVu Sans",sans-serif'), 3.4, .64, 0, 0, 0);
  for (let k = 0; k < 9; k++) { block(hos, C('#2f6f2a'), .4, 2, .4, -14 + k * 3.4, 1, 6 + hash(k) * 6); block(hos, C('#3f9a3a'), 1.8, 1.8, 1.8, -14 + k * 3.4, 2.6, 6 + hash(k) * 6); } }
// 9 ev
const hom = mkSet(9); const calM = []; let calP; const brd = hid(block(sen.head, C('#3a2410'), .44, .16, .1, 0, .06, .27));
{ block(hom, C('#9a6a3a'), 14, .1, 12, 0, -.05, 0); block(hom, C('#f0d8a8'), 14, 5, .1, 0, 2.5, 5); block(hom, C('#e8cc98'), .1, 5, 12, -5, 2.5, 0); block(hom, C('#e8cc98'), .1, 5, 12, 5, 2.5, 0);
  block(hom, C('#c84a4a'), 4, .02, 3, 0, .01, 1.5); block(hom, C('#5a3a1a'), 2.4, .7, .7, 0, .35, 4.4); block(hom, C('#111'), 2.6, 1.5, .12, 0, 1.5, 4.5);
  const TT = pixTex(64, 36, g => { g.fillStyle = '#2f7fd8'; g.fillRect(0, 0, 64, 36); g.fillStyle = '#d89a52'; g.fillRect(0, 26, 64, 10); g.fillStyle = '#fff'; g.fillRect(31, 12, 2, 18); g.fillRect(8, 16, 48, 1); g.fillStyle = '#ffd23a'; g.fillRect(40, 8, 4, 4); g.fillStyle = '#d0001a'; g.fillRect(2, 2, 14, 5); });
  plane(hom, new THREE.MeshBasicMaterial({ map: TT }), 2.4, 1.3, 0, 1.5, 4.43, Math.PI);
  for (let k = 1; k <= 11; k++) calM.push(lbl(k + '. AY', 256, 256, '#ffffff', '#d0001a', '900 80px "DejaVu Sans",sans-serif'));
  calP = plane(hom, calM[0], .9, .9, 2.4, 2.4, 4.93, Math.PI); block(hom, C('#d0001a'), .9, .18, .03, 2.4, 2.92, 4.94);
  block(hom, C('#6b4a2a'), 1.4, 1.8, .3, -3.5, .9, 4.8); block(hom, C('#3f9a3a'), .5, .7, .5, 3.8, .35, 4.2); }
const fan2 = []; for (let i = 0; i < 24; i++) fan2.push(mkS(['#d0001a', '#ffd23a', '#2a5ad0', '#ffffff', '#ff8ac8', '#2ecc71'][i % 6], ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'][(i * 3) % 4], ['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][(i * 5) % 4]));
const pl = []; for (let i = 0; i < 6; i++) pl.push(mkS(i < 2 ? '#d0001a' : '#1a1a1a', ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'][i % 4], ['#2a1a0e', '#111', '#6b3a1a'][i % 3]));
// ===== GÜNLÜK HAYAT =====
const tint = (g, col, k) => g.traverse(m => { if (!m.isMesh) return; if (!m.userData.oc) m.userData.oc = m.material.color.clone(); m.material.color.copy(m.userData.oc).lerp(col, k); });
const GRN = new THREE.Color('#5aff3a'), BLK = new THREE.Color('#2a1a08'), BRN = new THREE.Color('#5a4020');
// 1 sınıf penceresi (dış)
{ const FR = C('#6b4423'); block(clG, new THREE.MeshBasicMaterial({ color: '#2a2f38' }), .02, 1.9, 2.2, -7.67, 1.95, .5);
  block(clG, FR, .14, .14, 2.5, -7.72, 2.95, .5); block(clG, FR, .14, .14, 2.5, -7.72, .95, .5); block(clG, FR, .14, 2.1, .14, -7.72, 1.95, -.7); block(clG, FR, .14, 2.1, .14, -7.72, 1.95, 1.7);
  block(clG, C('#6fbf4a'), 30, .1, 40, -23, -.1, .75); for (let k = 0; k < 5; k++) { block(clG, C('#6b4423'), .5, 2.4, .5, -14 - hash(k) * 8, 1.2, -10 + k * 5); block(clG, C('#3f8f3a'), 2.4, 2.4, 2.4, -14 - hash(k) * 8, 3.2, -10 + k * 5); } }
const ppr = new THREE.Group(); scene.add(hid(ppr)); block(ppr, C('#ffffff'), .35, .12, .45, 0, 0, 0);
// 2 asansör: kapı açıklığı + koridor
const eD = elv.children.filter(m => Math.abs(m.position.z + 1.24) < .001 && Math.abs(Math.abs(m.position.x) - .32) < .001 && m.scale.y > 2);
{ const bw = elv.children.find(m => Math.abs(m.position.z + 1.3) < .001 && m.scale.x > 2.5); bw.visible = false; const M = C('#aeb6bf');
  block(elv, M, .65, 3.0, .1, -.975, 1.5, -1.3); block(elv, M, .65, 3.0, .1, .975, 1.5, -1.3); block(elv, M, 1.3, .7, .1, 0, 2.65, -1.3);
  const HW = C('#e8dcc8'); block(elv, C('#b89a72'), 10, .1, 8, 0, -.05, -5.45); block(elv, HW, 4.35, 3.4, .1, -2.825, 1.7, -1.4); block(elv, HW, 4.35, 3.4, .1, 2.825, 1.7, -1.4); block(elv, HW, 1.3, 1.1, .1, 0, 2.85, -1.4);
  block(elv, HW, 10, 3.4, .1, 0, 1.7, -9.4); block(elv, HW, .1, 3.4, 8, -5, 1.7, -5.4); block(elv, HW, .1, 3.4, 8, 5, 1.7, -5.4); block(elv, C('#f4f0e8'), 10, .1, 8, 0, 3.4, -5.4);
  block(elv, C('#888'), 1.5, 2.45, .05, 0, 1.22, -1.46); plane(elv, lbl('7. KAT', 256, 96, '#2a3a5a', '#ffffff', '900 60px "DejaVu Sans",sans-serif'), 1.0, .38, 0, 2.75, -1.46, Math.PI);
  block(elv, C('#6b4a2a'), .5, .6, .5, 3.6, .3, -2.4); block(elv, C('#3f9a3a'), .8, 1.0, .8, 3.6, 1.1, -2.4); block(elv, new THREE.MeshBasicMaterial({ color: '#fffbe8' }), 1.4, .04, .5, 0, 3.36, -4); }
const elP = []; for (let i = 0; i < 4; i++) elP.push(mkS(['#e74c3c', '#3498db', '#f1c40f', '#9b59b6'][i], ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'][i], ['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i]));
// 3 market
const mkt = mkSet(10); const bans = [];
{ block(mkt, L(pixTex(8, 8, g => { for (let k = 0; k < 64; k++) { g.fillStyle = (k + (k >> 3)) % 2 ? '#f0f0f0' : '#d8dde2'; g.fillRect(k % 8, k >> 3, 1, 1); } })), 24, .1, 20, 0, -.05, 0);
  const WW = C('#f4f6f8'); block(mkt, WW, 24, 5, .1, 0, 2.5, -8); block(mkt, WW, .1, 5, 20, -12, 2.5, 0); block(mkt, WW, .1, 5, 20, 12, 2.5, 0); block(mkt, C('#ffffff'), 24, .1, 20, 0, 5, 0);
  plane(mkt, lbl('🛒 MARKET 🛒', 512, 128, '#e03a2a', '#ffffff', '900 64px "DejaVu Sans",sans-serif'), 5, 1.25, 0, 4.0, -7.9);
  for (let r = 0; r < 3; r++) { const x = -7 + r * 3.2; block(mkt, C('#c8ccd0'), 1.0, 2.2, 7, x, 1.1, -3.5); for (let s = 0; s < 4; s++) for (let k = 0; k < 10; k++) block(mkt, C(['#e74c3c', '#3498db', '#f1c40f', '#2ecc71', '#ff8ac8', '#e67e22'][(r + s + k) % 6]), 1.1, .35, .5, x, .35 + s * .5, -6.6 + k * .7); }
  block(mkt, C('#8a5a2a'), 3.6, .9, 1.2, 3.5, .45, 1.0); block(mkt, C('#222'), 3.0, .06, .9, 3.2, .93, 1.0); block(mkt, C('#ddd'), .8, .5, .6, 4.9, 1.2, 1.0); block(mkt, C('#111'), .6, .35, .05, 4.9, 1.5, .72);
  block(mkt, C('#a07040'), 1.6, .6, 1.2, 6.2, .3, 3.4); for (let k = 0; k < 14; k++) { const g = new THREE.Group(); g.position.set(5.6 + (k % 5) * .3, .7 + Math.floor(k / 5) * .14, 2.95 + hash(k) * .9); g.rotation.y = hash(k * 3) * 3; mkt.add(g);
    for (let j = 0; j < 4; j++) { const b = block(g, C('#ffd23a'), .07, .07, .32, j * .08 - .12, 0, 0); b.rotation.x = .3; } bans.push(g); }
  plane(mkt, lbl('MUZ 🍌', 128, 64, '#ffffff', '#c08000', '900 34px "DejaVu Sans",sans-serif'), .7, .35, 6.2, .9, 4.02);
  for (let k = 0; k < 6; k++) block(mkt, C(['#ff8a3a', '#ffd23a', '#7dff5a', '#3bd1ff'][k % 4]), .25, .2, .25, 2.3 + k * .35, 1.06, 1.0); }
// 4 akşam yemeği (ev setine masa)
const tblG = new THREE.Group(); hom.add(tblG); const flw = []; const cat2 = new THREE.Group(); scene.add(hid(cat2)); const mom = mkS('#ff8ac8', '#f2cba8', '#6b3a1a');
{ block(tblG, C('#8a5a2a'), 2.6, .1, 1.3, 0, .8, 1.6); [[-1.2, 1.05], [1.2, 1.05], [-1.2, 2.15], [1.2, 2.15]].forEach(([x, z]) => block(tblG, C('#6b4423'), .1, .8, .1, x, .4, z));
  block(tblG, C('#ffffff'), 2.5, .02, 1.2, 0, .86, 1.6);
  [[-.7, 1.05], [0, 1.05], [.7, 2.15]].forEach(([x, z]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.22, .18, .05, 16), C('#f4f4f4')); p.position.set(x, .9, z); tblG.add(p); for (let k = 0; k < 6; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), C('#a8642a')); b.position.set(x + (hash(k + x * 9) - .5) * .2, .94, z + (hash(k * 3 + x) - .5) * .2); tblG.add(b); } });
  const vs = new THREE.Mesh(new THREE.CylinderGeometry(.1, .14, .35, 12), C('#3b8bff')); vs.position.set(.2, 1.05, 1.6); tblG.add(vs);
  for (let k = 0; k < 3; k++) { const s = new THREE.Group(); s.position.set(.2 + (k - 1) * .06, 1.2, 1.6); s.rotation.z = (k - 1) * .3; tblG.add(s); block(s, C('#2f8f2a'), .03, .45, .03, 0, .22, 0); const hd = block(s, C(['#ff3a5a', '#ffd23a', '#ff8ac8'][k]), .16, .16, .16, 0, .48, 0); flw.push([s, hd]); }
  const ch = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; tblG.add(g); block(g, C('#6b4423'), .6, .06, .55, 0, .5, 0); block(g, C('#6b4423'), .6, .7, .06, 0, .85, -.28); [[-.25, -.22], [.25, -.22], [-.25, .22], [.25, .22]].forEach(([a, b]) => block(g, C('#5a3a1a'), .05, .5, .05, a, .25, b)); };
  ch(0, .55, 0); ch(-.7, .55, 0); block(hom, C('#4a2a14'), .1, 2.4, 1.2, -4.94, 1.2, -1);
  block(mom.userData.hd, C('#6b3a1a'), .46, .5, .12, 0, .05, -.2); block(mom, C('#ffffff'), .42, .5, .05, 0, .72, .16);
  const O = C('#ff8a2a'); block(cat2, O, .25, .22, .55, 0, .25, 0); block(cat2, O, .24, .22, .22, 0, .4, .32); block(cat2, O, .06, .1, .04, -.08, .55, .32); block(cat2, O, .06, .1, .04, .08, .55, .32); block(cat2, O, .05, .05, .4, 0, .4, -.42).rotation.x = -.7;
  [[-.09, .2], [.09, .2], [-.09, -.2], [.09, -.2]].forEach(([x, z]) => block(cat2, O, .06, .16, .06, x, .08, z)); block(cat2, C('#111'), .04, .04, .02, -.06, .44, .44); block(cat2, C('#111'), .04, .04, .02, .06, .44, .44); }
// 5 sinema
const cin = mkSet(11); const scrG2 = new THREE.Group(); cin.add(scrG2); const pop2 = new THREE.Group(); scene.add(hid(pop2));
{ block(cin, C('#2a1a20'), 20, .1, 22, 0, -.05, 0); const WD = C('#3a1a24'); block(cin, WD, 20, 7, .1, 0, 3.5, -9); block(cin, WD, .1, 7, 22, -10, 3.5, 0); block(cin, WD, .1, 7, 22, 10, 3.5, 0); block(cin, WD, 20, 7, .1, 0, 3.5, 11); block(cin, C('#1a0a10'), 20, .1, 22, 0, 7, 0);
  scrG2.position.set(0, 0, -8.6); const MT = pixTex(160, 72, g => { const gr = g.createLinearGradient(0, 0, 0, 72); gr.addColorStop(0, '#ff9a4a'); gr.addColorStop(.6, '#ffd8a0'); gr.addColorStop(1, '#3a6a9a'); g.fillStyle = gr; g.fillRect(0, 0, 160, 72); g.fillStyle = '#fff4b0'; g.beginPath(); g.arc(80, 44, 14, 0, 7); g.fill(); g.fillStyle = '#2a3a5a'; g.fillRect(0, 50, 160, 22); g.fillStyle = '#1a1a2a'; g.fillRect(40, 38, 6, 14); g.fillRect(110, 38, 6, 14); }, true);
  plane(scrG2, new THREE.MeshBasicMaterial({ map: MT }), 11, 5, 0, 3.6, 0); const CU = C('#b0102a'); block(scrG2, CU, 1.6, 6.6, .2, -6.3, 3.4, .1); block(scrG2, CU, 1.6, 6.6, .2, 6.3, 3.4, .1); block(scrG2, CU, 14.2, 1.0, .25, 0, 6.5, .12);
  for (let r = 0; r < 6; r++) { const y = r * .3; block(cin, C('#3a2a30'), 20, y + .02, 1.6, 0, y / 2, -1.6 + r * 1.6); for (let k = 0; k < 10; k++) { const x = -7.2 + k * 1.6 - (k > 4 ? -0.8 : 0); block(cin, C('#a0102a'), .9, .5, .7, x, y + .25, -1.4 + r * 1.6); block(cin, C('#a0102a'), .9, .8, .15, x, y + .65, -1.0 + r * 1.6); } }
  const pb = new THREE.Mesh(new THREE.CylinderGeometry(.13, .1, .3, 12), L(pixTex(8, 4, g => { for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#ff2a2a' : '#ffffff'; g.fillRect(k, 0, 1, 4); } }))); pop2.add(pb); for (let k = 0; k < 8; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.05, 6, 5), C('#fff6c8')); s.position.set((hash(k) - .5) * .18, .17, (hash(k * 3) - .5) * .18); pop2.add(s); } }
// ===== OKULDA SIÇTI =====
// basket potası (spor salonu)
const hoop = new THREE.Group(); gym.add(hoop); hoop.position.set(0, 0, -12.6);
{ block(hoop, C('#555'), .18, 3.6, .18, 0, 1.8, -.6); block(hoop, C('#555'), .12, .12, .7, 0, 3.5, -.3); block(hoop, C('#ffffff'), 1.8, 1.1, .06, 0, 3.55, 0); block(hoop, C('#d0001a'), .6, .45, .07, 0, 3.4, .01);
  const r = new THREE.Mesh(new THREE.TorusGeometry(.24, .025, 6, 20), C('#ff6a1a')); r.rotation.x = Math.PI / 2; r.position.set(0, 3.05, .3); hoop.add(r);
  const nt = new THREE.Mesh(new THREE.CylinderGeometry(.24, .15, .4, 12, 1, true), new THREE.MeshBasicMaterial({ color: '#ffffff', wireframe: true })); nt.position.set(0, 2.85, .3); hoop.add(nt); }
// 12 kantin
const kan = mkSet(12); const tray2 = new THREE.Group(); scene.add(hid(tray2)); const tst = []; for (let i = 0; i < 6; i++) { const g = new THREE.Group(); scene.add(hid(g)); block(g, C('#d8a050'), .3, .05, .3, 0, 0, 0); block(g, C('#ffd23a'), .26, .02, .26, 0, .03, 0); block(g, C('#a86a2a'), .3, .05, .3, 0, .055, 0); tst.push(g); }
{ block(kan, C('#c8b89a'), 16, .1, 14, 0, -.05, 0); const WK = C('#bfe0d0'); block(kan, WK, 16, 4.2, .1, 0, 2.1, -5.5); block(kan, WK, .1, 4.2, 14, -8, 2.1, 0); block(kan, WK, .1, 4.2, 14, 8, 2.1, 0); block(kan, C('#ffffff'), 16, .1, 14, 0, 4.2, 0);
  block(kan, C('#8a5a2a'), 5, 1.05, .9, 0, .52, -3.0); block(kan, C('#d8c8a8'), 5.1, .06, 1.0, 0, 1.07, -3.0); block(kan, C('#ccc'), 1.0, .6, .6, -1.8, 1.4, -3.1);
  for (let k = 0; k < 4; k++) { const g = new THREE.Group(); g.position.set(-.9 + k * .5, 1.12, -3.0); kan.add(g); block(g, C('#d8a050'), .3, .05, .3, 0, 0, 0); block(g, C('#a86a2a'), .3, .05, .3, 0, .06, 0); }
  plane(kan, lbl('🥪 KANTİN 🥪', 512, 128, '#2a8a5a', '#ffffff', '900 64px "DejaVu Sans",sans-serif'), 4, 1, 0, 3.2, -5.44);
  plane(kan, lbl('TOST 5₺  AYRAN 3₺', 512, 96, '#ffffff', '#2a2a2a', '900 44px "DejaVu Sans",sans-serif'), 3.2, .6, 0, 2.3, -5.44);
  const tb = (x, z) => { block(kan, C('#e8e0d0'), 1.6, .06, .9, x, .78, z); [[-.7, -.38], [.7, -.38], [-.7, .38], [.7, .38]].forEach(([a, b]) => block(kan, C('#777'), .05, .78, .05, x + a, .39, z + b)); };
  tb(0, -.4); tb(3.5, -.4); tb(-3.5, 1.8); tb(3.5, 2.2);
  const ch = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; kan.add(g); block(g, C('#e03a2a'), .5, .06, .5, 0, .48, 0); block(g, C('#e03a2a'), .5, .55, .06, 0, .78, .25); [[-.2, -.2], [.2, -.2], [-.2, .2], [.2, .2]].forEach(([a, b]) => block(g, C('#666'), .04, .48, .04, a, .24, b)); };
  ch(0, .45, 0); ch(.8, .45, 0); ch(3.5, .45, 0); ch(-3.5, 2.7, 0); ch(3.5, 3.1, 0);
  const p = new THREE.Mesh(new THREE.CylinderGeometry(.25, .2, .04, 16), C('#ffffff')); p.position.set(0, .83, -.4); kan.add(p);
  block(tray2, C('#7a8a9a'), .7, .04, .45, 0, 0, 0); }
// 13 okul servisi
const srv = mkSet(13); const trs = []; const drv = mkS('#2a3a5a', '#c98e6a', '#111'); block(drv.userData.hd, C('#2a3a5a'), .46, .1, .5, 0, .48, .04); const wheel = new THREE.Mesh(new THREE.TorusGeometry(.2, .03, 6, 16), C('#222')); srv.add(wheel); wheel.position.set(-.75, 1.0, 3.25); wheel.rotation.x = -1.0;
{ block(scene, C('#555'), 1, 1, 1, 0, -999, 0); const YW = C('#ffd23a');
  block(srv, C('#3a3a40'), 2.8, .1, 9, 0, -.05, 0); block(srv, YW, 2.8, .1, 9, 0, 2.3, 0); block(srv, YW, 2.8, .5, .1, 0, 2.05, 4.5); block(srv, YW, 2.8, .9, .1, 0, .45, 4.5); block(srv, YW, 2.8, 2.3, .1, 0, 1.15, -4.5);
  [-1.4, 1.4].forEach(x => { block(srv, YW, .1, .95, 9, x, .47, 0); block(srv, YW, .1, .5, 9, x, 2.05, 0); for (let k = 0; k < 6; k++) block(srv, YW, .1, .9, .12, x, 1.4, -4.2 + k * 1.6); });
  block(srv, new THREE.MeshBasicMaterial({ color: '#bfe6ff', transparent: true, opacity: .25 }), 2.8, .9, .04, 0, 1.4, 4.5);
  for (let r = 0; r < 5; r++) [-.78, .78].forEach(x => { const z = -3.4 + r * 1.3; block(srv, C('#2a5ad0'), .9, .1, .55, x, .5, z); block(srv, C('#2a5ad0'), .9, .65, .1, x, .82, z - .27); block(srv, C('#555'), .1, .45, .1, x, .23, z); });
  block(srv, C('#2a5ad0'), .6, .1, .55, -.75, .5, 2.6); block(srv, C('#2a5ad0'), .6, .7, .1, -.75, .85, 2.33); block(srv, C('#333'), 2.6, .5, .5, 0, .9, 3.95);
  block(srv, C('#4a4a50'), 300, .1, 300, 0, -.6, 0); for (let k = 0; k < 16; k++) { const g = new THREE.Group(); srv.add(g); block(g, C('#6b4423'), .4, 1.8, .4, 0, .3, 0); block(g, C('#3f9a3a'), 1.8, 1.8, 1.8, 0, 1.9, 0); g.userData = { x: (k % 2 ? 1 : -1) * (4 + hash(k) * 3), z0: k * 6 }; trs.push(g); } }
// 14 müdür odası
const mdr = mkSet(14); const rug2 = new THREE.Group(); mdr.add(rug2);
{ block(mdr, C('#9a6a3a'), 12, .1, 12, 0, -.05, 0); const WM = C('#e8d8b8'); block(mdr, WM, 12, 4, .1, 0, 2, -3.5); block(mdr, WM, .1, 4, 12, -4.5, 2, 0); block(mdr, WM, .1, 4, 12, 4.5, 2, 0); block(mdr, C('#f4f0e8'), 12, .1, 12, 0, 4, 0);
  block(mdr, C('#5a3a1a'), 2.6, .9, 1.1, 0, .45, -1.0); block(mdr, C('#4a2a14'), 2.7, .06, 1.2, 0, .92, -1.0); plane(mdr, lbl('MÜDÜR', 256, 64, '#c8a040', '#2a1a0a', '900 40px "DejaVu Sans",sans-serif'), .8, .2, 0, 1.05, -.45);
  block(mdr, C('#ffffff'), .35, .03, .45, .6, .96, -1.0); block(mdr, C('#111'), .2, .25, .2, -.8, 1.07, -1.1);
  block(mdr, C('#2a2a2a'), .8, .1, .7, 0, .55, -2.0); block(mdr, C('#2a2a2a'), .8, 1.1, .12, 0, 1.1, -2.35);
  const FT = pixTex(48, 32, g => { g.fillStyle = '#7fc8ff'; g.fillRect(0, 0, 48, 32); g.fillStyle = '#3f9a3a'; g.fillRect(0, 20, 48, 12); g.fillStyle = '#ffd23a'; g.fillRect(36, 4, 6, 6); g.fillStyle = '#6b4423'; g.fillRect(10, 14, 3, 8); g.fillStyle = '#2f8f2a'; g.fillRect(6, 8, 11, 8); });
  block(mdr, C('#8a6a2a'), 1.7, 1.2, .06, 0, 2.6, -3.44); plane(mdr, new THREE.MeshBasicMaterial({ map: FT }), 1.5, 1.0, 0, 2.6, -3.4);
  block(mdr, C('#6b4423'), 1.6, 2.6, .5, -3.4, 1.3, -3.1); for (let s = 0; s < 4; s++) for (let k = 0; k < 6; k++) block(mdr, C(['#d0001a', '#2a5ad0', '#2a8a3a', '#ffd23a'][(s + k) % 4]), .18, .45, .35, -4.0 + k * .24, .35 + s * .62, -2.95);
  block(mdr, C('#6b4a2a'), .5, .6, .5, 3.6, .3, -2.8); block(mdr, C('#3f9a3a'), .9, 1.1, .9, 3.6, 1.2, -2.8); block(mdr, C('#4a2a14'), .1, 2.4, 1.2, 4.44, 1.2, 2.5);
  const RT = pixTex(32, 20, g => { g.fillStyle = '#a0102a'; g.fillRect(0, 0, 32, 20); g.fillStyle = '#ffd23a'; g.fillRect(2, 2, 28, 1); g.fillRect(2, 17, 28, 1); g.fillRect(2, 2, 1, 16); g.fillRect(29, 2, 1, 16); g.fillStyle = '#1a3a7a'; for (let k = 0; k < 4; k++) { g.fillRect(6 + k * 6, 7, 3, 6); } });
  const rp = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.8), new THREE.MeshLambertMaterial({ map: RT })); rp.rotation.x = -Math.PI / 2; rp.position.set(0, .012, 1.2); rug2.add(rp); }
