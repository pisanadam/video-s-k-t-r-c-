const B0X = 30000, bBR = B0X, bKT = B0X + 40, bCL = B0X + 80, bYD = B0X + 120, bLV = B0X + 180, bEX = B0X + 240;
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const jen = (g, W, H, f, sz, txt = 'JENNY MOD') => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = f % 2 ? '#ff5fb0' : '#ff7cc0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(hash(i + f * 31) * W, hash(i * 7 + f) * H, W / 26, W / 26); } g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = sz / 6; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.strokeText(txt, W / 2, H / 2); g.fillText(txt, W / 2, H / 2); };
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
const bSets = []; const bSet = x => { const g = new THREE.Group(); g.position.x = x; scene.add(g); bSets.push(hid(g)); return g; };
const bRoom = (g, wall, floor = [150, 110, 70]) => { block(g, L(rep(planks(floor), 8, 8)), 14, .1, 10, 0, -.05, 0); const W = C(wall); block(g, W, 14, 4, .2, 0, 2, -4); block(g, W, .2, 4, 10, -7, 2, 0); block(g, W, .2, 4, 10, 7, 2, 0); };
const bZT = pixTex(32, 32, (g) => { g.fillStyle = '#ffffff'; g.font = '900 30px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Z', 16, 17); }, true);
const bZ = []; for (let i = 0; i < 9; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: bZT, transparent: true, depthWrite: false })); scene.add(s); bZ.push(hid(s)); }
// telefon
const bPT = kCan(160, 256), bPhone = new THREE.Group(); scene.add(hid(bPhone)); const bPM = new THREE.MeshBasicMaterial({ map: bPT.t });
block(bPhone, C('#151515'), .2, .36, .03, 0, 0, 0); plane(bPhone, bPM, .17, .32, 0, 0, .017); plane(bPhone, bPM, .17, .32, 0, 0, -.017, Math.PI);
const bPL = new THREE.PointLight('#ff4fa8', 0, 3, 1.5); scene.add(bPL);
// ===== YATAK ODASI =====
const bBRg = bSet(bBR); let bAlarm, bWinM, bBlanket;
{ bRoom(bBRg, '#a8c8e8'); block(bBRg, C('#6b4a2a'), 1.6, .4, 2.6, -1, .2, -2.4); block(bBRg, C('#ffffff'), 1.5, .2, 2.4, -1, .48, -2.4); block(bBRg, C('#ffffff'), 1.0, .16, .5, -1, .64, -3.4); block(bBRg, C('#6b4a2a'), 1.6, 1.0, .12, -1, .5, -3.72);
  bBlanket = block(bBRg, C('#3a6fd8'), 1.55, .18, 1.8, -1, .62, -2.05);
  block(bBRg, C('#8b5a2b'), .6, .6, .6, .3, .3, -3.4); bAlarm = new THREE.Group(); bAlarm.position.set(.3, .78, -3.4); bBRg.add(bAlarm); block(bAlarm, C('#d63a3a'), .3, .3, .14, 0, 0, 0); block(bAlarm, C('#ffffff'), .22, .22, .02, 0, 0, .075); block(bAlarm, C('#ffd84a'), .1, .08, .1, -.1, .19, 0); block(bAlarm, C('#ffd84a'), .1, .08, .1, .1, .19, 0); block(bAlarm, C('#111'), .02, .09, .01, 0, .03, .088); block(bAlarm, C('#111'), .07, .02, .01, .03, 0, .088);
  bWinM = new THREE.MeshBasicMaterial({ color: '#aee0ff' }); block(bBRg, C('#ffffff'), 1.7, 1.4, .1, 2.5, 2.2, -3.92); block(bBRg, bWinM, 1.5, 1.2, .1, 2.5, 2.2, -3.88); block(bBRg, C('#ffffff'), .06, 1.2, .12, 2.5, 2.2, -3.86);
  block(bBRg, C('#ff8ac8'), .9, 1.2, .04, -4, 2.3, -3.88); }
