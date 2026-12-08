// ===== ÇÖL ARABASI =====
const bgy = new THREE.Group(); scene.add(hid(bgy)); const bWh = [];
{ const R = C('#d63a3a'), K = C('#222'), M = C('#9a9a9a');
  block(bgy, R, 3.0, .32, 1.5, 0, .75, 0); const nz = block(bgy, R, .9, .3, 1.3, 1.55, .85, 0); nz.rotation.z = -.35; block(bgy, K, .5, .2, 1.4, -1.45, 1.0, 0);
  block(bgy, C('#333'), .7, .5, .55, -.15, 1.05, .38); block(bgy, C('#333'), .7, .5, .55, -.15, 1.05, -.38); block(bgy, C('#333'), .12, .6, .5, -.5, 1.3, .38); block(bgy, C('#333'), .12, .6, .5, -.5, 1.3, -.38);
  [.72, -.72].forEach(z => { block(bgy, M, .09, 1.75, .09, -.75, 1.75, z); block(bgy, M, .9, .09, .09, -.35, 2.6, z); const d = block(bgy, M, .09, 1.2, .09, .1, 2.05, z); d.rotation.z = .45; }); block(bgy, M, .09, .09, 1.5, -.75, 2.6, 0);
  block(bgy, K, .06, .5, .06, .55, 1.15, .38); const sw = new THREE.Mesh(new THREE.TorusGeometry(.16, .03, 6, 12), K); sw.position.set(.5, 1.42, .38); sw.rotation.y = Math.PI / 2; sw.rotation.x = .5; bgy.add(sw);
  block(bgy, C('#ffd84a'), .06, .18, .3, 1.98, .9, .45); block(bgy, C('#ffd84a'), .06, .18, .3, 1.98, .9, -.45);
  [[-1.05, .95], [-1.05, -.95], [1.1, .95], [1.1, -.95]].forEach(([x, z]) => { const w = new THREE.Group(); w.position.set(x, .55, z); bgy.add(w); const cy = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .42, 14), C('#151515')); cy.rotation.x = Math.PI / 2; w.add(cy); block(w, C('#bbbbbb'), .7, .14, .44, 0, 0, 0); bWh.push(w); });
  const lb = pixTex(128, 40, g => { g.fillStyle = '#d63a3a'; g.fillRect(0, 0, 128, 40); g.fillStyle = '#fff'; g.font = '900 28px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BRO 🏜️', 64, 22); }, true); plane(bgy, new THREE.MeshBasicMaterial({ map: lb }), 1.1, .3, .1, .76, .76); }
// ===== ÇÖL =====
const dsG = new THREE.Group(); dsG.position.set(DSX, 0, 0); scene.add(hid(dsG));
const dSand = pixTex(16, 16, (g, w, h) => noisy(g, w, h, [232, 196, 128], 22)); dSand.wrapS = dSand.wrapT = THREE.RepeatWrapping; dSand.repeat.set(400, 400);
const dunM = L(dSand), dunM2 = new THREE.MeshLambertMaterial({ color: '#d9ad6a' });
{ block(dsG, dunM, 3000, .4, 3000, 0, -.2, 0); const sg = new THREE.SphereGeometry(1, 16, 10);
  for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(sg, i % 2 ? dunM2 : dunM); const z = (hash(i * 3) > .5 ? 1 : -1) * (16 + hash(i * 5) * 160), x = (hash(i * 7) - .5) * 500; m.position.set(x, -1.5, z); m.scale.set(14 + hash(i) * 26, 5 + hash(i * 11) * 9, 10 + hash(i * 13) * 18); dsG.add(m); }
  for (let k = 0; k < 5; k++) { const m = new THREE.Mesh(sg, dunM); m.position.set(-26 + k * 8, -.35, 0); m.scale.set(2.2, .75, 3.5); dsG.add(m); }
  for (let i = 0; i < 26; i++) { const x = (hash(i * 17) - .5) * 160, z = (hash(i * 19) > .5 ? 1 : -1) * (9 + hash(i * 23) * 50); const h = 1.6 + hash(i) * 1.6, CG = C(i % 2 ? '#3f8f3f' : '#4fa04f'); block(dsG, CG, .45, h, .45, x, h / 2, z); block(dsG, CG, .3, .7, .3, x + .45, h * .55, z); block(dsG, CG, .3, .5, .3, x + .58, h * .55 + .45, z); block(dsG, CG, .3, .6, .3, x - .45, h * .4, z); block(dsG, CG, .3, .45, .3, x - .58, h * .4 + .45, z); }
  const sn = new THREE.Mesh(new THREE.SphereGeometry(9, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff1a0', fog: false })); sn.position.set(-30, 48, -150); dsG.add(sn); const sg2 = new THREE.Mesh(new THREE.SphereGeometry(14, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffd060', transparent: true, opacity: .35, fog: false })); sg2.position.copy(sn.position); dsG.add(sg2); }
