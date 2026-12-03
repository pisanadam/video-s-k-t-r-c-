// --- ABDULLAH'IN NORMAL BİR GÜNÜ (2 dakika) ---
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const eo = x => easeOut(clamp(x));
const fC = []; for (let i = 0; i < 60; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshLambertMaterial({ color: i % 3 ? '#9ccf5a' : '#7fb848', transparent: true, opacity: .65, depthWrite: false, emissive: '#2a4a10' })); m.visible = false; scene.add(m); fC.push(m); }
const zTex = pixTex(32, 32, (g) => { g.fillStyle = '#ffffff'; g.font = '900 30px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Z', 16, 17); }, true);
const zz = []; for (let i = 0; i < 3; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: zTex, transparent: true, depthWrite: false })); s.visible = false; scene.add(s); zz.push(s); }
const stars = []; for (let i = 0; i < 4; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false })); s.visible = false; scene.add(s); stars.push(s); }
const phone = block(scene, C('#111'), .12, .22, .03, 0, 0, 0);
const flyKey = block(scene, C('#2b2b2b'), .8, .08, .3, 0, 0, 0);
const brush = block(scene, C('#3ad7ff'), .05, .05, .26, 0, 0, 0);
const spoon = block(scene, C('#d8d8d8'), .04, .04, .24, 0, 0, 0);
const beanBowl = new THREE.Group(); scene.add(beanBowl); { const m = new THREE.Mesh(new THREE.CylinderGeometry(.2, .14, .12, 14), C('#f4f4f4')); beanBowl.add(m); const f = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .02, 14), C('#b5532a')); f.position.y = .05; beanBowl.add(f); }
const plates = []; for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.22, .2, .035, 14), C('#f4f4f4')); m.visible = false; scene.add(m); plates.push(m); }
const crackTex = pixTex(128, 128, (g) => { g.strokeStyle = '#ffffff'; g.lineWidth = 2; const r = rng(42); for (let i = 0; i < 11; i++) { let x = 64, y = 60, a = i / 11 * 6.28 + r() * .3; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { a += (r() - .5) * .8; x += Math.cos(a) * 14; y += Math.sin(a) * 14; g.lineTo(x, y); } g.stroke(); } g.strokeStyle = 'rgba(40,60,80,.8)'; g.lineWidth = 1; g.beginPath(); g.arc(64, 60, 9, 0, 6.28); g.stroke(); }, true);
const crack = new THREE.Mesh(new THREE.PlaneGeometry(.7, .9), new THREE.MeshBasicMaterial({ map: crackTex, transparent: true, depthWrite: false })); crack.position.set(OX + 1.6, 1.6, -2.905); scene.add(crack);
const myCloud = new THREE.Group(); scene.add(myCloud); [[0, 0, 0, 1.6], [1.2, .1, .3, 1.1], [-1.2, .05, -.2, 1.2], [.3, .5, -.4, 1.0]].forEach(([x, y, z, r]) => { const m = new THREE.Mesh(SPH, new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#bbbbbb' })); m.scale.set(r, r * .6, r * .9); m.position.set(x, y, z); myCloud.add(m); });
const wallBal = gM.children.filter(m => m.isMesh && m.geometry === SPH && Math.abs(m.scale.x - .22) < 1e-3);
let roomKey = null, roomWin = null, roomMoon = null; room.children.forEach(m => { if (!m.isMesh) return; const s = m.scale; if (Math.abs(s.x - .8) < 1e-3 && Math.abs(s.y - .08) < 1e-3) roomKey = m; if (m.material.color && m.material.color.getHexString() === '0d1640') roomWin = m; if (m.material.color && m.material.color.getHexString() === 'f5f0c0') roomMoon = m; });
const blanket = block(room, C('#3b6fd8'), 1.35, .14, 1.15, 2.6, .58, 1.5);
block(room, L(planks([120, 82, 50])), .6, .6, .6, 3.6, .3, 2.7); const alarm = new THREE.Group(); alarm.position.set(3.6, .7, 2.7); room.add(alarm); block(alarm, C('#d01c1c'), .3, .22, .14, 0, 0, 0); block(alarm, new THREE.MeshBasicMaterial({ color: '#fffbe0' }), .22, .15, .01, 0, 0, .075); block(alarm, C('#ffd84a'), .08, .06, .08, -.1, .14, 0); block(alarm, C('#ffd84a'), .08, .06, .08, .1, .14, 0);
const roomLamp = new THREE.PointLight('#8fb6ff', 0, 7, 1.5); roomLamp.position.set(0, 1.6, -2.4); scene.add(roomLamp);
const q = new THREE.Quaternion(), eu = new THREE.Euler();
function poseQ(c, center, ex, ey, ez = 0, h = .9) { eu.set(ex, ey, ez, 'YXZ'); q.setFromEuler(eu); c.root.quaternion.copy(q); c.root.position.copy(center).sub(V3(0, h, 0).applyQuaternion(q)); }
const lieQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, -Math.PI / 2, 0, 'YXZ')), standQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0, 'YXZ'));
function drawMC(s, state, t) { const key = state + Math.floor(t * 10); if (key === s.key) return; s.key = key; const g = s.g, W = 256, H = 160; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (state === 'boom') { g.fillStyle = Math.floor(t * 12) % 2 ? '#ffffff' : '#ffd84a'; g.fillRect(0, 0, W, H); g.fillStyle = '#c00'; g.font = '900 40px Impact,"DejaVu Sans",sans-serif'; g.fillText('ÖLDÜN!', W / 2, H / 2); s.tex.needsUpdate = true; return; }
  g.fillStyle = '#87c8ff'; g.fillRect(0, 0, W, 80); g.fillStyle = '#5da33a'; g.fillRect(0, 80, W, 80); for (let i = 0; i < 30; i++) { g.fillStyle = hash(i) > .5 ? '#4e8f2e' : '#6fb84a'; g.fillRect((hash(i + 3) * 16 | 0) * 16, 80 + (hash(i + 7) * 5 | 0) * 16, 16, 16); }
  const k = clamp(t / 1); const cs = 20 + k * 70, cx = W / 2 + 40 - k * 40, cy = 92 - k * 10;
  g.fillStyle = '#4caf50'; g.fillRect(cx - cs / 2, cy - cs, cs, cs * 1.6); g.fillStyle = '#111'; const u = cs / 8; g.fillRect(cx - 3 * u, cy - cs + 2 * u, 2 * u, 2 * u); g.fillRect(cx + u, cy - cs + 2 * u, 2 * u, 2 * u); g.fillRect(cx - u, cy - cs + 4 * u, 2 * u, 3 * u); s.tex.needsUpdate = true; }
