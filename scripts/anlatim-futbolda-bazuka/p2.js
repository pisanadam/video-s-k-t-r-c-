// ===== FUTBOL STADI =====
const FBX = GX + 15000; const B3 = (x, y, z) => V3(FBX + x, y, z);
const fbG = new THREE.Group(); fbG.position.set(FBX, 0, 0); scene.add(hid(fbG));
const sgT2 = (w, h, bg, txt, col, sz) => pixTex(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = col; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 2); }, true);
const WHT = new THREE.MeshBasicMaterial({ color: '#f4f4f4' });
{ block(fbG, C('#4f8a35'), 3000, .2, 3000, 0, -.2, 0);
  for (let k = 0; k < 10; k++) block(fbG, C(k % 2 ? '#5fae45' : '#55a03d'), 3.4, .06, 22, -15.3 + k * 3.4, .0, 0);
  block(fbG, WHT, .1, .02, 22, 0, .05, 0); const cc = new THREE.Mesh(new THREE.TorusGeometry(2.5, .05, 4, 40), WHT); cc.rotation.x = Math.PI / 2; cc.position.y = .05; fbG.add(cc);
  [-1, 1].forEach(s => { block(fbG, WHT, .1, .02, 10, s * 11, .05, 0); block(fbG, WHT, 4, .02, .1, s * 13, .05, 5); block(fbG, WHT, 4, .02, .1, s * 13, .05, -5); block(fbG, WHT, .25, .02, .25, s * 11, .05, 0); });
  block(fbG, WHT, 34, .02, .1, 0, .05, 11); block(fbG, WHT, 34, .02, .1, 0, .05, -11); block(fbG, WHT, .1, .02, 22, 15, .05, 0); block(fbG, WHT, .1, .02, 22, -15, .05, 0);
  // yan tribün
  for (let r = 0; r < 3; r++) { block(fbG, C(['#9a9aa8', '#8a8a98', '#7a7a88'][r]), 30, .5 + r * .8, 1.4, 0, (.5 + r * .8) / 2, -13.3 - r * 1.4); block(fbG, C('#d63a3a'), 30, .08, 1.0, 0, .55 + r * .8, -13.3 - r * 1.4); }
  // kale arkası tribün
  for (let r = 0; r < 3; r++) { block(fbG, C(['#9a9aa8', '#8a8a98', '#7a7a88'][r]), 1.4, .5 + r * .8, 16, 19 + r * 1.4, (.5 + r * .8) / 2, 0); block(fbG, C('#2f6fb0'), 1.0, .08, 16, 19 + r * 1.4, .55 + r * .8, 0); }
  block(fbG, C('#2f6fb0'), .4, 4.5, 16, 23.2, 2.25, 0);
  block(fbG, C('#333'), .3, 6, .3, -3.2, 3, -19); block(fbG, C('#333'), .3, 6, .3, 3.2, 3, -19); block(fbG, C('#111'), 7.6, 3.6, .4, 0, 7.4, -19.1);
  // projektörler
  [[-16, -14], [16, -14], [-16, 13], [16, 13]].forEach(([x, z]) => { block(fbG, C('#555'), .4, 12, .4, x, 6, z); block(fbG, new THREE.MeshBasicMaterial({ color: '#fff9d0' }), 2.2, 1.2, .3, x, 12.3, z); });
  for (let i = 0; i < 16; i++) { const x = -50 + i * 7, h = 8 + hash(i * 3) * 14; block(fbG, C(['#c8b8a0', '#a8b8c8', '#d0c0e0'][i % 3]), 6, h, 6, x, h / 2, -45); } }
