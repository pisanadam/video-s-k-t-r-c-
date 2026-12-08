// ===== ORMAN =====
const FRX = GX + 6000;
const frG = new THREE.Group(); frG.position.set(FRX, 0, 0); scene.add(hid(frG));
const grT = pixTex(16, 16, (g, w, h) => noisy(g, w, h, [96, 150, 70], 22)); grT.wrapS = grT.wrapT = THREE.RepeatWrapping; grT.repeat.set(300, 300);
const leafB = [], leafM = [new THREE.MeshLambertMaterial({ color: '#2f7d32' }), new THREE.MeshLambertMaterial({ color: '#3c9440' }), new THREE.MeshLambertMaterial({ color: '#27692b' })];
const tree = (x, z, h, s = 1) => { const TK = C('#6b4423'); block(frG, TK, .5 * s, h, .5 * s, x, h / 2, z); [[0, h + .2, 0, 2.6], [0, h + 1.3, 0, 1.9], [0, h + 2.2, 0, 1.1]].forEach(([dx, y, dz, w], i) => { const m = block(frG, leafM[i % 3], w * s, 1.1 * s, w * s, x + dx, y, z + dz); m.userData.s0 = m.scale.clone(); leafB.push(m); }); };
{ block(frG, L(grT), 3000, .4, 3000, 0, -.2, 0);
  for (let i = 0; i < 120; i++) { const a = hash(i * 3) * Math.PI * 2, r = 9 + hash(i * 5) * 70; const x = Math.cos(a) * r, z = Math.sin(a) * r - 4; tree(x, z, 3 + hash(i * 7) * 3, .9 + hash(i * 11) * .5); }
  tree(-4, -6.5, 4.5, 1.1); tree(5.5, -8, 4, 1); tree(-7.5, -2, 4.2, 1.1); tree(8, -3, 3.8, 1);
  // kamp
  const LG = C('#7a4a22'); const lg = block(frG, LG, 2.6, .42, .42, 0, .21, -1.5); block(frG, C('#5a3418'), .1, .4, .4, 1.31, .21, -1.5);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; block(frG, C('#888888'), .3, .22, .3, Math.cos(a) * .55, .11, .6 + Math.sin(a) * .55); }
  [0, 1.2, 2.4].forEach(a => { const m = block(frG, C('#5a3418'), 1.0, .16, .16, 0, .14, .6); m.rotation.y = a; });
  // çalılar
  for (let i = 0; i < 6; i++) block(frG, leafM[i % 3], 1.4 + hash(i) * .8, 1.1 + hash(i * 3) * .5, 1.2, 4 + (i % 3) * 1.1, .55, -5 + Math.floor(i / 3) * .9); }
const bush = []; frG.children.slice(-6).forEach(m => bush.push(m));
// büyük ağaç + dal
const bigT = new THREE.Group(); bigT.position.set(FRX - 4, 0, 1.2); scene.add(hid(bigT)); const brA = new THREE.Group(), brB = new THREE.Group();
{ const TK = C('#6b4423'); block(bigT, TK, .8, 7, .8, 0, 3.5, 0); [[0, 7.3, 0, 4], [0, 8.4, 0, 2.8], [0, 9.3, 0, 1.6]].forEach(([dx, y, dz, w], i) => { const m = block(bigT, leafM[i % 3], w, 1.3, w, dx, y, dz); m.userData.s0 = m.scale.clone(); leafB.push(m); });
  for (let k = 0; k < 6; k++) block(bigT, C('#5a3418'), .14, .06, .5, .45, .4 + k * .5, 0);
  brA.position.set(.4, 3.2, 0); bigT.add(brA); block(brA, TK, 1.3, .28, .28, .65, 0, 0); brB.position.set(1.3, 3.2, 0); bigT.add(brB); block(brB, TK, 1.5, .24, .24, .75, 0, 0); block(brB, leafM[0], .6, .5, .6, 1.3, .25, 0); }
