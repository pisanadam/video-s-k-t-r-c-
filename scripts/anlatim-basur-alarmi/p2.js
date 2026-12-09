// ===== SINIF =====
const SNX = GX + 48000; const C3 = (x, y, z) => V3(SNX + x, y, z);
const clG = new THREE.Group(); clG.position.set(SNX, 0, 0); scene.add(hid(clG));
let clkH, door;
{ const WD = L(pixTex(16, 16, (g, w, h) => { g.fillStyle = '#b8864e'; g.fillRect(0, 0, w, h); g.fillStyle = '#a0743e'; for (let y = 0; y < 16; y += 4) g.fillRect(0, y, 16, 1); })); WD.map.wrapS = WD.map.wrapT = THREE.RepeatWrapping; WD.map.repeat.set(8, 8);
  const WL = C('#e8e0c8'), WL2 = C('#9fc4a8');
  block(clG, WD, 15, .2, 13.5, 0, -.1, .75); block(clG, WL, 15, 4.5, .3, 0, 2.25, -5.6); block(clG, WL, 15, 4.5, .3, 0, 2.25, 7.6); block(clG, WL, .3, 4.5, 13.5, -7.5, 2.25, .75); block(clG, WL, .3, 4.5, 13.5, 7.5, 2.25, .75);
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
// sıralar
const DROWS = [-1.6, 1.0, 3.6], DCOLS = [-4.5, -1.5, 1.5, 4.5];
DROWS.forEach(z => DCOLS.forEach(x => { block(clG, C('#c89a5a'), 2.4, .08, .8, x, .78, z - .55); block(clG, C('#6b4423'), .08, .78, .7, x - 1.1, .39, z - .55); block(clG, C('#6b4423'), .08, .78, .7, x + 1.1, .39, z - .55);
  [-.6, .6].forEach(dx => { block(clG, C('#2e6b9e'), .6, .06, .55, x + dx, .45, z); block(clG, C('#2e6b9e'), .6, .6, .06, x + dx, .78, z + .28); block(clG, C('#888'), .05, .45, .05, x + dx, .22, z); block(clG, new THREE.MeshBasicMaterial({ color: '#ffffff' }), .45, .01, .55, x + dx, .83, z - .55); }); }));
// öğrenciler
const mkS = (shirt, skin, hair) => { const g = new THREE.Group(); scene.add(hid(g)); const sh = C(shirt);
  const lL = new THREE.Group(), lR = new THREE.Group(); lL.position.set(-.11, .5, 0); lR.position.set(.11, .5, 0); g.add(lL); g.add(lR); block(lL, C('#2c3e50'), .2, .5, .24, 0, -.25, 0); block(lR, C('#2c3e50'), .2, .5, .24, 0, -.25, 0);
  block(g, sh, .5, .6, .3, 0, .8, 0); const hd = new THREE.Group(); hd.position.y = 1.1; g.add(hd); block(hd, C(skin), .42, .42, .42, 0, .22, 0); block(hd, C(hair), .44, .12, .44, 0, .44, 0); block(hd, C('#111'), .06, .06, .02, -.1, .26, .22); block(hd, C('#111'), .06, .06, .02, .1, .26, .22);
  const mo = block(hd, C('#5a1a1a'), .14, .04, .02, 0, .12, .22);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, sh, .16, .55, .16, 0, -.25, 0); block(aR, sh, .16, .55, .16, 0, -.25, 0);
  g.userData = { aL, aR, lL, lR, hd, mo, ms: mo.scale.clone() }; return g; };
const SPOS = []; DROWS.forEach((z, r) => DCOLS.forEach((x, c) => [-.6, .6].forEach(dx => { if (r === 1 && (c === 1 || c === 2) && ((c === 1 && dx > 0) || (c === 2 && dx < 0))) return; if (hash(x * 7 + z * 3 + dx) < .35) return; SPOS.push([x + dx, z]); })));
const stud = SPOS.map((p, i) => mkS(['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71', '#ff8ac8', '#e67e22', '#1abc9c'][i % 8], ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'][i % 4], ['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i % 4]));
// alarmlar
const mkB = (col) => { const g = new THREE.Group(); hid(g); block(g, C('#333'), .22, .06, .22, 0, 0, 0); const d = new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .9 })); d.position.y = .03; g.add(d);
  const bm = new THREE.Mesh(new THREE.ConeGeometry(.5, 1.6, 12, 1, true), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .25, side: THREE.DoubleSide, depthWrite: false })); bm.rotation.z = Math.PI / 2; bm.position.set(.8, .1, 0); const piv = new THREE.Group(); piv.position.y = .1; g.add(piv); piv.add(bm); g.userData = { d, piv }; return g; };
const bcn1 = mkB('#ff2020'); sen.body.add(bcn1); bcn1.position.set(0, 1.3, -.14); bcn1.rotation.x = -Math.PI / 2;
const bcn2 = mkB('#2060ff'); sen.head.add(bcn2); bcn2.position.set(0, .52, 0);
const bLt = new THREE.PointLight('#ff2020', 0, 14, 1.3); scene.add(bLt);
// müdür kravat + gözlük
const tie = hid(block(usta.body, C('#1b3f8a'), .09, .45, .02, 0, 1.25, .14)); const gls = new THREE.Group(); usta.head.add(gls); hid(gls); block(gls, C('#111'), .42, .05, .02, 0, .3, .26); block(gls, C('#111'), .14, .1, .02, -.11, .28, .265); block(gls, C('#111'), .14, .1, .02, .11, .28, .265);