const scb = kCan(512, 240); plane(fbG, new THREE.MeshBasicMaterial({ map: scb.t }), 7.2, 3.3, 0, 7.4, -18.88);
// kaleler
const NETM = new THREE.MeshBasicMaterial({ color: '#ffffff', wireframe: true, transparent: true, opacity: .7 });
const mkGoal = s => { const g = new THREE.Group(); g.position.set(FBX + s * 15, 0, 0); g.rotation.y = s > 0 ? 0 : Math.PI; scene.add(hid(g));
  block(g, WHT, .14, 2.5, .14, 0, 1.25, 3.66); block(g, WHT, .14, 2.5, .14, 0, 1.25, -3.66); block(g, WHT, .14, .14, 7.46, 0, 2.44, 0);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(7.32, 2.44, 14, 5), NETM); back.position.set(1.8, 1.22, 0); back.rotation.y = Math.PI / 2; g.add(back);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 7.32, 4, 14), NETM); top.position.set(.9, 2.44, 0); top.rotation.x = Math.PI / 2; g.add(top);
  [-1, 1].forEach(z => { const sd = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.44, 4, 5), NETM); sd.position.set(.9, 1.22, z * 3.66); g.add(sd); });
  return { g, back }; };
const glR = mkGoal(1), glL = mkGoal(-1);
const netP = []; for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .8, 3, 2), NETM); scene.add(m); netP.push(hid(m)); }
// top
const bal = new THREE.Group(); scene.add(hid(bal)); { bal.add(new THREE.Mesh(new THREE.SphereGeometry(.22, 14, 10), C('#f6f6f6'))); for (let k = 0; k < 8; k++) { const a = k * 2.4, y = 1 - 2 * (k + .5) / 8, r = Math.sqrt(1 - y * y); const m = new THREE.Mesh(new THREE.SphereGeometry(.07, 6, 4), C('#111')); m.position.set(Math.cos(a) * r * .2, y * .2, Math.sin(a) * r * .2); bal.add(m); } }
// insan yapıcı
const mkP = (shirt, skin, hair, num, arm) => { const g = new THREE.Group(); scene.add(hid(g)); const sh = C(shirt);
  const lL = new THREE.Group(), lR = new THREE.Group(); lL.position.set(-.11, .5, 0); lR.position.set(.11, .5, 0); g.add(lL); g.add(lR); block(lL, C('#222'), .2, .5, .24, 0, -.25, 0); block(lR, C('#222'), .2, .5, .24, 0, -.25, 0);
  block(g, sh, .5, .6, .3, 0, .8, 0); block(g, C(skin), .42, .42, .42, 0, 1.32, 0); block(g, C(hair), .44, .12, .44, 0, 1.54, 0); block(g, C('#111'), .06, .06, .02, -.1, 1.36, .22); block(g, C('#111'), .06, .06, .02, .1, 1.36, .22);
  const mo = block(g, C('#5a1a1a'), .14, .04, .02, 0, 1.22, .22);
  if (num) plane(g, new THREE.MeshBasicMaterial({ map: sgT2(64, 64, shirt, num, '#111', 44) }), .34, .34, 0, .85, .152);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, arm ? C(arm) : sh, .16, .55, .16, 0, -.25, 0); block(aR, arm ? C(arm) : sh, .16, .55, .16, 0, -.25, 0);
  g.userData = { aL, aR, lL, lR, mo, ms: mo.scale.clone() }; return g; };
const kpr = mkP('#f1c40f', '#c98e6a', '#111', '1', '#2ecc71');
const fans = []; for (let i = 0; i < 45; i++) fans.push(mkP(['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71', '#ff8ac8', '#e67e22', '#1abc9c'][i % 8], ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'][i % 4], ['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i % 4], ''));
// hakem forması (usta)
[-.17, 0, .17].forEach(x => block(usta.body, C('#111'), .07, .76, .27, x, 1.125, 0));
const dud = new THREE.Group(); scene.add(hid(dud)); block(dud, C('#c0c0c0'), .08, .06, .14, 0, 0, 0);
// efektler
const cnf = []; for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.14, .22), new THREE.MeshBasicMaterial({ color: ['#ff3b3b', '#ffd84a', '#3bd1ff', '#ff8ac8', '#7dff5a'][i % 5], side: THREE.DoubleSide })); scene.add(m); cnf.push(hid(m)); }
const flmB = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(.12, .5, 6), new THREE.MeshBasicMaterial({ color: i % 3 ? '#ff6a1a' : '#ffd84a', transparent: true })); scene.add(m); flmB.push(hid(m)); }
const sprk = []; for (let i = 0; i < 10; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#ffe08a' })); scene.add(s); sprk.push(hid(s)); }
