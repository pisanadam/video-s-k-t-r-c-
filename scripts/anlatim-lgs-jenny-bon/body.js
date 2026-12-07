const LX = 18000, AX = LX + 40, HX = LX + 80, QX = LX + 120;
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const signM = (txt, bg, fg, w = 512, h = 128, sz = 70) => { const o = kCan(w, h); o.draw('s', (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = fg; g.font = `900 ${sz}px "DejaVu Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, W / 2, H / 2 + 4); }); return new THREE.MeshBasicMaterial({ map: o.t }); };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const flatP = (par, mat, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); par.add(m); return m; };
const jen = (g, W, H, f, sz) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = f % 2 ? '#ff5fb0' : '#ff7cc0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(hash(i + f * 31) * W, hash(i * 7 + f) * H, W / 26, W / 26); } g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = sz / 6; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.strokeText('JENNY MOD', W / 2, H / 2); g.fillText('JENNY MOD', W / 2, H / 2); };
const T0 = (g, W, H, bg) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; };
const sets = [];
const wood = pixTex(32, 32, g => { for (let i = 0; i < 4; i++) { g.fillStyle = ['#b07a45', '#a06d3c', '#b8844f', '#9a673a'][i]; g.fillRect(0, i * 8, 32, 8); } }); wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(5, 4);
// ===== ODA =====
const odaG = new THREE.Group(); odaG.position.x = LX; scene.add(odaG); sets.push(hid(odaG));
{ block(odaG, L(wood), 10, .1, 8, 0, -.05, 0); const WL = C('#9fc4e8'); block(odaG, WL, 10, 4, .2, 0, 2, -3.1); block(odaG, WL, .2, 4, 8, -5, 2, 0); block(odaG, WL, .2, 4, 8, 5, 2, 0); block(odaG, C('#dfe8f0'), 10, .1, 8, 0, 4, 0);
  block(odaG, C('#6b4a2a'), .1, 2.6, 1.3, -4.92, 1.3, 1.0); block(odaG, C('#3f6fb3'), 2.2, .5, 1.3, -3.4, .25, -2.2); block(odaG, C('#ffffff'), 2.2, .12, 1.3, -3.4, .56, -2.2); block(odaG, C('#ffffff'), .5, .15, 1.0, -4.2, .66, -2.2);
  block(odaG, C('#c79a5b'), 2.0, .08, .9, 1.5, .78, -2.5); [[-.92, -.4], [.92, -.4], [-.92, .4], [.92, .4]].forEach(([a, b]) => block(odaG, C('#555'), .06, .78, .06, 1.5 + a, .39, -2.5 + b)); block(odaG, C('#2f5fb3'), .55, .07, .5, 1.5, .45, -1.75); block(odaG, C('#2f5fb3'), .55, .55, .07, 1.5, .75, -1.5);
  block(odaG, C('#222'), 1.1, .7, .06, 1.5, 1.3, -2.75); block(odaG, C('#222'), .1, .3, .1, 1.5, .95, -2.75); block(odaG, C('#ddd'), .6, .04, .2, 1.5, .84, -2.3); block(odaG, C('#333'), .12, .04, .18, 2.05, .84, -2.3);
  block(odaG, C('#8b5a2b'), .4, .06, 1.6, 4.75, 1.6, -1.0); block(odaG, C('#8b5a2b'), .4, .06, 1.6, 4.75, 2.3, -1.0); [['#e74c3c', -.6], ['#f1c40f', -.4], ['#2ecc71', -.15], ['#3498db', .3], ['#9b59b6', .5]].forEach(([c, z]) => block(odaG, C(c), .3, .55, .14, 4.75, 1.92, -1.0 + z));
  plane(odaG, signM('MATEMATİK', '#d32f2f', '#fff', 256, 64, 26), .5, .14, 4.58, 1.92, -1.05, -Math.PI / 2);
  for (let i = 0; i < 6; i++) { const m = block(odaG, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .55 }), .01, .01, .7, 4.52, 1.65 + i * .11, -1.05); m.rotation.x = (i - 2.5) * .35; } }
const calT = kCan(256, 256); calT.draw('c', (g, W, H) => { T0(g, W, H, '#fff'); g.fillStyle = '#d32f2f'; g.fillRect(0, 0, W, 60); g.fillStyle = '#fff'; g.font = '900 34px "DejaVu Sans",sans-serif'; g.fillText('LGS', W / 2, 32); g.fillStyle = '#111'; g.font = '900 96px "DejaVu Sans",sans-serif'; g.fillText('30', W / 2, 140); g.font = '900 30px "DejaVu Sans",sans-serif'; g.fillText('GÜN KALDI', W / 2, 220); });
plane(odaG, new THREE.MeshBasicMaterial({ map: calT.t }), .7, .7, -.6, 2.3, -2.98);
const monT = kCan(384, 240); const monS = plane(odaG, new THREE.MeshBasicMaterial({ map: monT.t }), 1.0, .62, 1.5, 1.3, -2.715);
const monL = new THREE.PointLight('#ff4fa8', 0, 8, 1.3); monL.position.set(LX + 1.5, 1.4, -1.6); scene.add(monL);
const drawGame = (g, W, H, f) => { T0(g, W, H, '#ffc6e6'); g.fillStyle = '#ff8ac8'; g.fillRect(0, H * .68, W, H * .32); g.fillStyle = '#ffffff'; g.fillRect(0, H * .74, W, 6);
  for (let i = 0; i < 9; i++) { g.fillStyle = ['#ff4f9a', '#ffd84a', '#5fd3ff', '#7cff6a', '#b26bff'][i % 5]; g.beginPath(); g.arc((i * 47 + f * 9) % W, 70 + hash(i) * 60 + Math.sin(f + i) * 10, 9, 0, 7); g.fill(); }
  for (let i = 0; i < 3; i++) { const x = 90 + i * 110, dead = (f + i) % 6 < 3; g.fillStyle = dead ? '#c0392b' : '#3f51b5'; if (dead) g.fillRect(x - 22, H * .62, 44, 18); else g.fillRect(x - 10, H * .44, 20, 44); }
  const jy = Math.abs(Math.sin(f * .7)) * 60; g.fillStyle = '#ffd84a'; g.fillRect(180, H * .38 - jy, 22, 44); g.fillStyle = '#fff'; g.fillRect(203, H * .27 - jy, 5, 34); g.fillStyle = '#ff4f9a'; g.beginPath(); g.arc(206, H * .24 - jy, 16, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(198, H * .23 - jy, 16, 4);
  g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = 5; g.font = '900 34px Impact,"DejaVu Sans",sans-serif'; g.strokeText('JENNY BON 🍬', W / 2, 30); g.fillText('JENNY BON 🍬', W / 2, 30); g.fillStyle = '#ffd84a'; g.font = '900 20px "DejaVu Sans",sans-serif'; g.strokeText('BONBON: ' + (90 + f % 10), W - 85, 70); g.fillText('BONBON: ' + (90 + f % 10), W - 85, 70); };
// ===== ARENA =====
const arena = new THREE.Group(); arena.position.x = AX; scene.add(arena); sets.push(hid(arena));
{ const grass = pixTex(16, 16, g => { g.fillStyle = '#ff9fd0'; g.fillRect(0, 0, 16, 16); for (let i = 0; i < 20; i++) { g.fillStyle = ['#ffffff', '#ffd84a', '#5fd3ff', '#ff4f9a'][i % 4]; g.fillRect(Math.floor(hash(i * 3) * 16), Math.floor(hash(i * 5) * 16), 2, 2); } }); grass.wrapS = grass.wrapT = THREE.RepeatWrapping; grass.repeat.set(12, 12);
  block(arena, L(grass), 14, .2, 14, 0, -.1, 0); block(arena, C('#fff3f8'), 14, 2.5, 14, 0, -1.45, 0); block(arena, C('#8a4a2a'), 10, 2, 10, 0, -3.6, 0); block(arena, C('#ff7cc0'), 5, 2, 5, 0, -5.4, 0);
  for (let i = 0; i < 8; i++) block(arena, C('#ffd0ec'), 3 + hash(i) * 3, .6, 2 + hash(i * 2) * 2, -25 + hash(i * 3) * 50, 6 + hash(i * 5) * 6, -25 + hash(i * 7) * 30);
  [[-5, -5], [5, -5], [-5, 5], [5, 5]].forEach(([x, z]) => { block(arena, C('#ffffff'), .25, 2.2, .25, x, 1.1, z); const lp = new THREE.Mesh(new THREE.SphereGeometry(.9, 16, 12), C(['#ff4f9a', '#5fd3ff', '#ffd84a', '#7cff6a'][(x > 0) * 2 + (z > 0)])); lp.position.set(x, 2.9, z); lp.scale.z = .35; arena.add(lp); }); }
const maceG = new THREE.Group(); sen.armR.add(maceG); hid(maceG); block(maceG, C('#ffffff'), .07, .75, .07, 0, -.95, 0); { const ball = new THREE.Mesh(new THREE.SphereGeometry(.3, 16, 12), new THREE.MeshLambertMaterial({ color: '#ff4f9a', emissive: '#5a0f30' })); ball.position.set(0, -1.55, 0); maceG.add(ball); [-1, 1].forEach(sd => { const w = new THREE.Mesh(new THREE.ConeGeometry(.2, .3, 10), C('#ffd84a')); w.rotation.z = sd * Math.PI / 2; w.position.set(-sd * .42, -1.55, 0); maceG.add(w); }); block(maceG, C('#ffffff'), .62, .07, .07, 0, -1.55, .27); }
const candyP = []; for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), new THREE.MeshLambertMaterial({ color: ['#ff4f9a', '#ffd84a', '#5fd3ff', '#7cff6a', '#b26bff'][i % 5], emissive: '#222' })); scene.add(m); candyP.push(hid(m)); }
// ===== LGS SALONU =====
const salonG = new THREE.Group(); salonG.position.x = HX; scene.add(salonG); sets.push(hid(salonG));
const floorTex = pixTex(64, 64, g => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? '#cfc6b4' : '#bdb3a0'; g.fillRect(i * 8, j * 8, 8, 8); } }); floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping; floorTex.repeat.set(8, 6);
const DESKS = []; [-1.5, 1.5].forEach(z => [-3.3, -1.1, 1.1, 3.3].forEach(x => DESKS.push(V3(x, 0, z))));
{ block(salonG, L(floorTex), 16, .1, 12, 0, -.05, 0); const WL = C('#e8e1cf'); block(salonG, WL, 16, 4, .2, 0, 2, -6.1); block(salonG, WL, 16, 4, .2, 0, 2, 6.1); block(salonG, WL, .2, 4, 12, -8.1, 2, 0); block(salonG, WL, .2, 4, 12, 8.1, 2, 0); block(salonG, C('#d8d2c2'), 16, .1, 12, 0, 4, 0);
  plane(salonG, signM('LGS · SINAV SALONU', '#1d3fb3', '#fff', 768, 128, 64), 5, .85, 0, 2.9, -5.98); block(salonG, C('#fff'), .7, .7, .06, 4.5, 2.9, -5.98); block(salonG, C('#111'), .04, .28, .07, 4.5, 3.0, -5.95); block(salonG, C('#111'), .22, .04, .07, 4.57, 2.9, -5.95);
  plane(salonG, signM('SESSİZ OLUNUZ 🤫', '#c0392b', '#fff', 512, 96, 40), 2.2, .42, -4.5, 2.9, -5.98);
  for (let i = -1; i <= 1; i++) [-2.5, 2.5].forEach(z => block(salonG, new THREE.MeshLambertMaterial({ color: '#fff', emissive: '#fff' }), 2.4, .08, .5, i * 5, 3.94, z));
  DESKS.forEach(p => { const g = new THREE.Group(); g.position.set(p.x, 0, p.z); salonG.add(g); block(g, C('#c79a5b'), 1.1, .08, .65, 0, .78, 0); [[-.48, -.27], [.48, -.27], [-.48, .27], [.48, .27]].forEach(([a, b]) => block(g, C('#555'), .06, .78, .06, a, .39, b)); block(g, C('#2f5fb3'), .55, .07, .5, 0, .45, .65); block(g, C('#2f5fb3'), .55, .55, .07, 0, .75, .9);
    if (p.x !== -1.1 || p.z !== -1.5) { block(g, C('#f4f4f4'), .3, .01, .42, -.2, .825, 0); block(g, C('#ffffff'), .26, .01, .36, .22, .825, 0); } }); }
const AD = V3(HX - 1.1, 0, -1.5);
const bookT = kCan(256, 360), optT = kCan(256, 360);
const drawPage = (g, W, H, smear) => { T0(g, W, H, '#fafafa'); g.fillStyle = '#111'; g.font = '900 22px "DejaVu Sans",sans-serif'; g.textAlign = 'left'; [['1)', 'x² + 3x = 40 ise', 'x kaçtır?'], ['2)', '√(144) + 3³ = ?', ''], ['3)', 'Bir gürz kaç', 'kalp vurur?']].forEach(([n, a, b], i) => { g.fillText(n + ' ' + a, 16, 40 + i * 110); g.font = '700 20px "DejaVu Sans",sans-serif'; g.fillText(b, 46, 70 + i * 110); g.fillText('A) 4  B) 5  C) 8  D) 10', 26, 100 + i * 110); g.font = '900 22px "DejaVu Sans",sans-serif'; });
  if (smear) for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#6b3f1f' : '#7d4a24'; g.beginPath(); g.ellipse(30 + hash(i * 3) * (W - 60), 30 + hash(i * 7) * (H - 60), 18 + hash(i) * 34, 10 + hash(i * 5) * 18, hash(i * 9) * 3, 0, Math.PI * 2); g.fill(); } };
const drawOpt = (g, W, H) => { T0(g, W, H, '#fff7f2'); g.fillStyle = '#d32f2f'; g.fillRect(0, 0, W, 40); g.fillStyle = '#fff'; g.font = '900 20px "DejaVu Sans",sans-serif'; g.fillText('CEVAP KÂĞIDI', W / 2, 21); g.strokeStyle = '#d32f2f'; g.lineWidth = 2;
  for (let r = 0; r < 12; r++) for (let c = 0; c < 4; c++) { g.beginPath(); g.arc(60 + c * 46, 70 + r * 24, 8, 0, Math.PI * 2); g.stroke(); } g.fillStyle = '#d32f2f'; g.font = '700 13px "DejaVu Sans",sans-serif'; ['A', 'B', 'C', 'D'].forEach((l, c) => g.fillText(l, 60 + c * 46, 56)); };
optT.draw('o', drawOpt);
const deskItems = new THREE.Group(); deskItems.position.copy(AD); scene.add(deskItems); hid(deskItems);
const bookBase = block(deskItems, C('#f4f4f4'), .32, .02, .44, -.22, .82, 0); const pageM = flatP(deskItems, new THREE.MeshBasicMaterial({ map: bookT.t }), .3, .42, -.22, .835, 0);
const coverPiv = new THREE.Group(); coverPiv.position.set(-.38, .84, 0); deskItems.add(coverPiv); { const cm = signM('LGS · KİTAPÇIK A', '#1d6b3a', '#fff', 256, 360, 26); const m = new THREE.Mesh(new THREE.PlaneGeometry(.32, .44), cm); m.rotation.x = -Math.PI / 2; m.position.set(.16, .004, 0); coverPiv.add(m); block(coverPiv, C('#1d6b3a'), .32, .006, .44, .16, 0, 0); }
const optM = flatP(deskItems, new THREE.MeshBasicMaterial({ map: optT.t }), .28, .4, .22, .83, 0);
const OPTW = V3(AD.x + .22, .83, AD.z), BOOKW = V3(AD.x - .22, .83, AD.z);
// ===== OKUMA MAKİNESİ =====
const mach = new THREE.Group(); mach.position.x = QX; scene.add(mach); sets.push(hid(mach));
{ block(mach, L(floorTex), 12, .1, 9, 0, -.05, 0); block(mach, C('#c8ccd2'), 12, 4, .2, 0, 2, -3.1); block(mach, C('#c8ccd2'), .2, 4, 9, -6, 2, 0); block(mach, C('#c8ccd2'), .2, 4, 9, 6, 2, 0); }
const machBody = new THREE.Group(); machBody.position.set(1.6, 0, -1.4); mach.add(machBody); block(machBody, C('#6a7a8a'), 1.6, 1.1, 1.0, 0, .55, 0); block(machBody, C('#222'), .7, .04, .2, 0, 1.0, .45);
const machTop = new THREE.Group(); machTop.position.set(1.6, 1.1, -1.4); mach.add(machTop); block(machTop, C('#4a5a6a'), 1.6, .3, 1.0, 0, .15, 0); plane(machTop, signM('OPTİK OKUYUCU', '#4a5a6a', '#fff', 512, 96, 44), 1.3, .24, 0, .15, .505);
const resT = kCan(512, 288); plane(mach, new THREE.MeshBasicMaterial({ map: resT.t }), 3.2, 1.8, -1.6, 2.2, -2.98); block(mach, C('#111'), 3.4, 2.0, .06, -1.6, 2.2, -3.02);
const flyForm = flatP(scene, new THREE.MeshBasicMaterial({ map: optT.t }), .28, .4, 0, 0, 0); hid(flyForm);
// kaka + sansür + ter
const poo = new THREE.Group(); scene.add(poo); hid(poo); const BR = C('#6b3f1f'); [[.5, .14, 0], [.38, .13, .13], [.26, .12, .25], [.12, .1, .35]].forEach(([w, h, y]) => block(poo, BR, w, h, w, 0, y + h / 2, 0));
const censor = new THREE.Sprite(new THREE.SpriteMaterial({ map: pixTex(128, 48, g => { g.fillStyle = '#000'; g.fillRect(0, 0, 128, 48); g.fillStyle = '#fff'; g.font = '900 26px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SANSÜR', 64, 25); }, true), depthTest: false })); censor.renderOrder = 5; scene.add(censor); hid(censor);
const dropsT = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(BOX, new THREE.MeshBasicMaterial({ color: '#7fd0ff' })); scene.add(m); dropsT.push(hid(m)); }
const cheer = (c, t, i = 0) => { c.face('happy'); c.root.position.y = Math.abs(Math.sin(t * 9 + i)) * .35; c.armL.rotation.x = c.armR.rotation.x = -2.9; c.armL.rotation.z = -.3; c.armR.rotation.z = .3; };
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
CAPS_PLACEHOLDER
const JUMP = 12.3, SLAM = 13.35, OPENB = 23.4, FART = 29.62, POO = 32.4, SMEAR = 35.3, FAINT = 37.0, BOOM = 39.5, KAKA = 43.6;
const STAMPS2 = [[2.7, "LGS'YE 30 GÜN ⏳", '#ff3b3b'], [5.0, 'DERS ÇALIŞ! 📚', '#ff3b3b'], [7.3, 'ÇALIŞIYORUM 😇', '#ffffff'], [9.5, 'JENNY BON 🍬', '#ff8ac8'], [SLAM + .02, 'TEK BONBON 🍬💥', '#ffd84a'], [14.2, 'K.O. ☠️', '#ff3b3b'], [15.7, 'JENNY MOD 💗', '#ff8ac8'], [17.7, '0 SAYFA 📕🕸️', '#ffffff'],
  [19.7, 'LGS GÜNÜ 📝', '#7fd0ff'], [25.2, '??? 🤯', '#ffd84a'], [27.0, 'STRES: %100 😰', '#ff3b3b'], [FART + .05, 'OSSSSSSS 💨', '#9ccf5a'], [POO + .05, 'SIÇTI 💩', '#c8884a'], [SMEAR + .05, 'KİTAPÇIK DA 📕💩', '#c8884a'], [FAINT + .05, 'BAYILDI 😵', '#ffffff'], [BOOM + .02, 'BOOM 💥', '#ff7a3d']];
const STU4 = () => [osman, yusuf, extras[0], null, extras[1], extras[2], extras[3], vefa];
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-4);
  if (CARD !== null) return renderCard(t);
  el.title.style.top = ''; el.small.style.top = ''; el.title.style.fontSize = ''; el.title.style.transform = ''; el.title.style.color = ''; el.small.style.fontSize = '';
  all.concat([usta]).forEach(c => { c.reset(); c.root.rotation.order = 'YXZ'; c.root.quaternion.identity(); c.root.scale.setScalar(c === osman ? 1.1 : c === usta ? 1.15 : c === hoca ? 1.13 : c === doc ? 1.05 : c === yusuf ? 1.08 : 1); c.head.rotation.set(0, 0, 0); c.root.visible = false; c.body.rotation.set(0, 0, 0); }); parts.forEach(m => m.visible = false);
  sen.body.children[0].scale.set(1, 1, 1);
  big.visible = false; heli.forEach(m => m.visible = false); heliStr.visible = false; pool.visible = false;
  G.forEach(g => g.visible = false); room.visible = false; gM.visible = false; gO.visible = false; G2.visible = false; G2.position.set(OX, 0, 0); bus.visible = false;
  drops.forEach(m => m.visible = false); splats2.forEach(m => m.visible = false); geyser.forEach(m => m.visible = false); pipeSegs.forEach(([m, j]) => { m.visible = false; j.visible = false; }); tipCap.visible = false; flood.visible = false; vPipe.forEach(m => m.visible = false); tramp.visible = false; clouds.forEach(m => m.visible = false);
  amb.visible = false; heliG.visible = false; rope.visible = false; kit.visible = false; simit.visible = false; tube.visible = false; ambGlow.intensity = 0; pink.intensity = 0; glow.visible = false; auraP.forEach(m => m.visible = false);
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.15) contrast(1.06)';
  const A = sen; shades.visible = false; const f8 = Math.floor(t * 8);
  const S = t < 12.1 ? 0 : t < 15.2 ? 1 : t < 19.56 ? 0 : t < 38.36 ? 2 : 3; sets[S].visible = true;
  const night = t > 15.2 && t < 19.56;
  if (S === 1) lights('#8fd3ff', null, 1.0, .9, V3(AX + 10, 30, 15), V3(AX, 0, 0)); else if (S === 0) lights(night ? '#05060c' : '#20222a', null, night ? .3 : .95, night ? .05 : .55, V3(LX + 3, 12, 6), V3(LX, 0, 0)); else { const sx = [0, 0, HX, QX][S]; lights('#20222a', null, .95, .55, V3(sx + 3, 12, 6), V3(sx, 0, 0)); }
  A.root.visible = true;
  // ===== ODA =====
  if (S === 0) {
    const mode = night ? 'jen' : t > 4.9 && t < 8.9 ? 'math' : 'game';
    monT.draw(mode + (mode === 'math' ? '' : f8 % (mode === 'jen' ? 2 : 12)), (g, W, H) => { if (mode === 'jen') jen(g, W, H, f8, 56); else if (mode === 'math') { T0(g, W, H, '#ffffff'); g.fillStyle = '#1d3fb3'; g.font = '900 40px "DejaVu Sans",sans-serif'; g.fillText('MATEMATİK 📐', W / 2, 70); g.fillStyle = '#333'; g.font = '700 26px "DejaVu Sans",sans-serif'; g.fillText('x + 2 = 5', W / 2, 140); g.fillText('x = ?', W / 2, 185); } else drawGame(g, W, H, f8 % 12); });
    monL.intensity = night ? 2.2 : 0;
    A.root.position.set(LX + 1.5, .03, -1.85); A.root.rotation.y = Math.PI; A.sit(); A.armL.rotation.x = A.armR.rotation.x = -1.25;
    if (night) { A.face('happy'); A.root.position.y += Math.abs(Math.sin(t * 7)) * .04; }
    else if (t < 4.6) { A.face('happy'); A.armR.rotation.x = -1.25 + Math.sin(t * 25) * .12; }
    else if (t < 8.9) { A.root.rotation.y = Math.PI + 1.0; A.face(t < 6.76 ? 'shock' : 'talk'); if (t > 6.76) { A.armR.rotation.x = -2.0; A.armR.rotation.z = -.4; } }
    else { A.face('angry'); A.armL.rotation.x = A.armR.rotation.x = -1.25 + Math.sin(t * 30) * .15; A.head.rotation.x = .15; }
    if (t > 4.5 && t < 8.9) { const M = wife; M.root.visible = true; M.root.position.set(LX - 4.3, 0, 1.0); M.root.rotation.y = Math.PI / 2 + .35; M.face(t < 6.76 ? 'angry' : 'relaxed'); if (t < 6.6) { M.armR.rotation.x = -2.0; M.armR.rotation.z = Math.sin(t * 8) * .3; } }
  }
  // ===== ARENA =====
  if (S === 1) { maceG.visible = true; const jk = clamp((t - JUMP) / (SLAM - JUMP));
    A.root.position.set(AX, jk > 0 && jk < 1 ? Math.sin(jk * Math.PI * .5 + (jk > .55 ? 0 : 0)) * 0 + 4.2 * (jk < .6 ? Math.sin(jk / .6 * Math.PI / 2) : 1 - Math.pow((jk - .6) / .4, 2)) : 0, 0); A.root.rotation.y = .5; A.face(t < SLAM ? 'angry' : 'happy');
    if (t < JUMP) { A.armR.rotation.x = -.8; A.root.position.y = Math.abs(Math.sin(t * 6)) * .08; } else if (t < SLAM) { A.armR.rotation.x = -3.0; A.armL.rotation.x = -.5; A.legL.rotation.x = -.6; A.legR.rotation.x = .4; } else { const k = seg(t, SLAM, SLAM + .15); A.armR.rotation.x = lerp(-3.0, -1.1, k); A.body.rotation.x = .25 * (1 - seg(t, SLAM + .3, SLAM + .8)); if (t > 14.0) cheer(A, t); }
    [extras[0], extras[1], extras[2], extras[3]].forEach((c, i) => { const a = i * Math.PI / 2 + .4, r0 = 2.4; c.root.visible = true;
      if (t < SLAM) { c.root.position.set(AX + Math.cos(a) * r0, 0, Math.sin(a) * r0); c.root.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a)); c.face(t > JUMP + .3 ? 'shock' : 'angry'); c.head.rotation.x = t > JUMP ? -.5 : 0; }
      else { const e = t - SLAM, k = clamp(e / .6), r = r0 + 3 * eo(k); poseQ(c, V3(AX + Math.cos(a) * r, .25 + Math.max(0, 2.2 * e * 3 - 4.9 * e * e * 3) * (k < 1 ? 1 : 0), Math.sin(a) * r), -1.5 * eo(k), Math.atan2(-Math.cos(a), -Math.sin(a)), 0, .9); c.face('scared'); } });
    const e = t - SLAM; if (e > 0 && e < 1.2) { rings.forEach((r, i) => { const ee = e * 1.1 + i * .1; if (ee > 1) return; r.visible = true; r.material.color.set('#ff7cc8'); r.rotation.set(Math.PI / 2, 0, 0); r.position.set(AX, .1, 0); r.scale.setScalar(.5 + ee * 6); r.material.opacity = .9 * (1 - ee); }); candyP.forEach((m, i) => { const a = i * 2.4, sp = 3 + hash(i) * 3, vy = 4 + hash(i * 3) * 4; m.visible = true; m.position.set(AX + Math.cos(a) * sp * e, Math.max(.12, .3 + vy * e - 4.9 * e * e), Math.sin(a) * sp * e); }); if (e < .5) shk = .08; } }
  // ===== LGS =====
  deskItems.visible = S === 2;
  if (S === 2) {
    bookT.draw('p' + (t > SMEAR), (g, W, H) => drawPage(g, W, H, t > SMEAR)); coverPiv.rotation.z = Math.PI * eo(seg(t, OPENB, OPENB + .5));
    STU4().forEach((c, i) => { if (!c) return; const d = DESKS[i]; c.root.visible = true; c.root.position.set(HX + d.x, .03, d.z + .65); c.root.rotation.y = Math.PI; c.sit(); c.armL.rotation.x = c.armR.rotation.x = -1.2; c.head.rotation.x = .3; c.face('relaxed');
      if (t > FART + .3) { c.face(t > POO ? 'scared' : 'shock'); c.head.rotation.x = 0; c.armR.rotation.x = -2.4; c.armR.rotation.z = -.5; c.head.rotation.y = clamp(Math.atan2(AD.x - c.root.position.x, AD.z - c.root.position.z) - Math.PI, -1, 1); } });
    A.root.position.set(AD.x, .03, AD.z + .65); A.root.rotation.y = Math.PI; A.sit(); A.armL.rotation.x = A.armR.rotation.x = -1.2;
    if (t < 25.0) { A.face('relaxed'); } else if (t < 26.9) { A.face('shock'); A.head.rotation.x = .3; } else if (t < POO) { A.face('scared'); shk = Math.max(shk, .01 + .02 * seg(t, 26.9, FART)); A.root.position.x += Math.sin(t * 50) * .02;
      dropsT.forEach((m, i) => { const ph = (t * 1.4 + i / 6) % 1, h = A.headPos(); m.visible = true; m.scale.setScalar(.06); m.position.set(h.x + (i % 2 ? .3 : -.3), h.y + .15 - ph * .6, h.z + (hash(i) - .5) * .2); }); }
    else { A.face(t < 34.8 ? 'shock' : 'sneaky'); }
    puffs(t, held(A, 0, .45, .4), V3(1, .4, .2), FART, 2.2, 24, 0, 1.5); const e = t - FART; if (e > 0 && e < 1.4) { rings.forEach((r, i) => { const ee = e * .9 + i * .12; if (ee > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, Math.PI / 2, 0); r.position.set(AD.x + .3 + ee * 2.2, .6, AD.z + .9); r.scale.setScalar(.3 + ee * 2); r.material.opacity = .8 * (1 - ee); }); if (e < .5) shk = .05; }
    if (t > POO) { const k = eo(seg(t, POO, POO + .3)); poo.visible = true; poo.position.copy(OPTW).add(V3(0, .01, 0)); poo.scale.setScalar(.45 * k); censor.visible = true; censor.position.copy(OPTW).add(V3(0, .15, .02)); censor.scale.set(.42 * k, .16 * k, 1); }
    if (t > POO && S === 2) for (let j = 0; j < 10; j++) { const m = fC[40 + j]; m.visible = true; const ph = (t * .5 + j / 10) % 1; m.position.copy(OPTW).add(V3(Math.sin(j * 2.1) * .5 * ph, .2 + ph * 1.2, Math.cos(j * 1.7) * .4 * ph)); m.scale.setScalar(.06 + ph * .18); m.material.opacity = .4 * (1 - ph); }
    // gözetmen
    const H = hoca; H.root.visible = true;
    if (t < FAINT) { const w = Math.sin(t * .35); H.root.position.set(HX + 2.2 + w * 1.5, 0, -3.8); H.root.rotation.y = w > 0 ? 1.2 : -1.2; if (t < 26) H.walk(t, 4, .3); H.face(t > POO ? 'shock' : 'relaxed'); if (t > POO) { H.root.position.set(HX + .4, 0, -2.6); H.root.rotation.y = -.6; H.armR.rotation.x = -2.4; } }
    else { const k = eo(seg(t, FAINT, FAINT + .5)); poseQ(H, V3(HX + .4, lerp(1.0, .3, k), -2.6), k * 1.5, -.6, 0, 1.0); H.face('scared'); stars.forEach((s, i) => { const a = t * 5 + i * 1.57; s.visible = true; s.position.set(HX + .4 + Math.cos(a) * .35, .75, -2.6 + .9 + Math.sin(a) * .35); s.scale.setScalar(.2); }); }
  }
  // ===== MAKİNE / SONUÇ =====
  if (S === 3) { const pre = t < BOOM; machTop.position.y = 1.1 + (pre ? 0 : Math.max(0, 6 * (t - BOOM) - 4.9 * (t - BOOM) * (t - BOOM)) * 1.2); machTop.rotation.set(pre ? 0 : (t - BOOM) * 3, 0, pre ? 0 : (t - BOOM) * 2);
    machBody.position.x = 1.6 + (t > 38.9 && pre ? Math.sin(t * 70) * .04 : 0);
    if (t < 39.1) { const k = seg(t, 38.4, 39.1); flyForm.visible = true; flyForm.position.set(QX + 1.6, 1.13, lerp(.4, -1.0, k)); poo.visible = true; poo.position.copy(flyForm.position).add(V3(0, .01, 0)); poo.scale.setScalar(.4); censor.visible = true; censor.position.copy(flyForm.position).add(V3(0, .15, .02)); censor.scale.set(.38, .15, 1); }
    if (t > BOOM && t < BOOM + 1.6) { puffs(t, V3(QX + 1.6, 1.3, -1.4), V3(0, 1, 0), BOOM, 1.6, 24, 0, 3.2); if (t < BOOM + .5) shk = .1; }
    resT.draw(t < 40.6 ? 'wait' : t < KAKA ? 'r' + (f8 % 4) : 'kaka', (g, W, H) => { T0(g, W, H, '#0f2a5a'); g.fillStyle = '#fff'; g.font = '900 40px "DejaVu Sans",sans-serif'; g.fillText('LGS SONUCU', W / 2, 50); g.font = '700 28px "DejaVu Sans",sans-serif'; g.fillText('Öğrenci: ABDULLAH', W / 2, 115);
      if (t < 40.6) { g.fillText('hesaplanıyor...', W / 2, 190); } else if (t < KAKA) { g.fillText('PUAN:' + ' .'.repeat(f8 % 4), W / 2, 190); } else { g.fillStyle = '#c8884a'; g.font = '900 64px "DejaVu Sans",sans-serif'; g.fillText('PUAN: 💩', W / 2, 200); g.font = '700 22px "DejaVu Sans",sans-serif'; g.fillStyle = '#ffd84a'; g.fillText('(optik okunamadı)', W / 2, 260); } }); }

  // kameralar
  const hA = () => A.headPos();
  if (t < 2.52) { cam.set(LX - 1.6, 2.5, 3.3); look.set(LX + 1, 1.2, -2); fov = 55; }
  else if (t < 4.54) { cam.set(LX - .5, 2.2, -1.5); look.set(LX - .6, 2.25, -2.98); fov = 50; }
  else if (t < 6.76) { cam.set(LX + 1.8, 1.8, -.4); look.set(LX - 4.3, 1.5, 1.0); fov = 50; }
  else if (t < 9.18) { cam.set(LX + 3.4, 1.8, -.4); look.set(LX + 1.3, 1.25, -2.1); fov = 55; }
  else if (t < 12.1) { cam.set(LX + 2.3, 1.45, -1.9); look.set(LX + 1.5, 1.3, -2.72); fov = 50; }
  else if (t < SLAM) { cam.set(AX + 6, 1.4, 1.5); look.set(AX, 1.5 + A.root.position.y * .7, 0); fov = 55; }
  else if (t < 15.2) { cam.set(AX + 6.5, 4.2, 6.5); look.set(AX, .5, 0); fov = 58; }
  else if (t < 17.44) { cam.set(LX + 2.7, 1.6, -.6); look.set(LX + 1.4, 1.3, -2.2); fov = 52; }
  else if (t < 19.56) { cam.set(LX + 3.5, 1.9, -.1); look.set(LX + 4.75, 1.85, -1.0); fov = 50; }
  else if (t < 21.58) { cam.set(HX, 3.3, -5.4); look.set(HX, 1, 1.5); fov = 58; }
  else if (t < 23.1) { cam.set(HX + 4.6, 2.6, 4.8); look.set(HX - 1, 1, -3); fov = 55; }
  else if (t < 25.02) { cam.set(AD.x + .55, 1.75, AD.z + .95); look.set(AD.x, .82, AD.z); fov = 50; }
  else if (t < 26.94) { cam.set(BOOKW.x + .05, BOOKW.y + .55, BOOKW.z + .22); look.copy(BOOKW); fov = 50; }
  else if (t < 28.36) { const h = hA(); cam.set(h.x + .35, h.y + .05, h.z - 1.35); look.set(h.x, h.y - .05, h.z); fov = 50; }
  else if (t < 31.58) { cam.set(AD.x - 2.3, 1.6, 0.05); look.set(AD.x + .2, .8, AD.z + .6); fov = 55; }
  else if (t < 33.5) { cam.set(AD.x + 1.4, 1.9, AD.z - 1.3); look.set(AD.x, 1.0, AD.z + .2); fov = 55; }
  else if (t < 34.82) { cam.set(OPTW.x + .1, OPTW.y + .65, OPTW.z + .35); look.copy(OPTW); fov = 50; }
  else if (t < 36.74) { cam.set(BOOKW.x + .05, BOOKW.y + .55, BOOKW.z + .25); look.copy(BOOKW); fov = 50; }
  else if (t < 38.36) { cam.set(HX + 3.2, 1.6, -.6); look.set(HX + .4, .7, -2.4); fov = 55; }
  else if (t < 40.58) { cam.set(QX + 4.2, 2.0, 2.4); look.set(QX + 1.4, 1.1, -1.3); fov = 55; }
  else if (t < 44.54) { const k = seg(t, 43.0, 43.8); cam.set(QX - 1.6, 2.2, lerp(1.8, .6, k)); look.set(QX - 1.6, 2.2, -2.98); fov = 52; }
  else { const k = seg(t, 44.54, 48.5); cam.set(QX - 1.6 + k * 2, 2.2 + k * .4, .6 + k * 3); look.set(QX - .5, 1.6, -2.4); fov = 58; }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > 44.4) filt += ` brightness(${1 - .6 * seg(t, 44.4, 44.8)})`;
  if (t > 26.94 && t < FART) filt += ` sepia(${.4 * seg(t, 26.94, 28.5)}) hue-rotate(-30deg)`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > 44.4 ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /JENNY/.test(cap) ? '#ff8ac8' : /SIÇTI|KAKA|BULAŞ/.test(cap) ? '#e0a46a' : /BON/.test(cap) ? '#ff8ac8' : /"/.test(cap) ? '#ff6b6b' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 2.2) { setHTML(el.title, 'ABDULLAH LGS\'YE<br>JENNY BON ÇALIŞTI 🍬'); setHTML(el.small, ''); el.title.style.fontSize = '4.2cqw'; el.title.style.top = '22%'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.9, 2.2)); el.small.style.opacity = 0; }
  else if (t < 44.4) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, "LGS'DE SIÇAN<br>ARKADAŞINA GÖNDER 📝💩"); setHTML(el.small, 'jenny bon: 99 · matematik: 0 · puan: 💩'); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.6cqw'; el.title.style.color = '#e0a46a'; el.title.style.opacity = seg(t, 44.5, 44.9); el.small.style.opacity = seg(t, 45.0, 45.4); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > SLAM && t < SLAM + .2) { fl = Math.max(fl, .5 * (1 - (t - SLAM) / .2)); fcol = '#fff6a0'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > POO && t < POO + .15) { fl = Math.max(fl, .35); fcol = '#7d4a24'; }
  if (t > BOOM && t < BOOM + .25) { fl = Math.max(fl, .7 * (1 - (t - BOOM) / .25)); fcol = '#ffb060'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