const bMoon = new THREE.Mesh(new THREE.SphereGeometry(.25, 12, 8), new THREE.MeshBasicMaterial({ color: '#fff6c0' })); bMoon.position.set(bBR + 2.8, 2.4, -4.2); scene.add(hid(bMoon));
const bBedL = new THREE.PointLight('#ff4fa8', 0, 4, 1.4); scene.add(bBedL);
// ===== MUTFAK =====
const bKTg = bSet(bKT);
{ bRoom(bKTg, '#f3e2b0', [220, 220, 220]); block(bKTg, C('#ececec'), 1.2, 2.3, .85, -4.5, 1.15, -3.4); block(bKTg, C('#a8743f'), 4, 1.0, .8, -.5, .5, -3.5); block(bKTg, C('#e0e0e0'), 4.1, .06, .85, -.5, 1.03, -3.5); block(bKTg, C('#333'), .9, .05, .6, .5, 1.07, -3.5);
  block(bKTg, C('#8b5a2b'), 2.0, .08, 1.2, 0, .8, .2); [[-.9, -.5], [.9, -.5], [-.9, .5], [.9, .5]].forEach(([a, b]) => block(bKTg, C('#6b4a2a'), .06, .8, .06, a, .4, .2 + b));
  block(bKTg, C('#6b4a2a'), .6, .5, .6, 0, .25, 1.15); block(bKTg, C('#ffffff'), .4, .03, .4, -.5, .85, .2); block(bKTg, C('#ffffff'), .4, .03, .4, .5, .85, .2); block(bKTg, C('#c98a4a'), .5, .12, .3, .1, .88, -.1); }
const bEgg = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), C('#fff4e0')); bEgg.scale.y = 1.3; scene.add(hid(bEgg)); const bCheese = new THREE.Mesh(BOX, C('#fff7c8')); bCheese.scale.set(.22, .1, .16); scene.add(hid(bCheese));
// ===== SINIF =====
const bCLg = bSet(bCL); const bBoardT = kCan(384, 160);
{ bRoom(bCLg, '#e8dcb8'); plane(bCLg, new THREE.MeshLambertMaterial({ map: bBoardT.t }), 4.8, 2, 0, 2.2, -3.88);
  [[-2.4, 0], [2.4, 0], [-2.4, 2], [2.4, 2], [0, 2], [0, 0]].forEach(([x, z]) => { block(bCLg, C('#b8844f'), 1.2, .08, .7, x, .78, z - .1); block(bCLg, C('#666'), 1.0, .76, .06, x, .38, z + .2); }); }
// ===== PARK =====
const bYDg = bSet(bYD); const bBall = new THREE.Mesh(new THREE.SphereGeometry(.22, 14, 10), L(pixTex(16, 16, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 16, 16); g.fillStyle = '#111'; g.fillRect(2, 2, 4, 4); g.fillRect(10, 8, 4, 4); g.fillRect(4, 11, 3, 3); }))); scene.add(hid(bBall));
{ block(bYDg, L(rep(grassT, 20, 20)), 60, .2, 40, 0, -.1, 0); block(bYDg, C('#8b5a2b'), 2.2, .1, .6, 0, .5, 1.5); block(bYDg, C('#8b5a2b'), 2.2, .6, .1, 0, .8, 1.2); [[-1, 1.3], [1, 1.3], [-1, 1.7], [1, 1.7]].forEach(([a, b]) => block(bYDg, C('#444'), .08, .5, .08, a, .25, b));
  [[-8, -8], [9, -9], [-12, -2], [13, 0]].forEach(([x, z]) => { block(bYDg, C('#6b4a2a'), .4, 2.4, .4, x, 1.2, z); block(bYDg, C('#3c9a3c'), 2.4, 2, 2.4, x, 3, z); });
  block(bYDg, C('#ffffff'), .12, 1.6, .12, -6, .8, -6); block(bYDg, C('#ffffff'), .12, 1.6, .12, -3, .8, -6); block(bYDg, C('#ffffff'), 3.1, .12, .12, -4.5, 1.6, -6); }
