// ===== TAŞ DEVRİ =====
const TDX = GX + 42000; const T3 = (x, y, z) => V3(TDX + x, y, z);
const tdG = new THREE.Group(); tdG.position.set(TDX, 0, 0); scene.add(hid(tdG));
const furTx = pixTex(16, 16, (g, w, h) => { g.fillStyle = '#b8783a'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a3414'; for (let i = 0; i < 9; i++) g.fillRect(Math.floor(hash(i * 3) * 14), Math.floor(hash(i * 7) * 14), 2, 2); });
const FUR = L(furTx);
{ const SN = L(pixTex(16, 16, (g, w, h) => noisy(g, w, h, [236, 242, 250], 8))); SN.map.wrapS = SN.map.wrapT = THREE.RepeatWrapping; SN.map.repeat.set(150, 150);
  const RK = L(pixTex(16, 16, (g, w, h) => noisy(g, w, h, [120, 112, 104], 20)));
  block(tdG, SN, 3000, .2, 3000, 0, -.1, 0); block(tdG, C('#7a6a5a'), 10, .05, 8.5, 0, .02, -.2);
  // mağara
  block(tdG, RK, 12, 6, 1.5, 0, 3, -5); block(tdG, RK, 1.5, 6, 9, -5.8, 3, -.5); block(tdG, RK, 1.5, 6, 9, 5.8, 3, -.5); block(tdG, RK, 13, 1.4, 10, 0, 5.4, -.5);
  block(tdG, SN, 13.2, .3, 10.2, 0, 6.2, -.5); for (let i = 0; i < 7; i++) block(tdG, C('#cfe8ff'), .15, .5 + hash(i) * .4, .15, -5 + i * 1.6, 4.5, 3.9);
  // mağara resimleri
  const art = pixTex(128, 64, g => { g.fillStyle = '#7a6a5a'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#8a2a14'; g.fillRect(10, 30, 30, 14); g.fillRect(12, 44, 4, 10); g.fillRect(34, 44, 4, 10); g.fillRect(38, 26, 10, 8); g.fillRect(46, 30, 3, 16); g.fillStyle = '#3a2010'; for (let k = 0; k < 4; k++) { g.fillRect(70 + k * 12, 30, 2, 14); g.fillRect(68 + k * 12, 26, 6, 5); } });
  plane(tdG, new THREE.MeshBasicMaterial({ map: art }), 3.6, 1.8, -1.5, 2.6, -4.22);
  // çam ağaçları (karlı)
  for (let i = 0; i < 40; i++) { const a = hash(i * 7) * Math.PI * 2, r = 14 + hash(i * 3) * 30; const x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > 4 && Math.abs(x) < 10) continue; const h = 5 + hash(i) * 4;
    block(tdG, C('#6b4423'), .4, h * .4, .4, x, h * .2, z); for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(1.6 - k * .4, h * .35, 7), C(k === 2 ? '#e8f0f8' : '#2f6a3a')); c.position.set(x, h * (.4 + k * .2), z); tdG.add(c); } }
  for (let i = 0; i < 14; i++) block(tdG, RK, .6 + hash(i) * .8, .4 + hash(i * 3) * .6, .6 + hash(i * 5) * .7, (hash(i * 7) - .5) * 30, .2, 6 + hash(i * 11) * 12); }
// odunlar + taşlar
const logs = new THREE.Group(); logs.position.set(TDX, 0, .2); scene.add(hid(logs));
{ for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; block(logs, C('#888'), .35, .25, .3, Math.cos(a) * .75, .12, Math.sin(a) * .75).rotation.y = a; } for (let i = 0; i < 4; i++) block(logs, C('#5a3a1a'), 1.0, .18, .18, 0, .14 + (i > 1 ? .12 : 0), 0).rotation.y = i * .8 + .3; }
const stoneH = [jonny.armL, jonny.armR].map(a => hid(block(a, C('#777'), .26, .22, .26, 0, -.75, 0)));
const stoneG = [hid(block(scene, C('#777'), .26, .22, .26, 0, 0, 0)), hid(block(scene, C('#777'), .26, .22, .26, 0, 0, 0))];
// ateş
const fireT = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(.2, .7, 6), new THREE.MeshBasicMaterial({ color: ['#ffd84a', '#ff8a1a', '#ff4a1a'][i % 3], transparent: true, opacity: .92, depthWrite: false })); scene.add(m); fireT.push(hid(m)); }
const tLt = new THREE.PointLight('#ff9a3a', 0, 18, 1.4); scene.add(tLt);
const sprT = []; for (let i = 0; i < 10; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#fff2a0' })); scene.add(s); sprT.push(hid(s)); }
const snowP = []; for (let i = 0; i < 90; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.07, .07, .07), new THREE.MeshBasicMaterial({ color: '#ffffff' })); scene.add(m); snowP.push(hid(m)); }
// kürkler
const furA = hid(block(sen.body, FUR, .54, .6, .29, 0, 1.05, 0)), furJ = hid(block(jonny.body, FUR, .54, .6, .29, 0, 1.05, 0)), furU = hid(block(usta.body, FUR, .54, .78, .29, 0, 1.125, 0));
const bone = new THREE.Group(); usta.head.add(bone); hid(bone); block(bone, C('#f4f0e0'), .54, .08, .54, 0, .42, 0); block(bone, C('#e04a2a'), .06, .45, .04, .12, .72, -.2); block(bone, C('#ffd84a'), .06, .38, .04, -.05, .68, -.22);
// kabile
const mkC = (skin, hair) => { const g = new THREE.Group(); scene.add(hid(g));
  const lL = new THREE.Group(), lR = new THREE.Group(); lL.position.set(-.11, .5, 0); lR.position.set(.11, .5, 0); g.add(lL); g.add(lR); block(lL, C(skin), .2, .5, .24, 0, -.25, 0); block(lR, C(skin), .2, .5, .24, 0, -.25, 0);
  block(g, FUR, .5, .6, .3, 0, .8, 0); block(g, C(skin), .42, .42, .42, 0, 1.32, 0); block(g, C(hair), .46, .18, .46, 0, 1.55, 0); block(g, C(hair), .44, .2, .1, 0, 1.18, .2); block(g, C('#111'), .06, .06, .02, -.1, 1.38, .22); block(g, C('#111'), .06, .06, .02, .1, 1.38, .22);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, C(skin), .16, .55, .16, 0, -.25, 0); block(aR, C(skin), .16, .55, .16, 0, -.25, 0);
  g.userData = { aL, aR, lL, lR }; return g; };
