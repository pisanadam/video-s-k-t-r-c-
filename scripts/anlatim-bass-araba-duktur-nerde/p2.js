// ===== ARABA =====
const STX = GX + 6000, X2 = STX + 60;
const arb = new THREE.Group(); scene.add(hid(arb)); const spk = [], arbW = []; let wsh;
{ const P = C('#6a2bd6'), K = C('#151515');
  block(arb, P, 3.9, .65, 1.8, 0, .62, 0); block(arb, P, 1.2, .3, 1.8, 1.35, 1.05, 0); block(arb, C('#4a1aa6'), 3.92, .12, 1.82, 0, .86, 0);
  wsh = block(arb, new THREE.MeshLambertMaterial({ color: '#9fdcff', transparent: true, opacity: .55 }), .06, .55, 1.6, .7, 1.45, 0); wsh.rotation.z = .35;
  [-.42, .42].forEach(z => { block(arb, C('#222'), .55, .15, .6, -.15, .95, z); block(arb, C('#222'), .12, .7, .6, -.45, 1.3, z); });
  block(arb, C('#333'), .3, .3, 1.5, .55, 1.05, 0); const sw = new THREE.Mesh(new THREE.TorusGeometry(.17, .035, 6, 14), K); sw.position.set(.4, 1.35, -.42); sw.rotation.y = Math.PI / 2; sw.rotation.x = .45; arb.add(sw);
  block(arb, C('#111'), 1.1, 1.05, 1.75, -1.4, 1.42, 0);
  [[-1.4, 1.75, .88], [-1.4, 1.15, .88], [-1.4, 1.75, -.88], [-1.4, 1.15, -.88]].forEach(([x, y, z]) => { const g = new THREE.Group(); g.position.set(x, y, z); arb.add(g); const c1 = new THREE.Mesh(new THREE.CylinderGeometry(.27, .2, .08, 16), C('#3a3a3a')); c1.rotation.x = Math.PI / 2; g.add(c1); const c2 = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .1, 12), C('#b06cff')); c2.rotation.x = Math.PI / 2; c2.position.z = Math.sign(z) * .03; g.add(c2); spk.push(g); });
  [[-1.2, .9], [-1.2, -.9], [1.25, .9], [1.25, -.9]].forEach(([x, z]) => { const w = new THREE.Group(); w.position.set(x, .38, z); arb.add(w); const cy = new THREE.Mesh(new THREE.CylinderGeometry(.38, .38, .3, 14), K); cy.rotation.x = Math.PI / 2; w.add(cy); block(w, C('#c0c0c0'), .5, .1, .32, 0, 0, 0); arbW.push(w); });
  block(arb, new THREE.MeshBasicMaterial({ color: '#fff7c2' }), .05, .16, .35, 1.96, .72, .55); block(arb, new THREE.MeshBasicMaterial({ color: '#fff7c2' }), .05, .16, .35, 1.96, .72, -.55);
  const lb = pixTex(160, 40, g => { g.fillStyle = '#111'; g.fillRect(0, 0, 160, 40); g.fillStyle = '#b06cff'; g.font = '900 26px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BRO BASS 🔊', 80, 22); }, true); plane(arb, new THREE.MeshBasicMaterial({ map: lb }), 1.3, .33, -.2, .62, .91); }