// ===== SALON =====
const bLVg = bSet(bLV); let bCabD, bRug, bPot, bFridgeD;
{ bRoom(bLVg, '#c9b8e0'); block(bLVg, C('#7a2f3f'), 3.2, .5, 1, 1.5, .45, 2.3); block(bLVg, C('#7a2f3f'), 3.2, .8, .3, 1.5, .9, 2.75);
  bRug = block(bLVg, C('#2a3a6a'), 3.4, .04, 2.2, 1.0, .02, .2);
  block(bLVg, C('#8b5a2b'), 1.6, 2.2, .7, 4.6, 1.1, -3.5); bCabD = new THREE.Group(); bCabD.position.set(3.8, 1.1, -3.13); bLVg.add(bCabD); block(bCabD, C('#a0703a'), 1.58, 2.15, .06, .79, 0, 0); block(bCabD, C('#ffd84a'), .06, .2, .06, 1.45, 0, .06);
  block(bLVg, C('#ececec'), 1.2, 2.3, .85, -4.8, 1.15, -3.4); bFridgeD = new THREE.Group(); bFridgeD.position.set(-5.4, 1.15, -2.95); bLVg.add(bFridgeD); block(bFridgeD, C('#f6f6f6'), 1.2, 2.25, .06, .6, 0, 0); block(bFridgeD, C('#999'), .06, .5, .06, 1.05, .2, .06);
  bPot = new THREE.Group(); bPot.position.set(-1.6, 0, -3.2); bLVg.add(bPot); block(bPot, C('#b5562a'), .6, .6, .6, 0, .3, 0); block(bPot, C('#4a2f1a'), .52, .05, .52, 0, .6, 0); block(bPot, C('#2e9d4f'), .2, .9, .2, 0, 1.05, 0); block(bPot, C('#3cb85a'), .8, .4, .8, 0, 1.5, 0); }
const bSoil = []; for (let i = 0; i < 16; i++) bSoil.push(hid(block(scene, C('#4a2f1a'), .1, .1, .1, 0, 0, 0)));
// ===== DIŞ (gece) =====
const bEXg = bSet(bEX); const bWins = [];
{ block(bEXg, C('#1f3a1f'), 40, .1, 30, 0, -.05, 0); block(bEXg, C('#d8c49a'), 9, 5, 6, 0, 2.5, -2); const roof = new THREE.Mesh(new THREE.ConeGeometry(6.6, 2.6, 4), C('#8a2f2f')); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, .72); roof.position.set(0, 6.3, -2); bEXg.add(roof); block(bEXg, C('#5a3a20'), 1.1, 2.1, .1, 0, 1.05, 1.02);
  [[-2.8, 1.5], [2.8, 1.5], [-2.8, 3.7], [0, 3.7], [2.8, 3.7]].forEach(([x, y]) => { const m = new THREE.MeshBasicMaterial({ color: '#1a2040' }); bWins.push(m); block(bEXg, m, 1.3, 1.1, .1, x, y, 1.02); });
  for (let i = 0; i < 40; i++) block(bEXg, new THREE.MeshBasicMaterial({ color: '#ffffff' }), .06, .06, .06, -18 + hash(i) * 36, 7 + hash(i * 3) * 6, -12); const mn = new THREE.Mesh(new THREE.SphereGeometry(.9, 14, 10), new THREE.MeshBasicMaterial({ color: '#fff6c0' })); mn.position.set(6, 10, -14); bEXg.add(mn); }