// vaha (serap)
const oas = new THREE.Group(); scene.add(hid(oas)); const oaM = [];
{ const mk = c => { const m = new THREE.MeshLambertMaterial({ color: c, transparent: true }); oaM.push(m); return m; };
  const w = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, .08, 24), mk('#3aa8e8')); w.position.y = .05; oas.add(w); const gr = new THREE.Mesh(new THREE.CylinderGeometry(8.4, 8.4, .06, 24), mk('#5fae3f')); gr.position.y = .03; oas.add(gr);
  const TR = mk('#8b5a2b'), LF = mk('#2e9d4f'); [[-6, -3], [6, -2], [-3, -7], [4, -7.5]].forEach(([x, z]) => { for (let k = 0; k < 7; k++) block(oas, TR, .35, .6, .35, x + k * .07, .3 + k * .58, z); for (let k = 0; k < 6; k++) { const lf = block(oas, LF, 2.2, .1, .5, x + .4 + Math.cos(k * 1.05) * .9, 4.2, z + Math.sin(k * 1.05) * .9); lf.rotation.y = -k * 1.05; lf.rotation.z = .3; } }); }
// deve
const cml = new THREE.Group(); scene.add(hid(cml)); const cLeg = []; let cNeck, cHead, cJaw;
{ const CM = C('#c89a5a'), CD = C('#a87a40');
  block(cml, CM, 2.0, .9, .9, 0, 2.0, 0); block(cml, CD, .9, .6, .75, -.1, 2.7, 0); block(cml, CM, .4, .4, .3, -1.1, 2.05, 0);
  [[.7, .3], [.7, -.3], [-.7, .3], [-.7, -.3]].forEach(([x, z]) => { const l = new THREE.Group(); l.position.set(x, 1.6, z); cml.add(l); block(l, CM, .22, 1.6, .22, 0, -.8, 0); block(l, CD, .3, .1, .3, 0, -1.58, 0); cLeg.push(l); });
  cNeck = new THREE.Group(); cNeck.position.set(.85, 2.2, 0); cml.add(cNeck); block(cNeck, CM, .32, 1.2, .32, 0, .6, 0);
  cHead = new THREE.Group(); cHead.position.set(0, 1.2, 0); cNeck.add(cHead); block(cHead, CM, .75, .36, .36, .25, .05, 0); block(cHead, CD, .12, .16, .1, -.05, .3, .12); block(cHead, CD, .12, .16, .1, -.05, .3, -.12);
  block(cHead, C('#111'), .08, .08, .02, .15, .12, .19); block(cHead, C('#111'), .08, .08, .02, .15, .12, -.19); block(cHead, C('#fff'), .04, .04, .02, .17, .14, .2);
  cJaw = new THREE.Group(); cJaw.position.set(.1, -.12, 0); cHead.add(cJaw); block(cJaw, CD, .55, .12, .3, .28, -.04, 0); }
// efekt havuzları
const puf = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), bM('#ffffff')); scene.add(m); puf.push(hid(m)); }
const stm = []; for (let i = 0; i < 150; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: i % 3 ? '#d9b070' : '#c49050', transparent: true })); scene.add(m); stm.push(hid(m)); }
const swd = []; for (let i = 0; i < 10; i++) swd.push(hid(block(scene, new THREE.MeshBasicMaterial({ color: '#7fd0ff' }), .07, .11, .07, 0, 0, 0)));
const sparkS = []; for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#ffe08a' })); scene.add(s); sparkS.push(hid(s)); }
const btl = new THREE.Group(); scene.add(hid(btl)); block(btl, new THREE.MeshLambertMaterial({ color: '#8fd8ff', transparent: true, opacity: .7 }), .16, .4, .16, 0, 0, 0); block(btl, C('#2e86de'), .09, .08, .09, 0, .24, 0);
// tablet
const tab = new THREE.Group(); scene.add(hid(tab)); const tabC = kCan(160, 100); block(tab, C('#222'), .5, .34, .03, 0, 0, 0); { const m = new THREE.MeshBasicMaterial({ map: tabC.t, side: THREE.DoubleSide }); plane(tab, m, .46, .3, 0, 0, .017); plane(tab, m, .46, .3, 0, 0, -.017, Math.PI); }
tabC.draw('j', (g, W, H) => { txtS(g, W, H, '#ff7ac8', [['JENNY', 34], ['MOD 💖', 26]]); });
// araba yolu
const X0 = DSX - 30 + 42.56 + 4.8;
const bxD = t => { if (t < 9.0) return DSX - 30 + 16 * (t - 6.34); const u = Math.min(t - 9, .6); return DSX - 30 + 42.56 + 16 * (u - u * u / 1.2); };
