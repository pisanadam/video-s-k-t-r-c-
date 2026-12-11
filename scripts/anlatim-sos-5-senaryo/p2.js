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
