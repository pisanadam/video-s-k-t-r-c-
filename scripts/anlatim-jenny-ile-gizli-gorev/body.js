const g0X = 33000, gBR = g0X, gEX = g0X + 50, gIC = g0X + 100;
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const jen = (g, W, H, f, sz, txt = 'JENNY MOD') => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = f % 2 ? '#ff5fb0' : '#ff7cc0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(hash(i + f * 31) * W, hash(i * 7 + f) * H, W / 26, W / 26); } g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = sz / 6; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.strokeText(txt, W / 2, H / 2); g.fillText(txt, W / 2, H / 2); };
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
const gSets = []; const gSet = x => { const g = new THREE.Group(); g.position.x = x; scene.add(g); gSets.push(hid(g)); return g; };
const gZT = pixTex(32, 32, (g) => { g.fillStyle = '#ffffff'; g.font = '900 30px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Z', 16, 17); }, true);
const gZ = []; for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: gZT, transparent: true, depthWrite: false })); scene.add(s); gZ.push(hid(s)); }
// telefon
const gPT = kCan(160, 256), gPhone = new THREE.Group(); scene.add(hid(gPhone)); const gPM = new THREE.MeshBasicMaterial({ map: gPT.t });
block(gPhone, C('#151515'), .2, .36, .03, 0, 0, 0); plane(gPhone, gPM, .17, .32, 0, 0, .017); plane(gPhone, gPM, .17, .32, 0, 0, -.017, Math.PI);
const gPL = new THREE.PointLight('#ff4fa8', 0, 3, 1.5); scene.add(gPL);
// ===== YATAK ODASI (gece) =====
const gBRg = gSet(gBR);
{ block(gBRg, L(rep(planks([150, 110, 70]), 8, 8)), 14, .1, 10, 0, -.05, 0); const W = C('#a8c8e8'); block(gBRg, W, 14, 4, .2, 0, 2, -4); block(gBRg, W, .2, 4, 10, -7, 2, 0); block(gBRg, W, .2, 4, 10, 7, 2, 0);
  block(gBRg, C('#6b4a2a'), 1.6, .4, 2.6, -1, .2, -2.4); block(gBRg, C('#ffffff'), 1.5, .2, 2.4, -1, .48, -2.4); block(gBRg, C('#ffffff'), 1.0, .16, .5, -1, .64, -3.4); block(gBRg, C('#6b4a2a'), 1.6, 1.0, .12, -1, .5, -3.72); block(gBRg, C('#3a6fd8'), 1.55, .18, 1.8, -1, .62, -2.05);
  block(gBRg, C('#ffffff'), 1.7, 1.4, .1, 2.5, 2.2, -3.92); block(gBRg, new THREE.MeshBasicMaterial({ color: '#0a1030' }), 1.5, 1.2, .1, 2.5, 2.2, -3.88); const mn = new THREE.Mesh(new THREE.SphereGeometry(.2, 12, 8), new THREE.MeshBasicMaterial({ color: '#fff6c0' })); mn.position.set(2.8, 2.4, -3.95); gBRg.add(mn); }
// ===== OKUL DIŞ (gece) =====
const gEXg = gSet(gEX); const gSchT = pixTex(256, 64, g => { g.fillStyle = '#1b2a4a'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#ffd84a'; g.font = '900 34px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('OKUL 🏫', 128, 34); }, true);
{ block(gEXg, C('#1f3a1f'), 50, .1, 40, 0, -.05, 0); block(gEXg, C('#c9a87a'), 16, 6, 6, 0, 3, -4); block(gEXg, C('#8a2f2f'), 16.6, .4, 6.6, 0, 6.2, -4); plane(gEXg, L(gSchT), 4, 1, 0, 5.2, -.98);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) block(gEXg, new THREE.MeshBasicMaterial({ color: '#1a2040' }), 1.4, 1.1, .1, -6 + i * 2.4, 1.7 + j * 2.3, -.98); block(gEXg, C('#3a2a1a'), 1.4, 2.4, .1, 0, 1.2, -.96);
  for (let i = 0; i < 40; i++) block(gEXg, new THREE.MeshBasicMaterial({ color: '#ffffff' }), .06, .06, .06, -20 + hash(i) * 40, 9 + hash(i * 3) * 6, -14);
  const mn = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), new THREE.MeshBasicMaterial({ color: '#fff6c0' })); mn.position.set(8, 12, -16); gEXg.add(mn); }