// ===== TIR =====
const tir = new THREE.Group(); scene.add(hid(tir));
{ const R = C('#c0392b'); block(tir, R, 2.4, 2.6, 2.5, 3.6, 1.9, 0); block(tir, new THREE.MeshBasicMaterial({ color: '#1b2733' }), .05, 1.0, 2.2, 4.81, 2.5, 0); block(tir, C('#bbbbbb'), .1, .8, 1.8, 4.85, 1.2, 0); block(tir, C('#dddddd'), 8.2, 3.0, 2.5, -1.8, 2.3, 0); block(tir, C('#555'), 9.5, .4, 2.0, -.6, .75, 0);
  block(tir, C('#bbbbbb'), .5, .15, .15, 3.4, 3.3, .6); block(tir, C('#bbbbbb'), .5, .15, .15, 3.4, 3.3, -.6);
  [4.0, 2.2, -2.5, -4.6].forEach(x => [1.15, -1.15].forEach(z => { const cy = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .4, 14), C('#151515')); cy.rotation.x = Math.PI / 2; cy.position.set(x, .55, z); tir.add(cy); }));
  const tl = pixTex(256, 64, g => { g.fillStyle = '#dddddd'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#c0392b'; g.font = '900 38px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DÜÜT LOJİSTİK', 128, 34); }, true); plane(tir, new THREE.MeshBasicMaterial({ map: tl }), 6, 1.5, -1.8, 2.4, 1.26); }
// ===== MAHALLE + OKUL =====
const mhG = new THREE.Group(); mhG.position.set(STX, 0, 0); scene.add(hid(mhG)); const zil2 = new THREE.Group(); const winS = [];
{ block(mhG, C('#5f9e3f'), 3000, .2, 3000, 0, -.2, 0); block(mhG, C('#3a3a3e'), 600, .1, 8, 0, .0, 0); for (let i = -60; i < 120; i++) block(mhG, new THREE.MeshBasicMaterial({ color: '#f4f4f4' }), 2, .02, .18, i * 4, .04, 0);
  block(mhG, C('#bdbdbd'), 3000, .25, 2.2, 0, .1, -5.1); block(mhG, C('#bdbdbd'), 3000, .25, 2.2, 0, .1, 5.1);
  const HC2 = ['#e8b4a0', '#a0c8e8', '#e8e0a0', '#c8a0e8', '#a0e8b4'];
  for (let i = 0; i < 9; i++) { const x = -40 + i * 11; if (x > 44 && x < 76) continue; const h = 4 + hash(i) * 2; block(mhG, C(HC2[i % 5]), 8, h, 6, x, h / 2, -11); const rf = block(mhG, C('#a0442c'), 8.4, .4, 6.4, x, h + .2, -11); for (let k = 0; k < 3; k++) block(mhG, new THREE.MeshBasicMaterial({ color: '#bfe6ff' }), 1.2, 1.0, .05, x - 2.5 + k * 2.5, h - 1.4, -7.98); }
  for (let i = 0; i < 12; i++) { const x = -45 + i * 12, z = 9 + hash(i) * 4; block(mhG, C('#6b4423'), .4, 2.4, .4, x, 1.2, z); block(mhG, C('#2f7d32'), 2.2, 1.8, 2.2, x, 3.0, z); }
  // okul
  const OK = new THREE.Group(); OK.position.x = 60; mhG.add(OK); block(OK, C('#efe0b0'), 26, 7.5, 6, 0, 3.75, -13); block(OK, C('#c0392b'), 26.4, .5, 6.4, 0, 7.6, -13);
  for (let r = 0; r < 2; r++) for (let k = 0; k < 9; k++) { if (r === 0 && k === 5) continue; winS.push(block(OK, new THREE.MeshBasicMaterial({ color: '#bfe6ff' }), 1.6, 1.4, .05, -10 + k * 2.5, 2.0 + r * 2.8, -9.98)); }
  block(OK, C('#4a2a14'), 2.0, 2.8, .1, 2.5, 1.4, -9.96); const st = pixTex(256, 64, g => { g.fillStyle = '#1b4a8a'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#fff'; g.font = '900 36px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('🏫 OKUL', 128, 34); }, true); plane(OK, new THREE.MeshBasicMaterial({ map: st }), 4, 1, 0, 6.6, -9.94);
  block(OK, C('#d0d0d0'), 28, .1, 5, 0, .02, -7.3); for (let k = -6; k <= 6; k++) if (k !== 1 && k !== 2) block(OK, C('#2e6b9e'), .1, 1.0, .1, k * 2, .5, -4.8);
  zil2.position.set(2.5, 3.3, -9.9); OK.add(zil2); { const d = new THREE.Mesh(new THREE.SphereGeometry(.32, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), C('#d63a3a')); d.rotation.x = Math.PI / 2; zil2.add(d); } }
// öğrenciler
const ppl = []; const PC = ['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71', '#ff8ac8', '#e67e22', '#1abc9c'], PS = ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'];
for (let i = 0; i < 16; i++) { const g = new THREE.Group(); scene.add(hid(g)); const sh = C(PC[i % 8]);
  block(g, C('#2c3e50'), .44, .5, .26, 0, .25, 0); block(g, sh, .5, .6, .3, 0, .8, 0); block(g, C(PS[i % 4]), .42, .42, .42, 0, 1.32, 0); block(g, C(['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i % 4]), .44, .12, .44, 0, 1.54, 0); block(g, C('#111'), .06, .06, .02, -.1, 1.36, .22); block(g, C('#111'), .06, .06, .02, .1, 1.36, .22);
  const mo = block(g, C('#5a1a1a'), .14, .04, .02, 0, 1.22, .22);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, sh, .16, .55, .16, 0, -.25, 0); block(aR, sh, .16, .55, .16, 0, -.25, 0); g.userData = { aL, aR, mo, ms: mo.scale.clone() }; ppl.push(g); }
// SOS cihazı
const sosT = pixTex(96, 48, g => { g.fillStyle = '#ffd84a'; g.fillRect(0, 0, 96, 48); g.fillStyle = '#b00000'; g.font = '900 34px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SOS', 48, 26); }, true);
const sos = new THREE.Group(); scene.add(hid(sos)); const sosBtnM = new THREE.MeshBasicMaterial({ color: '#c01010' }); let sosBtn;
{ block(sos, C('#ffcc1a'), .3, .38, .1, 0, 0, 0); plane(sos, new THREE.MeshBasicMaterial({ map: sosT }), .24, .12, 0, .11, .051); sosBtn = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .05, 16), sosBtnM); sosBtn.rotation.x = Math.PI / 2; sosBtn.position.set(0, -.05, .07); sos.add(sosBtn); block(sos, C('#333'), .02, .14, .02, .1, .25, 0); }
// şok cihazı pedleri
const pads = []; for (let i = 0; i < 2; i++) { const g = new THREE.Group(); scene.add(hid(g)); block(g, C('#333'), .12, .2, .12, 0, 0, 0); block(g, C('#ffd84a'), .2, .04, .16, 0, -.11, 0); pads.push(g); }
// efekt havuzları
const puf = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), bM('#ffffff')); scene.add(m); puf.push(hid(m)); }
const flmB = []; for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(.07, .22, 5), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ff6a1a' : '#ffd84a', transparent: true })); scene.add(m); flmB.push(hid(m)); }
const bGlow2 = hid(block(scene, new THREE.MeshBasicMaterial({ color: '#ff2020', transparent: true, opacity: .8 }), .4, .2, .04, 0, 0, 0));
const sparkS = []; for (let i = 0; i < 8; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#ffe08a' })); scene.add(s); sparkS.push(hid(s)); }
