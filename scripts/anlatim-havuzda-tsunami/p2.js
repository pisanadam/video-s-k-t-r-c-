// ===== HAVUZ =====
const HVX = GX + 18000; const B3 = (x, y, z) => V3(HVX + x, y, z);
const hvG = new THREE.Group(); hvG.position.set(HVX, 0, 0); scene.add(hid(hvG));
const sgT2 = (w, h, bg, txt, col, sz) => pixTex(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = col; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 2); }, true);
const PW = 16, PD = 9, PDEP = 2.2;
{ const TL = L(pixTex(16, 16, (g, w, h) => { g.fillStyle = '#e8e4dc'; g.fillRect(0, 0, w, h); g.fillStyle = '#cfc9bd'; g.fillRect(0, 7, 16, 1); g.fillRect(7, 0, 1, 16); }));
  TL.map.wrapS = TL.map.wrapT = THREE.RepeatWrapping; TL.map.repeat.set(8, 8);
  block(hvG, C('#5f9e3f'), 3000, .2, 1500, 0, -.25, 754.5); block(hvG, C('#5f9e3f'), 3000, .2, 1500, 0, -.25, -754.5); block(hvG, C('#5f9e3f'), 1500, .2, 9, 758, -.25, 0); block(hvG, C('#5f9e3f'), 1500, .2, 9, -758, -.25, 0);
  block(hvG, TL, 40, .3, 13, 0, -.15, PD / 2 + 6.5); block(hvG, TL, 40, .3, 10, 0, -.15, -PD / 2 - 5); block(hvG, TL, 12, .3, PD, -PW / 2 - 6, -.15, 0); block(hvG, TL, 12, .3, PD, PW / 2 + 6, -.15, 0);
  const PT = C('#5ec0e8'); block(hvG, PT, PW, .1, PD, 0, -PDEP, 0); block(hvG, PT, PW, PDEP, .1, 0, -PDEP / 2, PD / 2); block(hvG, PT, PW, PDEP, .1, 0, -PDEP / 2, -PD / 2); block(hvG, PT, .1, PDEP, PD, PW / 2, -PDEP / 2, 0); block(hvG, PT, .1, PDEP, PD, -PW / 2, -PDEP / 2, 0);
  for (let k = 0; k < 4; k++) block(hvG, C('#2a6fa8'), PW - .4, .02, .25, 0, -PDEP + .06, -3 + k * 2);
  block(hvG, C('#f4f4f4'), PW + .6, .12, .3, 0, .02, PD / 2 + .15); block(hvG, C('#f4f4f4'), PW + .6, .12, .3, 0, .02, -PD / 2 - .15); block(hvG, C('#f4f4f4'), .3, .12, PD, PW / 2 + .15, .02, 0); block(hvG, C('#f4f4f4'), .3, .12, PD, -PW / 2 - .15, .02, 0);
  // şezlong + şemsiye
  for (let i = 0; i < 5; i++) { const x = -6 + i * 3.6; block(hvG, C(['#ff8ac8', '#3bd1ff', '#ffd84a', '#7dff5a', '#ff9f1a'][i]), 1, .15, 2.2, x, .35, 8.5); block(hvG, C('#ddd'), .9, .5, .15, x, .55, 7.5); block(hvG, C('#ddd'), .08, 2.6, .08, x + 1.1, 1.3, 8.3);
    const um = new THREE.Mesh(new THREE.ConeGeometry(1.4, .6, 8), C(['#ff3b3b', '#ffffff', '#3b8bff', '#ffd84a', '#ff8ac8'][i])); um.position.set(x + 1.1, 2.8, 8.3); hvG.add(um); }
  // ağaçlar, duvar
  for (let i = 0; i < 12; i++) { const x = -24 + i * 4.4, z = -12 - hash(i) * 2; block(hvG, C('#8a6a3a'), .4, 4, .4, x, 2, z); for (let k = 0; k < 4; k++) { const f = block(hvG, C('#3f9a3a'), 2.4, .2, .6, x + Math.cos(k * 1.57) * 1, 4.0, z + Math.sin(k * 1.57) * 1); f.rotation.y = k * 1.57; f.rotation.z = -.3; } }
  block(hvG, C('#f0e6d0'), 50, 3, .5, 0, 1.5, -16); plane(hvG, new THREE.MeshBasicMaterial({ map: sgT2(512, 80, '#2f6fb0', '🏊 YAZ HAVUZU 🌴', '#fff', 54) }), 8, 1.25, 4, 2.0, -15.7);
  for (let i = 0; i < 12; i++) { const x = -55 + i * 10, h = 10 + hash(i * 3) * 14; block(hvG, C(['#c8b8a0', '#a8b8c8', '#d0c0e0'][i % 3]), 7, h, 6, x, h / 2, -40); } }