// ateş
const fire = new THREE.Group(); scene.add(hid(fire)); const flm = []; const fireL = new THREE.PointLight('#ff9a40', 0, 12, 1.5); fire.add(fireL); fireL.position.y = 1;
[['#ff5a1f', .38, 1.0], ['#ff9a2a', .28, .8], ['#ffd84a', .18, .55]].forEach(([c, r, h], i) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .9 })); m.position.y = h / 2 + .15; fire.add(m); flm.push(m); });
// çadır
const tent = new THREE.Group(); scene.add(hid(tent));
{ const TC = C('#e8742c'); const a = block(tent, TC, .1, 2.3, 2.6, -.75, .95, 0); a.rotation.z = -.6; const b = block(tent, TC, .1, 2.3, 2.6, .75, .95, 0); b.rotation.z = .6; block(tent, C('#3a2a1a'), .9, 1.3, .05, 0, .6, 1.3); }
// marshmallow
const sticks = []; for (let i = 0; i < 2; i++) { const g = new THREE.Group(); scene.add(hid(g)); block(g, C('#8b5a2b'), .035, .035, 1.4, 0, 0, .7); block(g, C('#fff8ec'), .16, .16, .2, 0, 0, 1.42); sticks.push(g); }
const mBag = new THREE.Group(); scene.add(hid(mBag)); block(mBag, C('#f4f4f4'), .45, .55, .3, 0, .28, 0); block(mBag, C('#ff8ac8'), .46, .18, .31, 0, .32, 0);
// ayı
const ayi = new THREE.Group(); scene.add(hid(ayi)); const aLeg = []; let aHead, aJaw;
{ const BR = C('#5a3a22'), BD = C('#3f2814'), BL = C('#c89a6a'); block(ayi, BR, 1.5, 1.3, 2.1, 0, 1.45, 0); block(ayi, BL, 1.0, .8, .1, 0, 1.35, 1.06);
  [[.5, .7], [-.5, .7], [.5, -.7], [-.5, -.7]].forEach(([x, z]) => { const l = new THREE.Group(); l.position.set(x, .95, z); ayi.add(l); block(l, BD, .45, 1.0, .5, 0, -.5, 0); aLeg.push(l); });
  aHead = new THREE.Group(); aHead.position.set(0, 1.9, 1.1); ayi.add(aHead); block(aHead, BR, 1.0, .9, .9, 0, 0, .3); block(aHead, BL, .5, .36, .4, 0, -.15, .9); block(aHead, C('#111'), .2, .14, .08, 0, -.02, 1.11);
  block(aHead, BR, .28, .28, .16, .38, .52, .2); block(aHead, BR, .28, .28, .16, -.38, .52, .2); block(aHead, C('#111'), .14, .14, .04, .24, .14, .76); block(aHead, C('#111'), .14, .14, .04, -.24, .14, .76);
  aJaw = new THREE.Group(); aJaw.position.set(0, -.33, .7); aHead.add(aJaw); block(aJaw, BL, .42, .14, .4, 0, -.05, .2); block(aJaw, C('#c03030'), .3, .04, .3, 0, .03, .2); }
// kuşlar
const brd = []; for (let i = 0; i < 14; i++) { const g = new THREE.Group(); scene.add(hid(g)); block(g, C(i % 3 ? '#222' : '#c0392b'), .22, .18, .32, 0, 0, 0); block(g, C('#f1c40f'), .08, .06, .1, 0, 0, .2); const wl = new THREE.Group(), wr = new THREE.Group(); g.add(wl); g.add(wr); block(wl, C('#333'), .35, .04, .2, -.18, 0, 0); block(wr, C('#333'), .35, .04, .2, .18, 0, 0); g.userData = { wl, wr }; brd.push(g); }
// efekt havuzları
const puf = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), bM('#ffffff')); scene.add(m); puf.push(hid(m)); }
const lfP = []; for (let i = 0; i < 160; i++) lfP.push(hid(block(scene, new THREE.MeshLambertMaterial({ color: ['#e67e22', '#f1c40f', '#c0392b', '#3c9440'][i % 4], side: THREE.DoubleSide }), .25, .03, .2, 0, 0, 0)));
const swd = []; for (let i = 0; i < 12; i++) swd.push(hid(block(scene, new THREE.MeshBasicMaterial({ color: '#7fd0ff' }), .08, .12, .08, 0, 0, 0)));
const sparkS = []; for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#ffe08a' })); scene.add(s); sparkS.push(hid(s)); }
