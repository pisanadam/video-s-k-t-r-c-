// ===== BASKETBOL SAHASI =====
const BBX = GX + 12000; const B3 = (x, y, z) => V3(BBX + x, y, z);
const bbG = new THREE.Group(); bbG.position.set(BBX, 0, 0); scene.add(hid(bbG));
const sgT2 = (w, h, bg, txt, col, sz) => pixTex(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = col; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 2); }, true);
const WHT = new THREE.MeshBasicMaterial({ color: '#f4f4f4' });
{ block(bbG, C('#5f9e3f'), 3000, .2, 3000, 0, -.2, 0); block(bbG, C('#8a8a8a'), 40, .08, 26, 0, -.02, -2);
  block(bbG, C('#d9a066'), 30, .1, 17, 0, .02, 0); block(bbG, C('#2f6fb0'), 31, .09, 18, 0, .0, 0);
  block(bbG, WHT, .1, .02, 17, 0, .08, 0); const cc = new THREE.Mesh(new THREE.TorusGeometry(1.8, .05, 4, 40), WHT); cc.rotation.x = Math.PI / 2; cc.position.y = .08; bbG.add(cc);
  [-1, 1].forEach(s => { block(bbG, C('#c0392b'), 5.8, .02, 4.9, s * 12.1, .075, 0); const ar = new THREE.Mesh(new THREE.TorusGeometry(6.7, .05, 4, 40, Math.PI), WHT); ar.rotation.x = Math.PI / 2; ar.rotation.z = s > 0 ? Math.PI / 2 : -Math.PI / 2; ar.position.set(s * 15, .08, 0); bbG.add(ar); });
  block(bbG, WHT, 30, .02, .1, 0, .08, 8.5); block(bbG, WHT, 30, .02, .1, 0, .08, -8.5); block(bbG, WHT, .1, .02, 17, 15, .08, 0); block(bbG, WHT, .1, .02, 17, -15, .08, 0);
  // çit
  for (let x = -20; x <= 20; x += 2.5) { block(bbG, C('#555'), .1, 3.5, .1, x, 1.75, 11); }
  block(bbG, new THREE.MeshBasicMaterial({ color: '#777', transparent: true, opacity: .25 }), 40, 3.4, .03, 0, 1.75, 11);
  for (let z = -15; z <= 11; z += 2.5) { block(bbG, C('#555'), .1, 3.5, .1, 20, 1.75, z); block(bbG, C('#555'), .1, 3.5, .1, -20, 1.75, z); }
  // tribün
  for (let r = 0; r < 3; r++) { block(bbG, C(['#9a9aa8', '#8a8a98', '#7a7a88'][r]), 26, .5 + r * .8, 1.4, 0, (.5 + r * .8) / 2, -10.3 - r * 1.4); block(bbG, C('#d63a3a'), 26, .08, 1.0, 0, .55 + r * .8, -10.3 - r * 1.4); }
  // skor tabelası direkleri
  block(bbG, C('#333'), .3, 6, .3, -3.2, 3, -16); block(bbG, C('#333'), .3, 6, .3, 3.2, 3, -16); block(bbG, C('#111'), 7.6, 3.6, .4, 0, 7.4, -16.1);
  // ağaçlar, binalar
  for (let i = 0; i < 20; i++) { const x = -45 + i * 4.8, z = -24 - hash(i) * 6; block(bbG, C('#6b4423'), .5, 2.4, .5, x, 1.2, z); block(bbG, C('#2f7d32'), 2.8, 2.4, 2.8, x, 3.4, z); }
  for (let i = 0; i < 14; i++) { const x = -60 + i * 9, h = 8 + hash(i * 3) * 14; block(bbG, C(['#c8b8a0', '#a8b8c8', '#d0c0e0'][i % 3]), 7, h, 6, x, h / 2, -40); } }
const scb = kCan(512, 240); plane(bbG, new THREE.MeshBasicMaterial({ map: scb.t }), 7.2, 3.3, 0, 7.4, -15.88);
// potalar
const mkHoop = s => { const g = new THREE.Group(); g.position.set(BBX + s * 13.6, 0, 0); scene.add(g);
  block(g, C('#2c3e50'), .3, 4.2, .3, s * .6, 2.1, 0); block(g, C('#2c3e50'), 1.2, .2, .2, s * .1, 4.0, 0);
  const bd = new THREE.Group(); bd.position.set(-s * .7, 3.75, 0); g.add(bd); block(bd, new THREE.MeshLambertMaterial({ color: '#dff3ff', transparent: true, opacity: .75 }), .08, 1.1, 1.8, 0, 0, 0); block(bd, C('#d63a3a'), .1, .45, .6, -s * .02, -.15, 0);
  const rim = new THREE.Group(); rim.position.set(-s * 1.3, 3.05, 0); g.add(rim); const rt = new THREE.Mesh(new THREE.TorusGeometry(.45, .04, 6, 20), C('#ff6a1a')); rt.rotation.x = Math.PI / 2; rim.add(rt);
  const net = new THREE.Mesh(new THREE.CylinderGeometry(.45, .28, .55, 10, 2, true), new THREE.MeshBasicMaterial({ color: '#ffffff', wireframe: true })); net.position.y = -.28; rim.add(net);
  return { g, bd, rim, net }; };