CAPS_PLACEHOLDER
const ALM = 4.6, POPEN = 7.3, ANS1 = 15.1, ANS2 = 22.3, ANS3 = 29.0, HIDE2 = 33.0, FR = 35.85, RUG = 37.1, POT = 38.2, FART = 41.48, DOOR = 44.5, DROP = 45.75, CATCH = 46.25, ENDC = 56.25;
const CLK = [[3.22, '⏰ 07:00'], [8.98, '⏰ 08:00'], [16.68, '⏰ 12:00'], [23.76, '⏰ 15:00'], [30.94, '⏰ 19:00'], [47.48, '⏰ 00:00'], [53.14, '⏰ 07:00 🔁']];
const STAMPS2 = CLK.map(c => [c[0], c[1], '#ffffff']).concat([[ALM + .02, 'DIRRRRR ⏰', '#ff3b3b'], [POPEN + .02, 'JENNY MOD 💗', '#ff8ac8'], [12.0, '🍳 mı 🧀 mı?', '#ffd84a'], [ANS1 + .02, '💗 > 🍳', '#ff8ac8'], [ANS2 + .6, 'HOCA BAYILDI 😵', '#ffffff'], [ANS3 + .5, '⚽ ❌  💗 ✅', '#ff8ac8'],
  [HIDE2 + .02, 'SAKLADI 🤫', '#7fd0ff'], [FR, 'BUZDOLABI ❌', '#ffffff'], [RUG, 'HALI ❌', '#ffffff'], [POT, 'SAKSI ❌', '#ffffff'], [40.4, 'SİNİR 😡', '#ff3b3b'], [FART + .05, 'OSSSSSSS 💨', '#9ccf5a'], [DOOR + .02, 'KÜT 🚪', '#ffd84a'], [CATCH + .02, 'BULUNDU 📱💗', '#ff8ac8'], [50.6, 'GİZLİ GÖREV 💗', '#ff8ac8']]).sort((a, b) => a[0] - b[0]);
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
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false; shades.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.15) contrast(1.06)';
  const A = sen, M = wife, D = osman, f8 = Math.floor(t * 8);
  const S = t < 8.9 ? 0 : t < 16.6 ? 1 : t < 23.7 ? 2 : t < 30.9 ? 3 : t < 47.4 ? 4 : t < 49.95 ? 5 : t < 53.1 ? 0 : 0; bSets[S].visible = true;
  const night = t > 47.4 && t < 53.1;
  bPT.draw('j' + (f8 % 2), (g, W, H) => jen(g, W, H, f8, 30)); bPL.intensity = 0; bBedL.intensity = 0;
  if (S === 0) { lights(night ? '#05060c' : '#20222a', null, night ? .12 : .85, night ? .03 : .55, V3(bBR + 3, 12, 6), V3(bBR, 0, 0)); bWinM.color.set(night ? '#0a1030' : '#aee0ff'); bMoon.visible = night; }
  else if (S === 5) lights('#060a1c', null, .35, .15, V3(bEX + 5, 20, 15), V3(bEX, 0, 0));
  else if (S === 3) lights('#7ecbff', null, 1.0, .85, V3(bYD + 8, 16, 8), V3(bYD, 0, 0));
  else lights('#20222a', null, S === 4 ? .75 : .95, S === 4 ? .45 : .6, V3(bSets[S].position.x + 3, 12, 6), V3(bSets[S].position.x, 0, 0));
  A.root.visible = true; let ph = 'none';
  // ===== SABAH / GECE (yatak) =====
  if (S === 0) { const tired = t > 53.1; poseQ(A, V3(bBR - 1, .78, -2.3), -Math.PI / 2, 0, 0); A.face(t < POPEN && !tired ? 'relaxed' : night ? 'sneaky' : tired ? 'scared' : 'happy'); bBlanket.visible = true; bBlanket.scale.set(1.55, .18, night ? 2.6 : 1.8); bBlanket.position.set(-1, night ? .82 : .62, night ? -2.4 : -2.05);
    if (t > 5.66 && t < POPEN) { A.armR.rotation.x = -1.4; A.armR.rotation.z = -.9 + Math.sin(t * 5) * .2; }
    if (t > POPEN - .3 || tired || night) { A.armL.rotation.x = A.armR.rotation.x = -1.4; A.armL.rotation.z = .3; A.armR.rotation.z = -.3; ph = 'face'; }
    bAlarm.rotation.z = (t > ALM && t < 7.0) || (t > 53.3 && t < 55.5) ? Math.sin(t * 60) * .15 : 0; bAlarm.position.y = .78 + (bAlarm.rotation.z !== 0 ? Math.abs(Math.sin(t * 50)) * .04 : 0);
    if (night) { bBedL.intensity = 2.2 + Math.sin(t * 8) * .4; bBedL.position.set(bBR - 1, 1.0, -2.6); } }
  // ===== KAHVALTI =====
  if (S === 1) { A.root.position.set(bKT, .03, 1.05); A.root.rotation.y = Math.PI; A.sit(); A.face(t > ANS1 && t < 16 ? 'talk' : 'relaxed'); A.armL.rotation.x = A.armR.rotation.x = -1.3; A.armL.rotation.z = .3; A.armR.rotation.z = -.3; A.head.rotation.x = .35; ph = 'hand';
    M.root.visible = true; M.root.position.set(bKT - 1.5, 0, -.7); M.root.rotation.y = .9; M.face(t > ANS1 ? 'shock' : Math.floor(t * 6) % 2 && t > 11.9 && t < 13.5 ? 'talk' : 'happy');
    if (t < ANS1 + .2) { M.armL.rotation.x = M.armR.rotation.x = -1.6; M.armL.rotation.z = .5; M.armR.rotation.z = -.5; bEgg.visible = bCheese.visible = true; bEgg.position.copy(held(M, -.45, .45, .5)); bCheese.position.copy(held(M, .45, .45, .5)); }
    else { const e = t - ANS1 - .2; bEgg.visible = bCheese.visible = true; bEgg.position.copy(held(M, -.45, .45, .5)); bEgg.position.y = Math.max(.86, bEgg.position.y - 4.9 * e * e); bCheese.position.copy(held(M, .45, .45, .5)); bCheese.position.y = Math.max(.86, bCheese.position.y - 4.9 * e * e); M.armL.rotation.x = M.armR.rotation.x = -2.6; M.body.rotation.x = -.15; } }
  // ===== SINIF =====
  if (S === 2) { bBoardT.draw(t < 18.9 ? 'a' : t < ANS2 ? 'b' : 'c' + (f8 % 2), (g, W, H) => { g.fillStyle = '#1f4a2f'; g.fillRect(0, 0, W, H); g.strokeStyle = '#8a5a2b'; g.lineWidth = 12; g.strokeRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 64px "DejaVu Sans",sans-serif'; g.fillStyle = '#ffffff';
      if (t >= 18.9) g.fillText(t < ANS2 ? '2 + 2 = ?' : '2 + 2 =', W / 2, t < ANS2 ? 70 : 48); if (t >= ANS2) { g.fillStyle = f8 % 2 ? '#ff5fb0' : '#ff8ac8'; g.font = '900 52px Impact,"DejaVu Sans",sans-serif'; g.fillText('JENNY MOD', W / 2, 112); } else { g.font = '700 22px "DejaVu Sans",sans-serif'; g.fillStyle = '#ddd'; g.fillText('MATEMATİK', W / 2, 136); } });
    A.root.position.set(bCL, .03, .05); A.root.rotation.y = Math.PI; A.sit(); A.face(t > ANS2 ? 'happy' : 'relaxed'); ph = 'hand'; A.armL.rotation.x = A.armR.rotation.x = -1.2; A.head.rotation.x = .3; if (t > 20.7) { A.armR.rotation.x = -2.9; A.head.rotation.x = 0; ph = 'none'; if (t > 22.2) A.face(Math.floor(t * 7) % 2 ? 'talk' : 'happy'); }
    hoca.root.visible = true; hoca.root.position.set(bCL + 2.9, 0, -2.6); hoca.root.rotation.y = -.6; hoca.face(t > ANS2 ? 'shock' : 'talk'); if (t > 18.0 && t < 20.4) { hoca.armR.rotation.x = -2.2; hoca.root.rotation.y = -1.6; hoca.armR.rotation.z = Math.sin(t * 6) * .3; } if (t > ANS2) { poseQ(hoca, V3(bCL + 2.9, .5 + .4 * (1 - eo(seg(t, ANS2 + .2, ANS2 + .7))), -2.6), 0, -.6, -1.4 * eo(seg(t, ANS2 + .2, ANS2 + .7))); }
    [[extras[0], -2.4, 0], [extras[1], 2.4, 0], [extras[2], -2.4, 2], [extras[3], 2.4, 2], [vefa, 0, 2]].forEach(([c, x, z], i) => { c.root.visible = true; c.root.position.set(bCL + x, .03, z + .15); c.root.rotation.y = Math.PI; c.sit(); c.face(t > ANS2 ? 'happy' : 'relaxed'); if (t > ANS2) { c.root.position.y += Math.abs(Math.sin(t * 9 + i)) * .1; c.body.rotation.x = Math.sin(t * 9 + i) * .15; } }); }
  // ===== PARK =====
  if (S === 3) { A.root.position.set(bYD, .03 + .05, 1.5); A.root.rotation.y = 0; A.sit(); A.face(t > 28.9 ? (Math.floor(t * 7) % 2 ? 'talk' : 'sneaky') : 'relaxed'); A.armL.rotation.x = A.armR.rotation.x = -1.2; A.armL.rotation.z = .3; A.armR.rotation.z = -.3; A.head.rotation.x = .35; ph = 'hand'; if (t > 27.8) A.head.rotation.x = 0;
    [[extras[0], -1.4, 3.4], [extras[1], 1.4, 3.6], [extras[2], 0, 4.4]].forEach(([c, x, z], i) => { c.root.visible = true; c.root.position.set(bYD + x, 0, z); c.root.rotation.y = Math.PI + (x * -.25); if (t < ANS3 + .4) { c.face('happy'); if (i < 2) { c.armR.rotation.x = -2.6; c.armR.rotation.z = Math.sin(t * 9 + i) * .4; } c.root.position.y = Math.abs(Math.sin(t * 6 + i)) * .1; } else { c.face('shock'); c.armL.rotation.x = c.armR.rotation.x = -.4; c.body.rotation.x = -.1; } });
    bBall.visible = true; const e = t - (ANS3 + .5); if (e < 0) bBall.position.set(bYD + .3, .22 + Math.abs(Math.sin(t * 5)) * .3, 3.0); else bBall.position.set(bYD + .3 + e * 1.2, .22, 3.0 + e * .6); bBall.rotation.z = -t * 5; }
  // ===== SALON (arama) =====
  if (S === 4) { D.root.visible = true; bCabD.rotation.y = 0; bFridgeD.rotation.y = 0; bRug.position.set(1.0, .02, .2); bRug.rotation.x = 0; bPot.rotation.z = 0;
    if (t < 34.0) { const k = seg(t, 32.3, 33.0); D.root.position.set(bLV + lerp(1.0, 3.9, k), 0, lerp(.6, -2.4, k)); D.root.rotation.y = k < 1 ? Math.atan2(2.9, -3) : Math.PI; if (k > 0 && k < 1) D.walk(t, 10, .6); D.face('sneaky'); D.armR.rotation.x = -1.2; if (t > 32.9 && t < 33.6) bCabD.rotation.y = -1.2 * Math.sin(seg(t, 32.9, 33.6) * Math.PI); if (t < 33.3) { bPhone.visible = true; bPhone.position.copy(held(D, .4, .95, .4)); bPhone.quaternion.copy(D.root.quaternion); } A.root.position.set(bLV + 1.5, .03, 2.3); A.root.rotation.y = Math.PI; A.sit(); A.face('shock'); A.armL.rotation.x = A.armR.rotation.x = -1.2; }
    else { D.root.position.set(bLV + 1.5, .03, 2.3); D.root.rotation.y = Math.PI; D.sit(); D.face(t > DOOR ? 'shock' : 'sneaky'); if (t > DOOR) { D.armL.rotation.x = D.armR.rotation.x = -2.6; }
      let ap, ay = Math.PI, act = 'run';
      if (t < FR) { const k = seg(t, 34.1, FR - .1); ap = V3(lerp(1.5, -4.6, k), 0, lerp(1.6, -1.8, k)); ay = Math.atan2(-6.1, -3.4); }
      else if (t < RUG) { ap = V3(-4.4, 0, -1.7); ay = Math.PI * .85; act = 'fridge'; bFridgeD.rotation.y = -1.6 * eo(seg(t, FR, FR + .3)); }
      else if (t < POT) { const k = seg(t, RUG - .05, RUG + .3); ap = V3(lerp(-4.4, -.2, k), 0, lerp(-1.7, .2, k)); ay = Math.PI / 2; act = k < 1 ? 'run' : 'rug'; bRug.position.set(1.0, .02 + .9 * eo(seg(t, RUG + .3, RUG + .6)), .2); bRug.rotation.x = 0; bRug.rotation.z = -1.0 * eo(seg(t, RUG + .3, RUG + .6)); }
      else if (t < 39.6) { const k = seg(t, POT - .05, POT + .3); ap = V3(lerp(-.2, -1.6, k), 0, lerp(.2, -2.5, k)); ay = Math.PI; act = k < 1 ? 'run' : 'pot'; bPot.rotation.z = Math.sin(t * 30) * .05 * (k >= 1 ? 1 : 0); if (k >= 1) bSoil.forEach((m, i) => { const e = (t - POT - .3 + hash(i) * .6) % .6; m.visible = true; m.position.set(bLV - 1.6 + (hash(i * 3) - .5) * e * 3, .7 + 3 * e - 6 * e * e, -3.2 + e * 1.5 + (hash(i * 5) - .5) * e); }); }
      else ap = V3(.2, 0, -1.4);
      A.root.position.set(bLV + ap.x, 0, ap.z); A.root.rotation.y = ay;
      if (act === 'run' && t < 39.6) { A.walk(t, 16, 1.0); A.face('scared'); }
      else if (act === 'fridge') { A.face('shock'); A.body.rotation.x = .4; A.armL.rotation.x = A.armR.rotation.x = -1.6; }
      else if (act === 'rug') { A.face('shock'); A.body.rotation.x = .5; A.armR.rotation.x = -1.6; A.armL.rotation.x = -2.2; }
      else if (act === 'pot') { A.face('angry'); A.body.rotation.x = .5; A.armL.rotation.x = A.armR.rotation.x = -1.6 + Math.sin(t * 30) * .3; }
      if (t >= 39.6) { A.root.position.set(bLV + .2, 0, -1.4); A.root.rotation.y = -Math.PI * .5;
        if (t < FART) { A.face('angry'); A.armL.rotation.x = A.armR.rotation.x = -.3; A.armL.rotation.z = -.4; A.armR.rotation.z = .4; A.body.rotation.x = .15; shk = Math.max(shk, .01 + .025 * seg(t, 40.2, FART)); A.root.position.z += Math.sin(t * 60) * .02; filt = `saturate(1.3) contrast(1.1) sepia(${.35 * seg(t, 39.8, FART)}) hue-rotate(-20deg)`; }
        else if (t < DOOR + .4) { A.face(t < FART + 1.4 ? 'shock' : 'relaxed'); }
        else { A.root.rotation.y = Math.PI * .75; A.face(t > CATCH ? 'happy' : 'shock'); A.armL.rotation.x = A.armR.rotation.x = -1.5; if (t > CATCH) { cheer(A, t); A.armL.rotation.x = A.armR.rotation.x = -1.3; ph = 'hand'; } }
        puffs(t, held(A, 0, .8, -.35), V3(1, .1, -.3), FART, 2.2, 26, 0, 1.6);
        const e = t - FART; if (e > 0 && e < 1.4) { if (e < .5) shk = .05; }
        // dolap: osuruk dolaba gidip kapağı açıyor
        if (t > 43.4 && t < DOOR + .5) puffs(t, V3(bLV + 1.4, .9, -1.6), V3(1.2, .1, -.9), 43.4, 1.2, 14, 30, 1.2);
        if (t > DOOR) { bCabD.rotation.y = -1.9 * eo(seg(t, DOOR, DOOR + .25)) + Math.sin((t - DOOR) * 20) * .08 * Math.max(0, 1 - (t - DOOR) * 2); if (t < DOOR + .9) starRing(t, V3(bLV + 4.6, 0, -2.9), 2.3, .5); }
        if (t > DROP && t < CATCH) { const k = seg(t, DROP, CATCH); bPhone.visible = true; const p0 = V3(bLV + 4.6, 1.6, -3.0), p1 = held(A, 0, 1.0, .55); bPhone.position.lerpVectors(p0, p1, k); bPhone.position.y += Math.sin(k * Math.PI) * .9; bPhone.rotation.set(t * 12, t * 7, 0); } } }
  }
  // ===== GECE DIŞ =====
  if (S === 5) { bWins.forEach((m, i) => m.color.set(i === 4 ? (Math.floor(t * 6) % 2 ? '#ff6fc0' : '#ff4fa8') : '#1a2040')); bZ.forEach((s, i) => { if (i > 5) return; const ph2 = ((t * .5) + i / 6) % 1; s.visible = true; s.position.set(bEX + (i % 2 ? -2.8 : 0) + Math.sin(ph2 * 6 + i) * .3, 3.7 + (i % 3 === 0 ? -2.2 : 0) + ph2 * 1.6, 1.4); s.scale.setScalar(.35 + ph2 * .3); s.material.opacity = 1 - ph2; }); }
  // telefon
  if (ph !== 'none') { bPhone.visible = true;
    if (ph === 'face') { const h = A.headPos(); bPhone.position.set(h.x, h.y + .25 - .62, h.z + .15); bPhone.position.copy(held(A, 0, 1.55, .75)); bPhone.quaternion.copy(A.root.quaternion); bPhone.rotateX(.3); }
    else { bPhone.position.copy(held(A, 0, 1.02, .62)); bPhone.quaternion.copy(A.root.quaternion); bPhone.rotateX(-.6); } }
  if (bPhone.visible && (t > POPEN || S > 0)) { bPL.intensity = 1.2; bPL.position.copy(bPhone.position).add(V3(0, .25, 0)); }
  // ---- kameralar ----
  const hA = () => A.headPos();
  if (t < 3.2) { const k = seg(t, 0, 3.2); cam.set(bBR + 2.4, 2.8 - k * .3, 2.4); look.set(bBR - .8, .8, -2.4); fov = 55; }
  else if (t < 5.6) { cam.set(bBR + .9, 1.3, -2.4); look.set(bBR + .1, .85, -3.4); fov = 50; }
  else if (t < 8.95) { cam.set(bBR + .4, 2.0, -1.2); look.set(bBR - 1, .9, -2.6); fov = 52; }
  else if (t < 11.9) { cam.set(bKT + 2.8, 1.9, 3.2); look.set(bKT - .5, 1.0, -.2); fov = 55; }
  else if (t < 13.8) { const h = M.headPos(); cam.set(h.x + 1.4, h.y - .1, h.z + 1.2); look.set(h.x, h.y - .3, h.z); fov = 52; }
  else if (t < 16.65) { const h = hA(); cam.set(h.x + .3, h.y - .05, h.z - 1.5); look.set(h.x, h.y - .25, h.z); fov = 52; }
  else if (t < 20.6) { cam.set(bCL + 1.2, 1.9, 3.8); look.set(bCL + .4, 1.6, -2.6); fov = 58; }
  else if (t < 22.2) { const h = hA(); cam.set(h.x + .6, h.y, h.z - 1.6); look.set(h.x, h.y - .2, h.z); fov = 52; }
  else if (t < 23.75) { cam.set(bCL + .2, 2.0, 1.4); look.set(bCL + .8, 1.8, -3.0); fov = 60; }
  else if (t < 28.9) { cam.set(bYD + 4.6, 1.8, 3.4); look.set(bYD, .9, 2.4); fov = 55; }
  else if (t < 30.95) { const h = hA(); cam.set(h.x + .4, h.y - .05, h.z + 1.5); look.set(h.x, h.y - .25, h.z); fov = 52; }
  else if (t < 34.0) { cam.set(bLV + .6, 2.0, .6); look.set(bLV + 3.6, 1.1, -2.8); fov = 58; }
  else if (t < 39.6) { cam.set(bLV - 1.0, 2.4, 2.6); look.set(bLV - 2.0, .9, -1.8); fov = 64; }
  else if (t < 43.4) { const h = hA(); cam.set(h.x + 1.0, h.y - .2, h.z + 2.4); look.set(h.x, h.y - .7, h.z); fov = 56; }
  else if (t < 47.45) { cam.set(bLV + .6, 1.8, .9); look.set(bLV + 3.6, 1.1, -2.8); fov = 62; }
  else if (t < 49.95) { const z = lerp(12, 15, seg(t, 47.4, 50)); cam.set(bEX, 2.6, z); look.set(bEX, 3, -2); fov = 55; }
  else if (t < 53.1) { cam.set(bBR + .9, 1.8, -.6); look.set(bBR - 1, .8, -2.4); fov = 52; }
  else { cam.set(bBR + .4, 2.0, -1.2); look.set(bBR - 1, .9, -2.6); fov = 52; }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > ENDC) filt += ` brightness(${1 - .6 * seg(t, ENDC, ENDC + .4)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > ENDC ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /"/.test(cap) ? '#ff6b6b' : /JENNY/.test(cap) ? '#ff8ac8' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 2.9) { setHTML(el.title, "JENNY MOD BAĞIMLISI<br>ABDULLAH'IN 1 GÜNÜ 📅💗"); setHTML(el.small, ''); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '22%'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 2.6, 2.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'JENNY MOD BAĞIMLISI<br>ARKADAŞINA GÖNDER 📱💗'); setHTML(el.small, 'uyku: 0 saat · jenny mod: 24 saat · osuruk: 1'); el.title.style.fontSize = '5.0cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  for (const c of CLK) if (t > c[0] - .15 && t < c[0] + .1) { fl = Math.max(fl, .8); fcol = '#ffffff'; }
  if (t > POPEN && t < POPEN + .15) { fl = Math.max(fl, .5); fcol = '#ff4fa8'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
const cheer = (c, t, i = 0) => { c.face('happy'); c.root.position.y += Math.abs(Math.sin(t * 9 + i)) * .3; c.armL.rotation.x = c.armR.rotation.x = -2.9; c.armL.rotation.z = -.3; c.armR.rotation.z = .3; };