function puffs(t, src, back, t0, life, n, base, bigF) { const e = t - t0; if (e < 0 || e > life) return; for (let j = 0; j < n; j++) { const m = fC[(base + j) % fC.length]; m.visible = true; const k = 1 - Math.pow(1 - clamp(e / .9), 3), sp = .5 + hash(j + base) * 1.2; m.position.set(src.x + back.x * k * sp * bigF + (hash(j * 3 + base) - .5) * k * bigF, src.y + back.y * k * sp * bigF + (hash(j * 5) - .3) * k * bigF * .8 + e * .2, src.z + back.z * k * sp * bigF + (hash(j * 7 + base) - .5) * k * bigF); m.scale.setScalar((.12 + k * (.3 + hash(j) * .22)) * bigF); m.material.opacity = .65 * (1 - clamp((e - life * .5) / (life * .5))); } }
function fartOf(c, t, t0, life = 1.8, n = 14, base = 0, bigF = 1.2) { c.root.updateMatrixWorld(true); const src = c.root.localToWorld(V3(0, .8, -.3)); const back = c.root.localToWorld(V3(0, .8, -1.3)).sub(src); puffs(t, src, back, t0, life, n, base, bigF); }
function zzz(t, h) { zz.forEach((s, i) => { const e = (t * .6 + i / 3) % 1; s.visible = true; s.position.set(h.x + .2 + e * .5, h.y + .1 + e * 1.0, h.z + Math.sin(e * 6 + i) * .15); s.scale.setScalar(.18 + e * .25); s.material.opacity = 1 - e; }); }
function starRing(t, c, y, r = .35) { stars.forEach((s, i) => { const a = t * 5 + i * 1.57; s.visible = true; s.position.set(c.x + Math.cos(a) * r, y, c.z + Math.sin(a) * r); s.scale.setScalar(.22); }); }
const atHand = (c, right, off = V3(0, -.72, .12)) => { c.root.updateMatrixWorld(true); return (right ? c.armR : c.armL).localToWorld(off.clone()); };
const SC = [0, 9.5, 17, 24.5, 33, 41.5, 49.5, 58.5, 68, 77.5, 88, 96, 103, 111];
const CLOCK = ['07:00', null, '08:20', '09:00', '10:30', '12:00', '13:30', '15:30', '17:00', '18:30', '20:00', '21:30', '23:00', '07:00'];
const FARTS_AUDIO = [5.0, 36.8, 62.0, 72.1, 81.9, 98.0, 105.4];
const SAYS = [[27.4, 29.4, 'HOCA', 'ABDULLAH! 8 ÇARPI 8 KAÇ? 🤨'], [29.6, 31.8, 'ABDULLAH', '67 🤲'], [55.7, 56.6, 'DOKTOR', 'SİMİT GELDİ! 🍩'], [60.6, 61.7, 'ABDULLAH', 'Sorun değil. 😎'], [79.0, 80.8, 'OSMANTUŞ', 'ZIPLA ABDULLAH! 🤸'], [85.0, 87.6, 'ABDULLAH', 'Buradan her yer görünüyor 😎☁️']];
const CAPS2 = [[2.3, 3.3, 'SABAH 07:00 ⏰'], [3.4, 4.5, 'ALARM ÇALAR.'], [4.6, 6.8, 'ABDULLAH OSSSSURARAK UYANIR. 💨'], [9.7, 10.5, '07:30'], [10.6, 13.6, 'TUVALETTE TAM 45 DAKİKA OTURUR. 🚽📱'], [17.2, 18.1, '08:20'], [18.2, 19.5, 'OKULA GEÇ KALDI.'], [19.6, 22.0, 'MERDİVENLERDEN YUVARLANARAK İNER. 🌀'],
  [24.7, 25.3, '09:00'], [25.4, 27.2, 'DERSTE UYUR. 😴'], [27.4, 29.4, 'HOCA SORU SORAR.'], [33.2, 34.0, '10:30 · TENEFFÜS'], [34.1, 36.2, 'TENEFFÜSTE CREEPER\'LA KAPIŞIR. ⚔️'], [36.3, 38.2, 'ABDULLAH OSSSSURUR. 💨'], [38.3, 40.5, 'CREEPER BAYILIR. 😵'],
  [41.7, 42.5, '12:00 · ÖĞLE YEMEĞİ'], [42.6, 46.4, 'ÜÇ TABAK FASULYE YER. 🫘🫘🫘'], [46.6, 48.6, 'GAZ DEPOSU DOLDU. ⛽'], [49.7, 50.4, '13:30'], [50.5, 51.7, 'BASURU PATLAR. 💥'], [51.8, 53.6, 'SAATTEKİ DÜĞMEYE BASAR. 🆘⌚'], [53.8, 56.2, 'DOKTOR HELİKOPTERLE GELİR. 🚁'],
  [58.7, 59.4, '15:30'], [59.5, 60.7, 'OTOBÜSÜ KAÇIRIR. 🚌'], [62.0, 64.5, 'OSSSSURARAK OTOBÜSÜ GEÇER. 💨🚀'], [68.2, 68.8, '17:00'], [68.9, 71.5, 'USTA\'NIN BALON MASAJINA GİDER. 🎈'], [71.6, 73.8, 'MASAJDA OSSSSURUR. 💨'], [73.9, 76.0, 'BÜTÜN BALONLAR PATLAR. 🎈💥'],
  [77.7, 78.6, '18:30 · MAHALLE ŞENLİĞİ'], [78.7, 81.8, 'OSMANTUŞ\'LA TRAMBOLİNDE ZIPLAR. 🤸'], [81.9, 84.6, 'OSSSSURARAK BULUTLARA KADAR UÇAR. ☁️💨'], [88.2, 89.2, 'AKŞAM 20:00'], [89.3, 91.4, 'MİNECRAFT JENNY MOD OYNAR. 🎮💗'], [91.5, 92.8, 'CREEPER PATLAR. 💥'], [92.9, 94.2, 'KLAVYE UÇAR. ⌨️'],
  [96.2, 96.9, '21:30'], [97.0, 99.9, 'DİŞLERİNİ FIRÇALARKEN BİLE OSSSSURUR. 🪥💨'], [100.0, 101.4, 'AYNA ÇATLADI. 🪞'], [103.2, 104.1, 'GECE 23:00 🌙'], [104.2, 107.2, 'YATMADAN ÖNCE SON BİR OSSSSURUK. 💨'], [107.4, 108.6, 'İYİ GECELER. 😴']];