const tribe = [['#e0b08c', '#3a2010'], ['#c98e6a', '#1a1a1a'], ['#f2cba8', '#8a4a1a'], ['#8d5a3b', '#2a1a0e']].map(([s, h]) => mkC(s, h));
// mamut
const mam = new THREE.Group(); scene.add(hid(mam)); const mamL = [], mamT = [];
{ const F2 = L(pixTex(16, 16, (g, w, h) => noisy(g, w, h, [120, 66, 34], 22))), D = C('#4a2810');
  block(mam, F2, 2.6, 2.4, 4.0, 0, 3.0, 0); block(mam, F2, 2.0, 2.0, 1.6, 0, 3.7, 2.4); block(mam, F2, 2.2, .8, 1.2, 0, 4.6, 2.2);
  block(mam, D, .8, 1.3, .2, -1.15, 3.6, 2.2); block(mam, D, .8, 1.3, .2, 1.15, 3.6, 2.2);
  block(mam, C('#111'), .14, .14, .05, -.55, 4.0, 3.21); block(mam, C('#111'), .14, .14, .05, .55, 4.0, 3.21);
  [-.6, .6].forEach(x => { const tk = new THREE.Group(); tk.position.set(x, 2.9, 3.0); mam.add(tk); for (let k = 0; k < 4; k++) { const b = block(tk, C('#f4f0e0'), .18, .18, .5, 0, -k * .12, k * .4); b.rotation.x = -k * .35; } });
  let p = mam; for (let k = 0; k < 5; k++) { const s = new THREE.Group(); s.position.set(0, k === 0 ? 3.1 : -.55, k === 0 ? 3.2 : 0); p.add(s); block(s, F2, .5 - k * .05, .6, .5 - k * .05, 0, -.3, 0); mamT.push(s); p = s; }
  [[-.8, 1.3], [.8, 1.3], [-.8, -1.3], [.8, -1.3]].forEach(([x, z]) => { const g = new THREE.Group(); g.position.set(x, 1.9, z); mam.add(g); block(g, F2, .8, 1.9, .8, 0, -.95, 0); block(g, C('#d8c8a8'), .82, .15, .82, 0, -1.85, 0); mamL.push(g); }); }