// ===== OKUL İÇ: bekçi + lazer koridoru + kasa =====
const gICg = gSet(gIC); const gLas = []; const gLasM = new THREE.MeshBasicMaterial({ color: '#ff2020' }); let gSafeD, gDial, gAlarm;
{ block(gICg, C('#3a3f4a'), 34, .1, 4, 12, -.05, 0); const WM = C('#4a5468'); block(gICg, WM, 34, 3.2, .2, 12, 1.6, -1.7); block(gICg, WM, 34, 3.2, .2, 12, 1.6, 1.7); block(gICg, WM, .2, 3.2, 3.4, -5, 1.6, 0); block(gICg, WM, .2, 3.2, 3.4, 29, 1.6, 0); block(gICg, C('#2a2f3a'), 34, .2, 3.6, 12, 3.25, 0);
  for (let i = 0; i < 8; i++) block(gICg, C('#6a3a2a'), .5, 1.6, .2, -2 + i * 3.6, .85, -1.58);
  block(gICg, C('#8b5a2b'), 1.2, .08, .7, 1.5, .75, -.9); block(gICg, C('#555'), .3, .3, .2, 1.3, .95, -.9); block(gICg, C('#ffeb80'), .2, .12, .3, 1.8, .85, -.9);
  [[9.8, .9, 0], [10.6, .95, 0], [13.0, 1.25, 0], [13.6, 1.2, 0], [16.0, .55, 0], [16.6, .6, 0], [17.2, .55, 0]].forEach(([x, y]) => { const m = block(gICg, gLasM, .03, .03, 3.4, x, y, 0); gLas.push(m); });
  [[11.8, 1.6, .5], [15.0, 1.9, -.5], [18.5, 1.6, .6]].forEach(([x, y, r]) => { const m = block(gICg, gLasM, .03, .03, 3.6, x, y, 0); m.rotation.x = r; gLas.push(m); });
  block(gICg, C('#5a5f6a'), 1.6, 2.2, 1.6, 21.3, 1.1, 0); block(gICg, C('#2a2a2a'), 1.4, 2.0, .02, 20.49, 1.1, 0).rotation.y = Math.PI / 2;
  gSafeD = new THREE.Group(); gSafeD.position.set(20.48, 1.1, .75); gICg.add(gSafeD); block(gSafeD, C('#7a808c'), .1, 2.0, 1.5, 0, 0, -.75); block(gSafeD, C('#aaa'), .08, .1, .5, -.07, -.3, -1.3);
  gDial = new THREE.Group(); gDial.position.set(-.07, .3, -.75); gSafeD.add(gDial); const dl = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .06, 16), C('#c0c0c0')); dl.rotation.z = Math.PI / 2; gDial.add(dl); block(gDial, C('#222'), .07, .18, .03, -.02, .1, 0);
  gAlarm = new THREE.Group(); gAlarm.position.set(14, 3.05, 0); gICg.add(gAlarm); block(gAlarm, C('#333'), .3, .15, .3, 0, .07, 0); const al = new THREE.Mesh(new THREE.SphereGeometry(.18, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#550000' })); al.rotation.x = Math.PI; gAlarm.add(al); gAlarm.userData.m = al.material; }
const gAlL = new THREE.PointLight('#ff2020', 0, 18, 1.2); gAlL.position.set(gIC + 14, 2.6, 0); scene.add(gAlL);
const gLasL = new THREE.PointLight('#ff2020', 0, 10, 1.4); gLasL.position.set(gIC + 13.5, 1.5, 0); scene.add(gLasL);
const gTorch = new THREE.SpotLight('#fff2c0', 0, 12, .35, .5, 1); scene.add(gTorch); scene.add(gTorch.target);
// telefon yığını
const gPhDark = new THREE.MeshLambertMaterial({ color: '#151515' }), gPJT = kCan(64, 96), gPhPink = new THREE.MeshBasicMaterial({ map: gPJT.t });
const gPile = []; for (let i = 0; i < 90; i++) { const g = new THREE.Group(); block(g, C(['#151515', '#2a2a2a', '#ffffff', '#3a6fd8'][i % 4]), .2, .36, .03, 0, 0, 0); const s = plane(g, gPhDark, .17, .32, 0, 0, .017); g.userData.s = s; scene.add(g); gPile.push(hid(g)); }
const gPileL = new THREE.PointLight('#ff4fa8', 0, 8, 1.2); gPileL.position.set(gIC + 19.5, 1.2, 0); scene.add(gPileL);
const SHIRT0 = '#2ecc71'; const gSpyMats = [sen.body.children[0].material, sen.armL.children[0].material, sen.armR.children[0].material, sen.armL.children[1].material, sen.armR.children[1].material];
CAPS_PLACEHOLDER
const BUZZ = 1.9, BRIEF = 5.94, SHADES = 9.95, ROLL = 20.58, BEND = 22.0, SLIDE = 23.22, SAFE = 24.34, FART = 26.4, LZG = 28.5, ALARM = 30.0, WAKE = 31.3, SNIFF = 33.0, FAINT = 34.0, SOPEN = 36.0, POUR = 37.3, JALL = 39.95, DONE = 41.6, ENDC = 43.3;
const STAMPS2 = [[BUZZ + .05, 'BZZT 📳', '#ffffff'], [3.9, '📩 YENİ MESAJ', '#ff8ac8'], [11.3, 'AJAN 00💗', '#ff8ac8'], [14.6, 'ZZZ 😴', '#7fd0ff'], [16.2, 'ŞŞŞT 🤫', '#7fd0ff'], [18.3, 'LAZER 🔴', '#ff3b3b'], [ROLL + .05, 'YUVARLAN 🌀', '#ffffff'], [BEND + .3, 'EĞİL 🙇', '#ffffff'], [SLIDE + .3, 'KAY 🛝', '#ffffff'],
  [FART + .05, 'OSSSSSSS 💨', '#9ccf5a'], [LZG + .05, 'YEŞİL LAZER 🟢', '#7cff6a'], [ALARM + .05, 'ALARM 🚨', '#ff3b3b'], [WAKE + .05, '😳', '#ffffff'], [FAINT + .05, 'BAYILDI 😵', '#9ccf5a'], [SOPEN + .05, 'KLİK 🔓', '#ffd84a'], [POUR + .3, 'YÜZLERCE 📱', '#ffffff'], [JALL + .05, 'HEPSİ 💗', '#ff8ac8'], [DONE + .05, 'GÖREV TAMAM ✅', '#7cff6a']];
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
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.15) contrast(1.08)';
  const A = sen, U = usta, f8 = Math.floor(t * 8);
  const S = t < 12.85 ? 0 : t < 14.5 ? 1 : 2; gSets[S].visible = true;
  const spy = t > SHADES - .1; gSpyMats.forEach((m, i) => m.color.set(spy ? (i < 3 ? '#1a1a1a' : '#262626') : SHIRT0)); shades.visible = spy;
  gPL.intensity = 0; gAlL.intensity = 0; gLasL.intensity = 0; gTorch.intensity = 0; gPileL.intensity = 0;
  // telefon ekranı
  const msgS = t < BUZZ ? 'off' : t < 3.85 ? 'msg' : t < BRIEF ? 'jen' : t < 9.2 ? 'brief' : 'jen';
  gPT.draw(msgS + (msgS === 'jen' ? f8 % 2 : ''), (g, W, H) => { g.textAlign = 'center'; g.textBaseline = 'middle';
    if (msgS === 'off') { g.fillStyle = '#07080c'; g.fillRect(0, 0, W, H); return; }
    if (msgS === 'jen') return jen(g, W, H, f8, 26);
    g.fillStyle = '#ff6fb8'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff';
    if (msgS === 'msg') { g.font = '900 44px "DejaVu Sans",sans-serif'; g.fillText('📩', W / 2, 90); g.font = '900 18px "DejaVu Sans",sans-serif'; g.fillText('1 YENİ MESAJ', W / 2, 150); g.font = '700 14px "DejaVu Sans",sans-serif'; g.fillText('kimden: JENNY MOD 💗', W / 2, 180); }
    else { g.fillStyle = '#7a1b4f'; g.fillRect(0, 0, W, 50); g.fillStyle = '#fff'; g.font = '900 18px "DejaVu Sans",sans-serif'; g.fillText('🕵️ GİZLİ GÖREV', W / 2, 26); g.font = '900 17px "DejaVu Sans",sans-serif'; ['OKULUN', 'KASASINDAKİ', 'TELEFONLARI', 'KURTAR!'].forEach((s, i) => g.fillText(s, W / 2, 86 + i * 28)); g.font = '700 13px "DejaVu Sans",sans-serif'; g.fillText('- JENNY MOD 💗', W / 2, 222); } });
  gPJT.draw('p' + (f8 % 2), (g, W, H) => jen(g, W, H, f8, 11));
  if (S === 0) lights('#05060c', null, .16, .04, V3(gBR + 3, 12, 6), V3(gBR, 0, 0));
  else if (S === 1) lights('#060a1c', null, .35, .15, V3(gEX + 5, 20, 15), V3(gEX, 0, 0));
  else lights('#0a0c16', null, .75, .35, V3(gIC + 10, 12, 6), V3(gIC + 10, 0, 0));
  A.root.visible = true; let ph = 'none';
  // ===== YATAK =====
  if (S === 0) {
    if (t < 8.6) { poseQ(A, V3(gBR - 1, .78, -2.3), -Math.PI / 2, 0, 0); A.face(t < BUZZ + .3 ? 'relaxed' : t < BRIEF ? 'shock' : 'sneaky'); if (t > BUZZ + .4) { A.armL.rotation.x = A.armR.rotation.x = -1.4; A.armL.rotation.z = .3; A.armR.rotation.z = -.3; ph = 'face'; } else ph = 'stand'; }
    else { const k = seg(t, 8.6, 9.0); A.root.position.set(gBR + .4, 0, -1.2); A.root.rotation.y = 0; A.face('sneaky'); if (t < SHADES) { A.armR.rotation.x = -2.6; A.armR.rotation.z = .5; A.armL.rotation.x = -2.6; A.armL.rotation.z = -.5; } else if (t < 11.1) { A.armR.rotation.x = -2.0; A.armR.rotation.z = .9; A.face('happy'); } else { A.face('sneaky'); A.armL.rotation.x = A.armR.rotation.x = -1.5; A.armL.rotation.z = 1.2; A.armR.rotation.z = -1.2; A.body.rotation.y = Math.sin(t * 2) * .1; } }
    if (ph !== 'none') gPL.intensity = msgS === 'off' ? 0 : 1.6; }
  // ===== OKUL DIŞ =====
  if (S === 1) { const k = seg(t, 12.9, 14.4); A.root.position.set(gEX + lerp(-5, -.3, k), 0, lerp(5, 0, k)); A.root.rotation.y = Math.atan2(4.7, -5); A.walk(t, 9, .5); A.body.rotation.x = .35; A.face('sneaky'); A.root.position.y = -.15; }
  // ===== OKUL İÇ =====
  if (S === 2) { const X = gIC; const lz = t > LZG ? '#3aff3a' : '#ff2020'; gLasM.color.set(lz); gLasL.color.set(lz); gLasL.intensity = 1.6;
    gLas.forEach((m, i) => { m.visible = true; if (i >= 7) m.rotation.x = [.5, -.5, .6][i - 7] + Math.sin(t * 1.5 + i) * .25; });
    const alOn = t > ALARM && t < SOPEN; gAlarm.userData.m.color.set(alOn && Math.floor(t * 6) % 2 ? '#ff2020' : '#550000'); gAlarm.rotation.y = alOn ? t * 8 : 0; if (alOn) { gAlL.intensity = Math.floor(t * 6) % 2 ? 3 : .5; }
    // bekçi
    U.root.visible = true;
    if (t < WAKE) { U.root.position.set(X + 1.5, .03, -.2); U.root.rotation.y = 0; U.sit(); U.face('relaxed'); U.head.rotation.x = .35; U.head.rotation.z = Math.sin(t * 1.5) * .1; U.armL.rotation.x = U.armR.rotation.x = -.6; gZ.forEach((s, i) => { if (t > 24.3) return; const ph2 = ((t * .6) + i / 6) % 1; s.visible = true; const hp = V3(X + 1.5, 2.1, -.2); s.position.set(hp.x + .3 + Math.sin(ph2 * 6 + i) * .2, hp.y + ph2 * 1.2, hp.z + .2); s.scale.setScalar(.2 + ph2 * .25); s.material.opacity = 1 - ph2; }); }
    else if (t < FAINT) { U.root.position.set(X + 1.5, Math.abs(Math.sin(seg(t, WAKE, WAKE + .5) * Math.PI)) * .5, -.2); U.root.rotation.y = Math.PI / 2; U.face(t < SNIFF ? 'shock' : 'scared'); U.armR.rotation.x = -1.4; if (t > SNIFF) { U.head.rotation.x = -.3; U.armR.rotation.x = -.3; U.armL.rotation.x = -2.6; U.root.position.x += Math.sin(t * 20) * .02; } gTorch.intensity = t < SNIFF ? 5 : 2; const tp = held(U, .4, 1.0, .5); gTorch.position.copy(tp); gTorch.target.position.copy(held(U, .4, .6, 5)); }
    else { const k = eo(seg(t, FAINT, FAINT + .5)); poseQ(U, V3(X + 1.5 - k * .6, lerp(.9, .25, k), -.2), 0, Math.PI / 2, k * 1.5); U.face('relaxed'); if (t > FAINT + .5) starRing(t, V3(X + .7, 0, -.2), .5, .35); }
    if (t > SNIFF - .8 && t < FAINT + .6) puffs(t, V3(X + 3.2, 1.6, .2), V3(-1.0, .1, -.1), SNIFF - .8, 1.6, 10, 30, .55);
    // Abdullah
    if (t < 16.0) { A.root.position.set(X - 3.5 + seg(t, 14.5, 16) * 1.5, 0, .8); A.root.rotation.y = Math.PI / 2; A.face('sneaky'); A.walk(t, 7, .4); A.body.rotation.x = .25; }
    else if (t < 18.0) { const k = seg(t, 16.0, 17.8); A.root.position.set(X - 2 + k * 6.5, -.05 + Math.abs(Math.sin(t * 7)) * .12, .8); A.root.rotation.y = Math.PI / 2; A.face(Math.floor(t * 3) % 2 ? 'sneaky' : 'scared'); A.walk(t, 7, .35); A.body.rotation.x = .3; A.armL.rotation.x = A.armR.rotation.x = -.8; A.armL.rotation.z = -.5; A.armR.rotation.z = .5; }
    else if (t < ROLL) { const k = seg(t, 18.0, 19.0); A.root.position.set(X + 4.5 + k * 3.5, 0, 0); A.root.rotation.y = Math.PI / 2; if (k < 1) A.walk(t, 9, .5); A.face('shock'); }
    else if (t < BEND - .1) { const k = seg(t, ROLL, 21.4); poseQ(A, V3(X + lerp(8.2, 11.6, k), .45, 0), k * Math.PI * 4, Math.PI / 2, 0); A.face('shock'); A.legL.rotation.x = A.legR.rotation.x = -1.8; A.armL.rotation.x = A.armR.rotation.x = -2.2; if (k >= 1) { A.root.quaternion.identity(); A.root.rotation.set(0, Math.PI / 2, 0); A.root.position.set(X + 11.6, 0, 0); A.legL.rotation.x = A.legR.rotation.x = 0; A.armL.rotation.x = A.armR.rotation.x = 0; A.face('happy'); } }
    else if (t < SLIDE - .1) { const k = seg(t, BEND, 22.9); A.root.position.set(X + lerp(11.8, 14.3, k), -.25, 0); A.root.rotation.y = Math.PI / 2; A.body.rotation.x = -1.05; A.legL.rotation.x = A.legR.rotation.x = .5; A.armL.rotation.x = A.armR.rotation.x = 2.4; A.face('scared'); A.root.position.x += Math.sin(t * 6) * .02; }
    else if (t < SAFE) { const k = eo(seg(t, SLIDE, 23.95)); poseQ(A, V3(X + lerp(14.5, 19.0, k), .2, 0), -Math.PI / 2 + .08, Math.PI / 2, 0); A.face('happy'); A.armL.rotation.x = A.armR.rotation.x = -2.9; }
    else if (t < 35.2) { A.root.position.set(X + 19.4, 0, 0); A.root.rotation.y = Math.PI / 2; A.face(t < 25.0 ? 'happy' : t < FART ? 'scared' : t < FART + 1.4 ? 'shock' : t > ALARM ? 'shock' : 'sneaky');
      if (t > 25.0 && t < FART) { shk = Math.max(shk, .01 + .025 * seg(t, 25.0, FART)); A.body.rotation.x = .12; A.root.position.z += Math.sin(t * 60) * .02; A.armL.rotation.x = A.armR.rotation.x = -.3; A.armL.rotation.z = -.35; A.armR.rotation.z = .35; }
      if (t > ALARM) { A.root.rotation.y = -Math.PI / 2 + .3; A.armL.rotation.x = A.armR.rotation.x = -2.8; if (t > FAINT + .6) { A.face('happy'); A.root.rotation.y = Math.PI / 2 - .5; A.armL.rotation.x = A.armR.rotation.x = -.4; } } }
    else { A.root.position.set(X + 19.6, 0, -1.0); A.root.rotation.y = Math.PI * .75; A.face(t < POUR ? 'sneaky' : 'shock'); A.armR.rotation.x = -1.4; if (t > 35.3 && t < SOPEN) gDial.rotation.x = (t - 35.3) * 12; if (t > POUR) { A.root.position.set(X + 18.2, 0, -.9); A.root.rotation.y = Math.PI * .6; A.armL.rotation.x = A.armR.rotation.x = -2.8; A.armL.rotation.z = -.4; A.armR.rotation.z = .4; }
      if (t > JALL) { A.face('happy'); A.root.position.y = Math.abs(Math.sin(t * 7)) * .15; } if (t > DONE) { A.root.position.set(X + 18.2, 0, -.9); A.root.rotation.y = Math.PI * .5; A.face('sneaky'); A.armR.rotation.x = -2.0; A.armR.rotation.z = .9; A.armL.rotation.x = 0; } }
    gSafeD.rotation.y = t > SOPEN ? -2.0 * eo(seg(t, SOPEN, SOPEN + .5)) : 0;
    // osuruk
    if (t > FART && t < 30) { puffs(t, held(A, 0, .8, -.35), V3(-1.5, .2, 0), FART, 3.2, 30, 0, 2.0); const e = t - FART; if (e < 1.4) rings.forEach((r, i) => { const ee = e * .9 + i * .12; if (ee > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, Math.PI / 2, 0); r.position.set(X + 19.0 - ee * 1.6, .9, 0); r.scale.setScalar(.3 + ee * 1.4); r.material.opacity = .8 * (1 - ee); }); if (e < .5) shk = .05; }
    // telefon yağmuru
    if (t > POUR) { const pink2 = t > JALL; gPileL.intensity = pink2 ? 4 : 1.5; gPileL.color.set(pink2 ? '#ff4fa8' : '#fff2d0'); gPile.forEach((g, i) => { const t0 = POUR + i * .016, e = t - t0; if (e < 0) return; g.visible = true; const tf = .55 + hash(i) * .25; const k = Math.min(e, tf) / tf; const sx = X + 20.4, tx = X + 15.6 + hash(i * 3) * 4.2, tz = -1.3 + hash(i * 5) * 2.6, ty = .03 + Math.floor(i / 30) * .05 + hash(i * 9) * .15 * (1 - (tx - X - 15.6) / 4.2); g.position.set(lerp(sx, tx, k), lerp(1.2, ty, k) + Math.sin(k * Math.PI) * 1.0, lerp(0, tz, k)); g.rotation.set(k < 1 ? e * 9 : -Math.PI / 2, k < 1 ? e * 5 : hash(i) * 6, 0); g.userData.s.material = pink2 && k >= 1 ? gPhPink : gPhDark; }); } }
  // telefon (yatakta)
  if (ph === 'face') { gPhone.visible = true; gPhone.position.copy(held(A, 0, 1.55, .75)); gPhone.quaternion.copy(A.root.quaternion); gPhone.rotateX(.3); gPL.position.copy(gPhone.position).add(V3(0, -.2, 0)); if (t < BUZZ + .4 && t > BUZZ) gPhone.position.x += Math.sin(t * 80) * .02; }
  if (ph === 'stand') { gPhone.visible = true; gPhone.position.set(gBR + .3, .65, -3.3); gPhone.rotation.set(-Math.PI / 2, 0, 0); if (t > BUZZ) { gPhone.position.x += Math.sin(t * 80) * .02; gPL.intensity = 1.5; gPL.position.set(gBR + .3, 1.0, -3.3); } }
  // ---- kameralar ----
  const hA = () => A.headPos(); const X = gIC;
  if (t < BUZZ) { cam.set(gBR + 2.4, 2.5, 2.2); look.set(gBR - .8, .8, -2.4); fov = 55; }
  else if (t < 3.8) { cam.set(gBR + .6, 1.6, -1.6); look.set(gBR - .9, .8, -2.6); fov = 52; }
  else if (t < 9.1) { const p = gPhone.position; cam.set(p.x + .1, p.y + .62, p.z + .05); look.copy(p); fov = 40; }
  else if (t < 11.1) { const h = hA(); cam.set(h.x + .35, h.y - .1, h.z + 1.3); look.set(h.x, h.y - .3, h.z); fov = 50; }
  else if (t < 12.85) { const k = seg(t, 11.1, 12.85); cam.set(gBR + .4 + Math.sin(k * 1.5) * 1.5, 1.2, -1.2 + 3.0 - k * .6); look.set(gBR + .4, 1.4, -1.2); fov = 52; }
  else if (t < 14.5) { cam.set(gEX - 1.5, 2.4, 10); look.set(gEX - 1, 2.2, -1); fov = 55; }
  else if (t < 16.0) { cam.set(X + 3.8, 1.6, 1.2); look.set(X + 1.4, 1.1, -.2); fov = 55; }
  else if (t < 18.0) { cam.set(X - 1.6, 2.4, 1.5); look.set(X + 3, .9, .2); fov = 62; }
  else if (t < ROLL) { cam.set(X + 3.0, 2.6, 1.3); look.set(X + 11, .8, 0); fov = 62; }
  else if (t < 24.3) { const ax = A.root.position.x; cam.set(Math.min(ax + 3.2, X + 20.2), 1.5, 1.45); look.set(ax, t > SLIDE ? .3 : .6, 0); fov = 64; }
  else if (t < 28.3) { cam.set(X + 16.4, 1.7, 1.4); look.set(X + 19.6, 1.0, 0); fov = 58; }
  else if (t < 31.2) { cam.set(X + 21.6, 2.2, 1.3); look.set(X + 13, 1.2, 0); fov = 62; }
  else if (t < 35.2) { cam.set(X + 4.6, 1.5, 1.2); look.set(X + 1.4, 1.1, -.2); fov = 55; }
  else if (t < POUR) { cam.set(X + 17.8, 1.7, 1.3); look.set(X + 20.5, 1.1, 0); fov = 55; }
  else if (t < DONE) { cam.set(X + 15.0, 2.2, 1.45); look.set(X + 18.8, .8, -.3); fov = 62; }
  else { cam.set(X + 15.2, 2.1, 1.4); look.set(X + 18.2, 1.55, -.9); fov = 58; }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); if (t >= 3.8 && t < 9.1) camera.up.copy(V3(0, 1, 0).applyQuaternion(gPhone.quaternion)); camera.lookAt(look);
  if (t > ENDC) filt += ` brightness(${1 - .6 * seg(t, ENDC, ENDC + .4)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > ENDC ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /"/.test(cap) ? '#ff8ac8' : /JENNY/.test(cap) ? '#ff8ac8' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'JENNY İLE GİZLİ GÖREVE<br>ÇIKAN ARKADAŞINA GÖNDER 🕵️💗'); setHTML(el.small, 'ajan: abdullah · bekçi: baygın · telefonlar: kurtarıldı'); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > BUZZ && t < BUZZ + .12) { fl = Math.max(fl, .4); fcol = '#ff4fa8'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > JALL && t < JALL + .15) { fl = Math.max(fl, .5); fcol = '#ff4fa8'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