const STAMPS2 = [[5.0, 'OSSSSS 💨', '#9ccf5a'], [14.0, '45 DK 🚽', '#ffd84a'], [19.6, 'TAK TAK TAK 🌀', '#ff9f1a'], [29.6, '67 🤲', '#ffd84a'], [36.8, 'OSSSSS 💨', '#9ccf5a'], [38.3, 'K.O. 😵', '#ff4f4f'], [43.6, '🫘 x1', '#ff9f1a'], [44.6, '🫘 x2', '#ff9f1a'], [45.6, '🫘 x3', '#ff9f1a'], [46.6, 'GAZ %100 ⛽', '#58ff3a'],
  [50.5, 'BASUR PATLADI 💥', '#ff4f4f'], [62.0, 'OSSSSS 🚀', '#9ccf5a'], [72.1, 'OSSSSS 💨', '#9ccf5a'], [74.0, 'PAT PAT PAT 🎈', '#ff7cc8'], [81.9, 'OSSSSS 🚀', '#9ccf5a'], [91.5, 'BOOM 💥', '#ff4f4f'], [92.7, 'KLAVYE GİTTİ ⌨️', '#3ad7ff'], [98.0, 'OSSSSS 💨', '#9ccf5a'], [99.0, 'ÇATT 🪞', '#bfe3ff'], [105.4, 'OSSSSS 💨', '#9ccf5a']];