// su
const wtr = block(hvG, new THREE.MeshLambertMaterial({ color: '#3fb6f0', transparent: true, opacity: .72, emissive: '#0a3a5a' }), PW - .1, 1, PD - .1, 0, 0, 0);
// atlama kulesi
const TWX = -PW / 2 - 1.6, TWH = 12;
{ const W = C('#f4f4f4'), R = C('#d63a3a'); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => block(hvG, W, .25, TWH, .25, TWX + a * 1.0, TWH / 2, b * 1.0));
  for (let y = 2; y < TWH; y += 2.5) { block(hvG, R, 2.2, .15, .15, TWX, y, 1.0); block(hvG, R, 2.2, .15, .15, TWX, y, -1.0); }
  for (let y = .4; y < TWH; y += .45) block(hvG, C('#bbb'), .9, .07, .07, TWX, y, 1.35); block(hvG, C('#bbb'), .07, TWH, .07, TWX - .45, TWH / 2, 1.35); block(hvG, C('#bbb'), .07, TWH, .07, TWX + .45, TWH / 2, 1.35);
  block(hvG, C('#2f6fb0'), 2.6, .3, 2.6, TWX, TWH, 0); block(hvG, C('#4aa3ff'), 3.6, .14, .9, TWX + 2.9, TWH + .05, 0); block(hvG, W, 2.6, .9, .08, TWX, TWH + .6, -1.3);
  plane(hvG, new THREE.MeshBasicMaterial({ map: sgT2(256, 64, '#d63a3a', '12 METRE ⚠️', '#fff', 40) }), 2.2, .55, TWX, TWH - .6, 1.06); }
const TIP = B3(TWX + 4.4, TWH + .12, 0);
// cankurtaran sandalyesi
const LGP = B3(3, 0, -PD / 2 - 1.2);
{ [[-.6, -.4], [.6, -.4], [-.6, .4], [.6, .4]].forEach(([a, b]) => block(hvG, C('#f4f4f4'), .12, 2.6, .12, 3 + a, 1.3, -PD / 2 - 1.2 + b)); block(hvG, C('#d63a3a'), 1.4, .15, 1.0, 3, 2.6, -PD / 2 - 1.2); block(hvG, C('#d63a3a'), 1.4, 1.0, .12, 3, 3.1, -PD / 2 - 1.7);
  plane(hvG, new THREE.MeshBasicMaterial({ map: sgT2(256, 64, '#d63a3a', 'CANKURTARAN', '#fff', 36) }), 1.4, .35, 3, 1.6, -PD / 2 - .78); }
block(usta.body, C('#d63a3a'), .54, .62, .29, 0, 1.15, 0); block(usta.body, C('#ffffff'), .2, .2, .3, 0, 1.2, 0);
const dud = new THREE.Group(); scene.add(hid(dud)); block(dud, C('#c0c0c0'), .08, .06, .14, 0, 0, 0);
// yüzücüler
const mkP = (shirt, skin, hair) => { const g = new THREE.Group(); scene.add(hid(g)); const sh = C(shirt);
  const lL = new THREE.Group(), lR = new THREE.Group(); lL.position.set(-.11, .5, 0); lR.position.set(.11, .5, 0); g.add(lL); g.add(lR); block(lL, C(skin), .2, .5, .24, 0, -.25, 0); block(lR, C(skin), .2, .5, .24, 0, -.25, 0);
  block(g, sh, .5, .6, .3, 0, .8, 0); block(g, C(skin), .42, .42, .42, 0, 1.32, 0); block(g, C(hair), .44, .12, .44, 0, 1.54, 0); block(g, C('#111'), .06, .06, .02, -.1, 1.36, .22); block(g, C('#111'), .06, .06, .02, .1, 1.36, .22);
  const mo = block(g, C('#5a1a1a'), .14, .04, .02, 0, 1.22, .22);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, C(skin), .16, .55, .16, 0, -.25, 0); block(aR, C(skin), .16, .55, .16, 0, -.25, 0);
  g.userData = { aL, aR, lL, lR, mo, ms: mo.scale.clone() }; return g; };
const swm = []; for (let i = 0; i < 6; i++) swm.push(mkP(['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71', '#ff8ac8'][i], ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'][i % 4], ['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i % 4]));
const SWP = [[-4, -2.5], [-1, 2.2], [2.5, -1.5], [5, 2.5], [-5.5, 2], [4.5, -3]];
const ring2 = new THREE.Mesh(new THREE.TorusGeometry(.5, .18, 8, 20), C('#ff6a1a')); scene.add(hid(ring2)); ring2.rotation.x = Math.PI / 2;
const duck = new THREE.Group(); scene.add(hid(duck)); block(duck, C('#ffd84a'), .5, .35, .7, 0, .17, 0); block(duck, C('#ffd84a'), .3, .3, .3, 0, .5, .2); block(duck, C('#ff8a1a'), .14, .06, .16, 0, .45, .42);
const fish = new THREE.Group(); scene.add(hid(fish)); block(fish, C('#ff8a1a'), .16, .3, .5, 0, 0, 0); { const tl = block(fish, C('#ff6a1a'), .06, .3, .2, 0, 0, -.32); tl.rotation.x = .785; block(fish, C('#111'), .17, .05, .05, 0, .06, .16); }
// efektler
const wp = []; for (let i = 0; i < 90; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshLambertMaterial({ color: i % 3 ? '#7fd3ff' : '#e8f8ff', transparent: true, opacity: .8, depthWrite: false })); scene.add(m); wp.push(hid(m)); }
const sprk = []; for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#ffe08a' })); scene.add(s); sprk.push(hid(s)); }