const hpR = mkHoop(1), hpL = mkHoop(-1); [hpR.g, hpL.g].forEach(hid);
const RIMR = B3(12.3, 3.05, 0), RIML = B3(-12.3, 3.05, 0);
// cam kırıkları
const dbr = []; for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(BOX, new THREE.MeshLambertMaterial({ color: i % 3 ? '#dff3ff' : '#d63a3a', transparent: true, opacity: .85 })); m.scale.set(.18 + hash(i) * .2, .18 + hash(i * 3) * .25, .05); scene.add(m); dbr.push(hid(m)); }
// top
const bal = new THREE.Group(); scene.add(hid(bal)); { const s = new THREE.Mesh(new THREE.SphereGeometry(.24, 14, 10), C('#e8742a')); bal.add(s); [0, 1, 2].forEach(k => { const r = new THREE.Mesh(new THREE.TorusGeometry(.243, .012, 4, 24), C('#222')); r.rotation.set(k === 0 ? Math.PI / 2 : 0, k === 2 ? Math.PI / 2 : 0, 0); bal.add(r); }); }
// insan yapıcı (rakip + seyirci)
const mkP = (shirt, skin, hair, num) => { const g = new THREE.Group(); scene.add(hid(g)); const sh = C(shirt);
  const lL = new THREE.Group(), lR = new THREE.Group(); lL.position.set(-.11, .5, 0); lR.position.set(.11, .5, 0); g.add(lL); g.add(lR); block(lL, C('#222'), .2, .5, .24, 0, -.25, 0); block(lR, C('#222'), .2, .5, .24, 0, -.25, 0);
  block(g, sh, .5, .6, .3, 0, .8, 0); block(g, C(skin), .42, .42, .42, 0, 1.32, 0); block(g, C(hair), .44, .12, .44, 0, 1.54, 0); block(g, C('#111'), .06, .06, .02, -.1, 1.36, .22); block(g, C('#111'), .06, .06, .02, .1, 1.36, .22);
  const mo = block(g, C('#5a1a1a'), .14, .04, .02, 0, 1.22, .22);
  if (num) plane(g, new THREE.MeshBasicMaterial({ map: sgT2(64, 64, shirt, num, '#fff', 44) }), .34, .34, 0, .85, .152);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, num ? C(skin) : sh, .16, .55, .16, 0, -.25, 0); block(aR, num ? C(skin) : sh, .16, .55, .16, 0, -.25, 0);
  g.userData = { aL, aR, lL, lR, mo, ms: mo.scale.clone() }; return g; };
const opp = [0, 1, 2].map(i => mkP('#c0392b', ['#8d5a3b', '#e0b08c', '#c98e6a'][i], ['#111', '#6b3a1a', '#2a1a0e'][i], ['23', '7', '33'][i]));
const fans = []; for (let i = 0; i < 27; i++) fans.push(mkP(['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71', '#ff8ac8', '#e67e22', '#1abc9c'][i % 8], ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'][i % 4], ['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i % 4], ''));
// hakem forması (usta)
[-.17, 0, .17].forEach(x => block(usta.body, C('#111'), .07, .76, .27, x, 1.125, 0));
const dud = new THREE.Group(); scene.add(hid(dud)); block(dud, C('#c0c0c0'), .08, .06, .14, 0, 0, 0);
// efektler
const cnf = []; for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.14, .22), new THREE.MeshBasicMaterial({ color: ['#ff3b3b', '#ffd84a', '#3bd1ff', '#ff8ac8', '#7dff5a'][i % 5], side: THREE.DoubleSide })); scene.add(m); cnf.push(hid(m)); }
const flmB = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(.16, .6, 6), new THREE.MeshBasicMaterial({ color: i % 3 ? '#9ccf5a' : '#ffd84a', transparent: true })); scene.add(m); flmB.push(hid(m)); }
const sprk = []; for (let i = 0; i < 10; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#ffe08a' })); scene.add(s); sprk.push(hid(s)); }