const lights = (bg, fog, h, d, dp, dt) => { scene.background = new THREE.Color(bg); scene.fog = fog; hemi.intensity = h; dir.intensity = d; dir.position.copy(dp); dir.target.position.copy(dt); if (!dir.target.parent) scene.add(dir.target); };
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-4);
  if (CARD !== null) return renderCard(t);
  el.title.style.top = ''; el.small.style.top = ''; el.title.style.fontSize = '';
  all.forEach(c => { c.reset(); c.root.rotation.order = 'YXZ'; c.root.quaternion.identity(); c.root.scale.setScalar(c === osman ? 1.1 : c === usta ? 1.15 : c === hoca ? 1.13 : c === doc ? 1.05 : 1); c.head.rotation.set(0, 0, 0); }); parts.forEach(m => m.visible = false);
  sen.body.children[0].scale.set(1, 1, 1);
  big.visible = false; heli.forEach(m => m.visible = false); heliStr.visible = false; pool.visible = false;
  G.forEach(g => g.visible = false); room.visible = false; gM.visible = false; gO.visible = false; G2.visible = false;
  drops.forEach(m => m.visible = false); splats2.forEach(m => m.visible = false); geyser.forEach(m => m.visible = false); pipeSegs.forEach(([m, j]) => { m.visible = false; j.visible = false; }); tipCap.visible = false; flood.visible = false; vPipe.forEach(m => m.visible = false); tramp.visible = false; clouds.forEach(m => m.visible = false);
  amb.visible = false; heliG.visible = false; rope.visible = false; kit.visible = false; simit.visible = false; tube.visible = false; ambGlow.intensity = 0; pink.intensity = 0; glow.visible = false; auraP.forEach(m => m.visible = false); fC.forEach(m => m.visible = false); zz.forEach(s => s.visible = false); stars.forEach(s => s.visible = false);
  phone.visible = false; flyKey.visible = false; brush.visible = false; spoon.visible = false; beanBowl.visible = false; plates.forEach(m => m.visible = false); crack.visible = false; myCloud.visible = false; roomLamp.intensity = 0; creeper.visible = true; creeper.rotation.set(0, 0, 0); creeper.scale.set(1, 1, 1); creeper.position.set(0, 0, 0);
  bowl.visible = false; watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = t > 49.5 && t < 58.5; }); watchS.visible = t > 49.5 && t < 58.5; wallBal.forEach(m => m.visible = true);
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', sayAt = null, filt = 'saturate(1.15) contrast(1.06)';
  const A = sen; A.root.visible = true; A.face('happy'); shades.visible = false;
  const roomScene = (night) => { room.visible = true; lights(night ? '#0b1030' : '#bfe3ff', null, night ? .35 : 1.0, night ? .15 : .8, V3(-6, 8, 2), V3(0, 0, 0));
    if (roomWin) roomWin.material.color.set(night ? '#0d1640' : '#9fd8ff'); if (roomMoon) roomMoon.visible = night; if (roomKey) roomKey.visible = true; blanket.position.set(2.6, .58, 1.5); blanket.rotation.set(0, 0, 0); alarm.rotation.set(0, 0, 0); alarm.position.y = .7; };
  const lieBed = () => { A.root.quaternion.copy(lieQ); A.root.position.copy(V3(2.95, .75, 1.5)).sub(V3(0, .9, 0).applyQuaternion(lieQ)); };
  const ring = () => { alarm.rotation.z = Math.sin(t * 60) * .15; alarm.position.y = .7 + Math.abs(Math.sin(t * 30)) * .04; };
  let watch = null; // [txt, time, big]
  if (t < 9.5) {
    // ===== 1) 07:00 UYANIŞ =====
    roomScene(false); lieBed(); A.face('relaxed');
    if (t > 3.3 && t < 5.0) { ring(); A.face('angry'); }
    if (t > 5.0) { const e = t - 5.0, k = clamp(e / .8); const qq = lieQ.clone().slerp(standQ, k); A.root.quaternion.copy(qq); const p = V3(lerp(2.95, 2.2, k), .75 + Math.sin(k * Math.PI) * 1.4 + lerp(0, .15, k), lerp(1.5, 2.7, k)); A.root.position.copy(p).sub(V3(0, .9, 0).applyQuaternion(qq));
      if (k >= 1) { A.root.position.y = 0; A.face('happy'); A.armL.rotation.x = A.armR.rotation.x = t > 6.5 ? -2.9 + Math.sin(t * 3) * .1 : -2.6; A.armL.rotation.z = -.2; A.armR.rotation.z = .2; } else { A.face('shock'); A.armL.rotation.x = A.armR.rotation.x = -2.6; }
      blanket.position.y = .58 + Math.sin(clamp(e / 1.0) * Math.PI) * 1.6; blanket.rotation.z = clamp(e / 1) * 3; }
    puffs(t, V3(2.2, .8, 1.5), V3(-1, .4, 0), 5.0, 1.8, 14, 0, 1.2);
    if (t < 2.3) { const k = seg(t, 0, 2.3); cam.set(lerp(-1.5, .2, k), 2.6, 3.6); look.set(2.6, .8, 1.5); }
    else if (t < 5.0) { cam.set(1.4, 1.5, 3.3); look.set(3.1, .8, 1.8); fov = 50; }
    else { cam.set(-.6, 2.2, 4.2); look.set(2.4, 1.1, 1.8); fov = 58; if (t < 5.4) shk = .06; }
  } else if (t < 17) {
    // ===== 2) TUVALET =====
    gO.visible = true; lights('#cfe8f2', null, 1.0, .7, V3(OX, 10, 5), V3(OX - 2, 0, -2));
    A.root.position.set(OX - 2, .1, -2.1); A.sit(); A.armL.rotation.x = -1.2; A.armR.rotation.x = -1.3; A.head.rotation.x = .35; A.face(Math.floor(t * 1.5) % 3 === 2 ? 'happy' : 'sneaky'); A.body.rotation.x = .12;
    phone.visible = true; phone.position.copy(atHand(A, true, V3(-.15, -.72, .12))); phone.rotation.set(-.6, 0, 0);
    const tl = seg(t, 10.6, 15.5); cam.set(OX - 2 + 2.2 * Math.sin(.5 + tl * .5), 1.6 + tl * .2, -2.1 + 2.2 * Math.cos(.5 + tl * .5)); look.set(OX - 2, .95, -2.1); fov = 52;
  } else if (t < 24.5) {
    // ===== 3) MERDİVEN =====
    G[1].visible = true; lights('#d8d4c8', null, 1.0, .8, V3(SX + 4, 10, 4), V3(SX, 0, -4));
    const stairY = z => z >= 0 ? 2 : (z <= -4 ? 0 : 2 - Math.ceil(-z / .5) * .25);
    if (t < 19.6) { A.root.position.set(SX, 2, lerp(2.6, 0, seg(t, 17, 19.6))); A.root.rotation.y = Math.PI; A.walk(t, 15, 1.0); A.face('scared'); }
    else if (t < 21.2) { const k = seg(t, 19.6, 21.2), z = lerp(0, -5.2, k), y = Math.max(stairY(z), 0) + .45 + Math.abs(Math.sin(k * Math.PI * 7)) * .3; poseQ(A, V3(SX, y + .45, z), k * Math.PI * 6, Math.PI, 0, .9); A.face('shock'); A.armL.rotation.z = -1.0; A.armR.rotation.z = 1.0; }
    else if (t < 22.8) { poseQ(A, V3(SX, .25, -5.9), Math.PI / 2, Math.PI, 0, .9); A.face('scared'); A.armL.rotation.z = -1.2; A.armR.rotation.z = 1.2; starRing(t, A.headPos(), .75); }
    else { A.root.position.set(SX, 0, lerp(-6.5, -9.5, seg(t, 22.8, 24.5))); A.root.rotation.y = Math.PI; A.walk(t, 15, 1.0); A.face('scared'); }
    if (t < 19.6) { cam.set(SX - 1.0, 3.2, -1.6); look.set(SX, 2.4, 1.6); }
    else if (t < 22.8) { cam.set(SX + 1.2, 2.6, -10.0); look.set(SX, .9, -3.6); fov = 62; }
    else { cam.set(SX - .8, 1.8, -12.5); look.set(SX, 1.0, -7.5); }
  } else if (t < 33 || (t >= 41.5 && t < 49.5)) {
    // ===== 4) SINIF (ders) / 6) ÖĞLE YEMEĞİ =====
    const lunch = t >= 41.5;
    G[0].visible = true; drawProj('desk', t); lights('#e8e4da', null, 1.0, .8, V3(CX + 3, 10, 6), V3(CX, 0, 0)); wallHole.visible = false;
    const seatAt = (c, x, z) => { c.root.visible = true; c.root.position.set(CX + x, .03, z); c.root.rotation.y = Math.PI; c.sit(); c.armL.rotation.x = c.armR.rotation.x = -1.2; };
    const mates = [extras[3], extras[0], extras[1]]; seatAt(extras[3], 1.6, 1.8); seatAt(extras[0], -1.6, -.6); seatAt(extras[1], 1.6, -.6);
    hoca.root.visible = !lunch; hoca.root.position.set(CX - .5, 0, -3.9); hoca.face('talk'); hoca.armR.rotation.x = -1.4 + Math.sin(t * 3) * .3;
    A.root.position.set(CX - 1.6, .03, 1.8); A.root.rotation.y = Math.PI; A.sit();
    if (!lunch) {
      if (t < 29.5) { A.body.rotation.x = .75; A.armL.rotation.x = A.armR.rotation.x = -1.9; A.armL.rotation.z = .5; A.armR.rotation.z = -.5; A.face('relaxed'); zzz(t, A.headPos()); }
      else { A.face('happy'); const s = Math.sin((t - 29.6) * 11); A.armL.rotation.x = -1.4 + s * .45; A.armR.rotation.x = -1.4 - s * .45; A.armL.rotation.z = -.2; A.armR.rotation.z = .2; A.body.position.y = Math.abs(s) * .04; if (t > 29.6) { hoca.face('shock'); hoca.armR.rotation.x = 0; mates.forEach((c, i) => { c.face('happy'); c.root.position.y += Math.abs(Math.sin(t * 9 + i)) * .12; c.armL.rotation.x = -1.4 + Math.sin(t * 11 + i) * .45; c.armR.rotation.x = -1.4 - Math.sin(t * 11 + i) * .45; }); } }
      if (t > 27.4 && t < 29.5) { hoca.face('angry'); hoca.armR.rotation.x = -1.6; }
      if (t < 27.3) { const h = A.headPos(); cam.set(h.x + 1.3, 1.9, h.z - 1.3); look.set(h.x, .9, h.z); fov = 50; }
      else if (t < 29.5) { cam.set(CX - 2.6, 2.3, 3.4); look.set(CX - .5, 1.6, -3.6); fov = 52; sayAt = hoca.headPos(); }
      else if (t < 31.8) { const h = A.headPos(); cam.set(h.x + .4, 1.6, h.z - 1.9); look.set(h.x, 1.05, h.z); fov = 54; sayAt = h; }
      else { cam.set(CX + 3.5, 2.6, -3.2); look.set(CX - 1, 1.0, 1.4); fov = 58; }
    } else {
      beanBowl.visible = true; beanBowl.position.set(CX - 1.6, .81, 1.15);
      const n = t > 45.6 ? 3 : t > 44.6 ? 2 : t > 43.6 ? 1 : 0; for (let i = 0; i < n; i++) { plates[i].visible = true; plates[i].position.set(CX - 1.05, .77 + i * .04, 1.2); }
      if (t < 46.4) { const s = Math.sin(t * 9); A.armR.rotation.x = -1.3 - s * .35; A.armL.rotation.x = -1.0; spoon.visible = true; spoon.position.copy(atHand(A, true)); spoon.rotation.set(-.6, 0, 0); A.face(s > 0 ? 'happy' : 'talk'); A.head.rotation.x = .15; }
      else { A.face('sneaky'); A.armL.rotation.x = A.armR.rotation.x = -.4; A.armR.rotation.z = .2; }
      A.body.children[0].scale.z = 1 + seg(t, 43.0, 47.0) * .9 + (t > 46.6 ? Math.sin(t * 14) * .05 : 0);
      mates.forEach((c, i) => { c.face(t > 46.6 ? 'scared' : 'happy'); });
      if (t < 46.4) { cam.set(CX - 3.4, 2.0, .2); look.set(CX - 1.3, 1.0, 2.3); fov = 54; } else { const h = A.headPos(); cam.set(h.x + .9, 1.5, h.z - 2.1); look.set(h.x, 1.0, h.z); fov = 54; }
    }
  } else if (t < 41.5 || (t >= 49.5 && t < 58.5)) {
    // ===== 5) ÇAYIR: CREEPER / 7) BASUR + HELİKOPTER =====
    G[3].visible = true; cobble.visible = false; lights('#87c8ff', new THREE.Fog('#a8d8ff', 30, 90), 1.0, 1.1, V3(FX + 8, 14, 8), V3(FX, 0, 0));
    if (t < 41.5) {
      A.root.position.set(FX - 1, 0, 1); A.face(t > 38.6 ? 'sneaky' : 'happy'); A.armL.rotation.x = A.armR.rotation.x = -.2; if (t > 35.6 && t < 36.8) { A.face('scared'); A.head.rotation.y = .5; }
      if (t > 38.6) { shades.visible = true; A.armR.rotation.x = -2.3; A.armR.rotation.z = .3; }
      const k = seg(t, 33.5, 36.3); creeper.position.set(lerp(2.5, .0, k), 0, lerp(-4, -.9, k)); creeper.rotation.y = Math.atan2(-1 - creeper.position.x, 1 - creeper.position.z); crLegs.forEach((l, i) => l.rotation.x = t < 36.3 ? Math.sin(t * 6 + (i % 2) * Math.PI) * .6 : 0);
      if (t > 36.8 && t < 38.3) creeper.scale.set(1, 1 + Math.sin(t * 40) * .06, 1);
      if (t > 38.3) { const kk = eo(seg(t, 38.3, 38.7)); creeper.rotation.order = 'YXZ'; creeper.rotation.x = -kk * Math.PI / 2; starRing(t, V3(FX + .0, 0, -.9 - 1.3), .35, .6); }
      fartOf(A, t, 36.8, 1.9, 16, 0, 1.6);
      if (t < 36.6) { cam.set(FX + 3, 1.8, 4.5); look.set(FX - .2, 1.0, -1); }
      else if (t < 38.2) { cam.set(FX + 4, 2.5, 5); look.set(FX - .3, 1.0, -1); fov = 60; if (t < 37.1) shk = .06; }
      else { cam.set(FX + 1.8, 1.3, .9); look.set(FX - .1, .35, -1.6); fov = 55; }
      if (t > 40.0) { cam.set(FX + 3, 1.8, 4.5); look.set(FX - .6, 1.0, 0); }
    } else {
      creeper.visible = false;
      A.root.position.set(FX - 1, 0, 1); A.face('happy');
      if (t > 50.5 && t < 51.8) { const e = t - 50.5; A.root.position.y = Math.max(0, Math.sin(Math.min(1, e / .5) * Math.PI) * .6); A.face('shock'); A.armL.rotation.x = A.armR.rotation.x = -2.8; burst(t, 50.5, V3(FX - 1, .6, 1), { n: 50, spd: 3, up: 4, col: ['#ff4f4f', '#ffffff', '#ffd84a'], size: .1 }); if (e < .4) { fl = .5 * (1 - e / .4); fcol = '#ff2020'; shk = .08; } }
      if (t > 51.6 && t < 53.4) { A.armL.rotation.x = -1.8; A.armL.rotation.z = -.5; if (t > 51.9) { A.armR.rotation.x = -1.5; A.armR.rotation.z = .6; } A.face('angry'); }
      if (t > 53.4 && t < 56.4) A.face('scared');
      if (t >= 56.4) { A.root.position.y = -.2; A.sit(); simit.visible = true; simit.position.set(FX - 1, .11, 1); shades.visible = t > 57.0; A.face('relaxed'); }
      heliG.visible = true; { const hov = V3(FX - 1, 7.4, -.6); let hp; if (t < 54.2) hp = V3(FX - 34, 15, -26).lerp(hov, eo(seg(t, 52.4, 54.2))); else hp = hov.clone().add(V3(Math.sin(t * 1.3) * .1, Math.sin(t * 2.1) * .1, 0)); heliG.position.copy(hp); heliG.rotation.set(t < 54.2 ? .15 : 0, .6, 0); rotor.rotation.y = t * 25; }
      if (t > 54.2) { doc.root.visible = true; const k = seg(t, 54.2, 55.6); doc.root.position.set(FX - 1, lerp(heliG.position.y - 2.4, 0, eo(k)), -.6); if (k < 1) { doc.armL.rotation.x = doc.armR.rotation.x = -2.9; doc.face('shock'); rope.visible = true; const top = heliG.position.y - .9, bot = doc.root.position.y + 1.9; rope.position.set(FX - 1, (top + bot) / 2, -.6); rope.scale.set(.04, Math.max(.01, top - bot), .04); } else { doc.face('happy'); doc.armL.rotation.x = doc.armR.rotation.x = -1.0; }
        if (t < 56.4) { simit.visible = true; simit.position.copy(atHand(doc, true)); } kit.visible = true; kit.position.copy(atHand(doc, false)); }
      if (t > 51.6 && t < 56.8) { const a = 51.9, b = 55.6; watch = t < a ? ['BAS 👇', ''] : t < b ? ['DOKTOR YOLDA 🚁', (s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.round(s) % 60).padStart(2, '0'))(600 - seg(t, a, b) * 73)] : ['GELDİ ✅', '08:47']; }
      if (t < 51.6) { const h = A.headPos(); cam.set(h.x + 1.0, 1.7, h.z + 1.8); look.set(h.x - .1, 1.0, h.z); fov = 52; }
      else if (t < 53.6) { cam.set(FX + 5, 2.0, 7); look.set(FX - 4, 5, -8); fov = 60; }
      else if (t < 56.4) { cam.set(FX + 4.5, 2.4, 8.5); look.set(FX - .5, 3.6, -.5); fov = 64; sayAt = t > 55.7 ? doc.headPos() : null; }
      else { cam.set(FX - .55, 1.15, 3.4); look.set(FX - 1, .8, 1); fov = 50; }
    }
  } else if (t < 68) {
    // ===== 8) OTOBÜS (eski sahne, 34 sn kaydırılmış) =====
    const tt = t - 34;
    G[2].visible = true; bus.visible = true; lights('#6f7d8c', new THREE.Fog('#7a8898', 14, 70), .8, .5, V3(RX + 5, 10, 5), V3(RX, 0, -3));
    const rp = rainGeo.attributes.position.array; for (let i = 0; i < RN; i++) { const x = -4 + hash(i) * 11, z = -40 + hash(i + 500) * 50, y = (((hash(i + 900) * 8 - t * 12) % 8) + 8) % 8; rp[i * 6] = x; rp[i * 6 + 1] = y; rp[i * 6 + 2] = z; rp[i * 6 + 3] = x + .02; rp[i * 6 + 4] = y + .35; rp[i * 6 + 5] = z; } rainGeo.attributes.position.needsUpdate = true;
    const busZ = tt < 25.0 ? -1.5 : tt < 30.0 ? -1.5 - Math.pow(tt - 25.0, 1.5) * 2.6 : -30.6 - (tt - 30) * 1.2; bus.position.set(3.2, 0, busZ);
    let az;
    if (tt < 25.6) { A.root.position.set(RX - .8, .15, -3); A.root.rotation.y = tt < 25.1 ? Math.PI / 2 : Math.PI; A.face(tt < 25.1 ? 'happy' : 'shock'); A.armR.rotation.x = tt > 25.1 ? -2.6 : 0; }
    else if (tt < 28.0) { az = lerp(-3, -8.5, seg(tt, 25.6, 28.0)); A.root.position.set(RX + .2, .15, az); A.root.rotation.y = Math.PI; A.walk(t, 13, .9); A.face(tt > 26.5 && tt < 27.6 ? 'sneaky' : 'angry'); if (tt > 26.5) shades.visible = true; }
    else if (tt < 30.0) { const k = seg(tt, 28.0, 30.0); az = lerp(-8.5, -38, k * k * (3 - 2 * k)); poseQ(A, V3(RX + 1.0, .9 + Math.sin(k * Math.PI) * .5, az), 1.25, Math.PI, Math.sin(t * 20) * .05, .9); A.armL.rotation.x = A.armR.rotation.x = -3.0; A.face('happy'); shades.visible = true;
      for (let j = 0; j < 30; j++) { const tb = 28.0 + j * .066; const e = tt - tb; if (e < 0 || e > 1.2) continue; const kb = seg(tb, 28.0, 30.0), zb = lerp(-8.5, -38, kb * kb * (3 - 2 * kb)); const m = fC[j]; m.visible = true; m.position.set(RX + 1.0 + (hash(j) - .5) * e, .9 + e * .3, zb + .9 + e * .5); m.scale.setScalar(.25 + e * .5); m.material.opacity = .7 * (1 - e / 1.2); } }
    else { A.root.position.set(RX - .8, .15, -38); A.root.rotation.y = 0; shades.visible = true; A.face('happy'); A.armR.rotation.x = -2.4; A.armR.rotation.z = .3; }
    if (tt < 25.6) { cam.set(RX - .3, 1.9, 1.8); look.set(RX + 1.8, 1.2, -6); fov = 56; }
    else if (tt < 26.5 || (tt >= 27.6 && tt < 28.0)) { const p = A.root.position; cam.set(RX - .6, 2.0, p.z + 3.5); look.set(RX + 1.5, 1.2, p.z - 8); fov = 56; }
    else if (tt < 27.6) { const h = A.headPos(); cam.set(h.x - .2, 1.7, h.z - 1.7); look.set(h.x, 1.55, h.z); fov = 50; sayAt = h; }
    else if (tt < 30.0) { const p = A.root.position; cam.set(RX - 1.0, 1.9, p.z + 3.0); look.set(p.x + .4, 1.0, p.z - 2.5); fov = 62; if (tt < 28.3) shk = .06; }
    else { cam.set(RX - .4, 1.9, -33.5); look.set(RX + .5, 1.2, -38.5); fov = 55; }
  } else if (t < 77.5) {
    // ===== 9) BALON MASAJI =====
    gM.visible = true; lights('#ffd9e8', null, 1.05, .7, V3(MX + 3, 8, 5), V3(MX, 0, 0));
    lieDown(A); A.root.rotation.order = 'XYZ'; A.face(t > 72.1 ? 'happy' : 'relaxed');
    usta.root.visible = true; usta.root.position.set(MX + .95, 0, .1); usta.root.rotation.y = -Math.PI / 2; usta.face('happy'); usta.armL.rotation.x = usta.armR.rotation.x = -1.4;
    if (t < 72.3) { big.visible = true; const zz2 = Math.sin(t * 2.2) * .5 - .2; big.position.set(MX, 1.55, zz2); big.scale.set(.5, .48, .5); big.rotation.set(t * 3, 0, 0); usta.armL.rotation.x = usta.armR.rotation.x = -1.2; }
    else { burst(t, 72.3, V3(MX, 1.55, 0), { n: 50, spd: 5, up: 3, col: PAL, size: .12 }); const e = t - 72.3; const k = clamp(e / .4); usta.root.position.set(MX + .95 + k * 2.0, Math.sin(k * Math.PI) * .6, .1); usta.face(e < 1.2 ? 'shock' : 'scared'); usta.armL.rotation.x = usta.armR.rotation.x = -2.6; usta.armL.rotation.z = -.6; usta.armR.rotation.z = .6; }
    wallBal.forEach((m, i) => { const tp = 73.9 + (i % 36) * .045; m.visible = t < tp; });
    if (t > 73.9 && t < 76.5) { parts.forEach((m, i) => { const b = wallBal[i % wallBal.length]; const tp = 73.9 + (i % 36) * .045, e = t - tp; if (e < 0 || e > .6) { m.visible = false; return; } m.visible = true; b.updateMatrixWorld(true); const p = b.getWorldPosition(V3(0, 0, 0)); m.material.color.set(PAL[i % 8]); m.position.set(p.x + (hash(i) - .5) * e * 3, p.y + (hash(i + 3) - .3) * e * 3, p.z + (hash(i + 5) - .5) * e * 3); m.scale.setScalar(.09); }); }
    fartOf(A, t, 72.1, 1.8, 14, 0, 1.2);
    if (t < 71.5) { cam.set(MX + 2.6, 2.4, 2.8); look.set(MX, 1.1, -.2); fov = 55; }
    else if (t < 73.8) { cam.set(MX - 2.0, 2.2, 2.2); look.set(MX + .2, 1.2, -.2); fov = 56; if (t > 72.1 && t < 72.6) shk = .06; }
    else { cam.set(MX - 2.6, 2.6, 3.4); look.set(MX + 1, 1.8, -2); fov = 62; shk = t < 75.6 ? .02 : 0; }
  } else if (t < 88) {
    // ===== 10) MAHALLE ŞENLİĞİ: TRAMBOLİN =====
    G2.visible = true; tramp.visible = true; clouds.forEach(m => m.visible = true); lights('#87c8ff', new THREE.Fog('#a8d8ff', 80, 320), 1.0, 1.0, V3(OX + TX + 20, 60, 30), V3(OX + TX, 0, TZ));
    const bounce = (ph) => .88 + Math.abs(Math.sin(t * 3.2 + ph)) * 1.7;
    osman.root.visible = true; osman.root.position.set(OX + TX + .9, bounce(1.3), TZ); faceTo(osman, OX + TX, TZ + 6); osman.face('happy'); osman.armL.rotation.x = osman.armR.rotation.x = -2.6;
    yusuf.root.visible = true; yusuf.root.position.set(OX + TX - 4.2, 0, TZ + 3.8); faceTo(yusuf, OX + TX, TZ); vefa.root.visible = true; vefa.root.position.set(OX + TX + 4.4, 0, TZ + 3.5); faceTo(vefa, OX + TX, TZ);
    [yusuf, vefa].forEach((c, i) => { c.face(t > 81.9 ? 'shock' : 'happy'); c.armL.rotation.x = c.armR.rotation.x = t > 81.9 ? -2.7 : -2.6 + Math.sin(t * 8 + i) * .3; });
    let ay;
    if (t < 81.9) { ay = bounce(0); A.root.position.set(OX + TX - .8, ay, TZ); faceTo(A, OX + TX - .8, TZ + 6); A.armL.rotation.x = A.armR.rotation.x = -2.6; A.face('happy'); }
    else if (t < 84.2) { const k = eo(seg(t, 81.9, 84.2)); ay = lerp(bounce(0), 60.2, k); A.root.position.set(OX + TX - .8, ay, TZ); A.armL.rotation.x = A.armR.rotation.x = -3.0; A.face('happy'); shades.visible = true;
      for (let j = 0; j < 34; j++) { const tb = 81.9 + j * .065, e = t - tb; if (e < 0 || e > 1.4) continue; const m = fC[j]; m.visible = true; m.position.set(OX + TX - .8 + (hash(j) - .5) * e, lerp(bounce(0), 60.2, eo(seg(tb, 81.9, 84.2))) - .2 - e * .3, TZ + (hash(j + 2) - .5) * e); m.scale.setScalar(.3 + e * .6); m.material.opacity = .7 * (1 - e / 1.4); } }
    else { ay = 60.2; A.root.position.set(OX + TX - .8, 60.15, TZ); A.sit(); shades.visible = true; A.face('happy'); A.armR.rotation.x = -2.4 + Math.sin(t * 6) * .3; A.armR.rotation.z = .4; }
    myCloud.visible = t > 83.0; myCloud.position.set(OX + TX - .8, 59.4, TZ);
    if (t > 81.9) { osman.face('shock'); osman.head.rotation.x = -.9; }
    if (t < 81.8) { cam.set(OX + TX + 1, 3.4, TZ + 9.5); look.set(OX + TX, 1.9, TZ); fov = 55; sayAt = t > 79.0 && t < 80.8 ? osman.headPos() : null; }
    else if (t < 84.2) { cam.set(OX + TX - 7, ay - 1.5, TZ + 10); look.set(OX + TX - .8, ay + .5, TZ); fov = 58; }
    else { cam.set(OX + TX + 1.8, 61.4, TZ + 4.4); look.set(OX + TX - .8, 60.4, TZ); fov = 55; sayAt = A.headPos(); }
  } else if (t < 96) {
    // ===== 11) MİNECRAFT JENNY MOD =====
    const tt = Math.max(33.0, t - 56.1);
    roomScene(true); roomLamp.intensity = 1.6;
    A.root.position.set(0, .04, -1.7); A.root.rotation.y = Math.PI; A.sit(); A.type(t); A.face('sneaky');
    if (tt < 34.6) drawScreen(roomMon, 'jenny', 0, t); else drawMC(roomMon, tt < 35.4 ? 'creeper' : 'boom', tt < 35.4 ? tt - 34.6 : t);
    if (tt > 35.4) { A.face('angry'); A.armL.rotation.x = A.armR.rotation.x = -2.7 + Math.sin(t * 18) * .2; A.body.position.y = Math.abs(Math.sin(t * 9)) * .05; roomLamp.color.set(tt < 35.8 && Math.floor(t * 10) % 2 ? '#ffffff' : '#8fb6ff'); } else roomLamp.color.set('#8fb6ff');
    if (tt > 36.4) { roomKey.visible = false; flyKey.visible = true; const e = tt - 36.4; flyKey.position.set(-e * 2.4, .87 + Math.max(-.83, e * 4.5 - e * e * 4), Math.min(1.2, -2.75 + e * 2.2)); flyKey.rotation.set(e * 9, e * 6, 0); if (flyKey.position.y < .1) flyKey.rotation.set(0, 1, 0); }
    if (tt < 34.6) { cam.set(1.6, 1.9, .2); look.set(-.2, 1.1, -2.8); fov = 52; }
    else if (tt < 35.4) { cam.set(.35, 1.45, -1.6); look.set(0, 1.4, -3.2); fov = 45; }
    else if (tt < 36.4) { const h = A.headPos(); cam.set(h.x + .6, 1.5, h.z - 1.2); look.set(h.x, 1.3, h.z); fov = 55; if (tt < 35.7) shk = .05; }
    else { cam.set(2.6, 2.4, 2.4); look.set(-.5, .9, -1.2); fov = 60; }
  } else if (t < 103) {
    // ===== 12) DİŞ FIRÇALAMA =====
    gO.visible = true; lights('#cfe8f2', null, 1.0, .7, V3(OX, 10, 5), V3(OX + 1.6, 0, -2));
    A.root.position.set(OX + 1.6, 0, -1.95); A.root.rotation.y = Math.PI; A.face(t > 98.1 ? (t > 99 ? 'shock' : 'happy') : 'talk');
    if (t < 98.6) { A.armR.rotation.x = -2.05 + Math.sin(t * 20) * .12; A.armR.rotation.z = -.35 + Math.cos(t * 20) * .1; brush.visible = true; brush.position.copy(atHand(A, true)); brush.rotation.set(0, Math.PI / 2, 0); }
    else { A.armL.rotation.x = A.armR.rotation.x = -2.6; if (t > 99.6) { A.root.position.set(OX + .55, 0, -1.3); A.root.rotation.y = Math.PI * .8; } }
    crack.visible = t > 98.4; fartOf(A, t, 98.0, 1.8, 14, 0, 1.1);
    if (t < 97.9) { cam.set(OX + 2.6, 1.8, -.2); look.set(OX + 1.4, 1.4, -2.6); fov = 55; }
    else if (t < 99.6) { cam.set(OX + .3, 1.7, -.4); look.set(OX + 1.6, 1.2, -2.4); fov = 60; if (t > 98.4 && t < 98.8) shk = .05; }
    else { cam.set(OX + 2.4, 1.7, -.4); look.set(OX + 1.4, 1.45, -2.94); fov = 50; }
  } else {
    // ===== 13) GECE + 14) KAPANIŞ =====
    roomScene(true); lieBed(); roomLamp.intensity = t < 107.4 ? .6 : 0; if (t > 107.4) hemi.intensity = .18;
    A.face(t > 111.4 ? 'shock' : t > 105.4 ? 'relaxed' : 'sneaky');
    if (t > 105.4 && t < 107.4) { const e = t - 105.4; blanket.position.y = .58 + Math.sin(clamp(e / .9) * Math.PI) * 1.0; }
    puffs(t, V3(2.2, .8, 1.5), V3(-1, .6, 0), 105.4, 1.9, 14, 20, 1.2);
    if (t > 107.4 && t < 111.4) zzz(t, A.headPos());
    if (t > 111.4) { ring(); shk = .03; }
    if (t < 105.3) { cam.set(.3, 2.0, 3.8); look.set(2.8, .7, 1.5); fov = 52; }
    else if (t < 111) { cam.set(.8, 1.7, 3.4); look.set(2.9, .8, 1.5); fov = 52; if (t < 105.7) shk = .05; }
    else { cam.set(1.4, 1.5, 3.3); look.set(3.1, .8, 1.8); fov = 50; }
  }
  if (sayAt) sayAt = sayAt.clone().add(V3(0, .45, 0));
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .05; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0));
  // akıllı saat
  { const w = $('watch'); w.style.opacity = watch ? 1 : 0; w.classList.remove('big'); if (watch) { $('wbtn').style.display = 'flex'; $('wbtn').style.transform = `scale(${t > 51.9 && t < 52.15 ? .85 : 1})`; setHTML($('wtxt'), watch[0]); setHTML($('wtime'), watch[1]); $('wtime').style.color = t > 55.6 ? '#5cff5c' : '#ffd84a'; } }
  // saat rozeti
  { let i = 0; for (let k = 0; k < SC.length; k++) if (t >= SC[k]) i = k; let ck = CLOCK[i]; if (i === 1) { const m = 7 * 60 + 30 + Math.round(seg(t, 10.6, 15.5) * 45); ck = String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }
    if (i === 13 && t < 111.4) ck = '23:00'; el.aura.style.opacity = t > .2 && !(t > 51.5 && t < 57) ? 1 : 0; el.aura.querySelector('small').textContent = 'SAAT'; setHTML(el.auraV, '⏰ ' + ck); el.aura.style.transform = ''; }
  const sy = SAYS.find(([a, b]) => t >= a && t < b); const say = $('say');
  if (sy && sayAt) { const p = sayAt.clone().project(camera); const x = (p.x * .5 + .5) * 100, y = (-p.y * .5 + .5) * 100; setHTML($('sayN'), sy[2]); setHTML($('sayT'), sy[3]); say.style.opacity = 1; say.style.left = clamp(x, PORT ? 35 : 25, PORT ? 65 : 70) + '%'; say.style.top = clamp(y, 20, 68) + '%'; say.style.transform = `translate(-50%,-100%) scale(${.6 + .4 * easeOutBack(seg(t, sy[0], sy[0] + .25))})`; } else say.style.opacity = 0;
  const cap = timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.opacity = cap ? 1 : 0; el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : '#fff';
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 2.1) { setHTML(el.title, 'ABDULLAH\'IN<br>NORMAL BİR GÜNÜ'); setHTML(el.small, ''); el.title.style.fontSize = '7.5cqw'; el.title.style.opacity = seg(t, .1, .4) * (1 - seg(t, 1.8, 2.1)); el.small.style.opacity = 0; }
  else if (t < 111) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else if (t < 114.2) { setHTML(el.title, 'YARIN DA<br>AYNISI. ⏰'); setHTML(el.small, 'osuruk: 7 · tuvalet: 45 dk · cevap: 67 · fasulye: 3 tabak · creeper: 2 · balon: hepsi · klavye: uçtu · ayna: çatladı'); el.title.style.fontSize = '8cqw'; el.title.style.opacity = seg(t, 111.1, 111.5) * (1 - seg(t, 113.9, 114.2)); el.small.style.opacity = seg(t, 111.5, 111.9) * (1 - seg(t, 113.9, 114.2)); }
  else { setHTML(el.title, 'ABDULLAH GİBİ<br>ARKADAŞINA<br>GÖNDER 💨'); setHTML(el.small, '👉 paylaş 👈'); el.title.style.fontSize = '7.5cqw'; el.title.style.top = '42%'; el.small.style.top = '78%'; el.title.style.opacity = seg(t, 114.2, 114.6); el.small.style.opacity = seg(t, 114.6, 115.0); }
  if (t > 111) { fl = Math.max(fl, .62 * seg(t, 111, 111.3)); fcol = '#000'; }
  if (t < .3) { fl = 1 - t / .3; fcol = '#000'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
