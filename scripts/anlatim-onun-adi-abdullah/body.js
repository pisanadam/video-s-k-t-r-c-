const K0 = 27000, kSTX = K0, kSCX = K0 + 60, kEVX = K0 + 120, kFBX = K0 + 180, kBBX = K0 + 260;
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const jen = (g, W, H, f, sz, txt = 'JENNY MOD') => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = f % 2 ? '#ff5fb0' : '#ff7cc0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(hash(i + f * 31) * W, hash(i * 7 + f) * H, W / 26, W / 26); } g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = sz / 6; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.strokeText(txt, W / 2, H / 2); g.fillText(txt, W / 2, H / 2); };
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
const kSets = []; const kSet = x => { const g = new THREE.Group(); g.position.x = x; scene.add(g); kSets.push(hid(g)); return g; };
const kJT = kCan(256, 160), kJM = new THREE.MeshBasicMaterial({ map: kJT.t }), kJT2 = kCan(256, 160), kJM2 = new THREE.MeshBasicMaterial({ map: kJT2.t });
// taç
const kCrown = new THREE.Group(); scene.add(hid(kCrown)); { const Gd = new THREE.MeshLambertMaterial({ color: '#ffc928', emissive: '#5a3a00' }); block(kCrown, Gd, .56, .14, .56, 0, 0, 0); [[-.22, -.22], [.22, -.22], [-.22, .22], [.22, .22], [0, .26], [0, -.26]].forEach(([a, b]) => block(kCrown, Gd, .1, .2, .1, a, .16, b)); block(kCrown, new THREE.MeshBasicMaterial({ color: '#ff2a6a' }), .1, .1, .03, 0, .02, .29); block(kCrown, new THREE.MeshBasicMaterial({ color: '#2ad0ff' }), .08, .08, .03, -.17, .02, .29); block(kCrown, new THREE.MeshBasicMaterial({ color: '#2ad0ff' }), .08, .08, .03, .17, .02, .29); }
// konfeti
const kConf = []; for (let i = 0; i < 90; i++) { const m = new THREE.Mesh(BOX, new THREE.MeshBasicMaterial({ color: ['#ff5fb0', '#ffd84a', '#5ad1ff', '#7cff6a', '#ffffff'][i % 5] })); m.scale.set(.08, .02, .12); scene.add(m); kConf.push(hid(m)); }
function kConfetti(t, c, t0, life, spread, h) { const e = t - t0; if (e < 0 || e > life) return; kConf.forEach((m, i) => { m.visible = true; const a = hash(i) * 6.28, r = hash(i * 3) * spread; m.position.set(c.x + Math.cos(a) * r + Math.sin(e * 3 + i) * .3, c.y + h - ((e * (1 + hash(i * 7)) * 1.3 + hash(i * 5) * h) % h), c.z + Math.sin(a) * r); m.rotation.set(e * 5 + i, e * 4, i); }); }
// ===== SAHNE (giriş + final) =====
const kST = kSet(kSTX); const kSpots = []; const kNameT = pixTex(512, 128, g => { g.fillStyle = '#1a0a2a'; g.fillRect(0, 0, 512, 128); g.font = '900 92px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = '#7a4a00'; g.strokeText('ABDULLAH', 256, 68); g.fillStyle = '#ffd84a'; g.fillText('ABDULLAH', 256, 68); for (let i = 0; i < 30; i++) { g.fillStyle = '#fff6c0'; g.fillRect(8 + i * 17, 6, 6, 6); g.fillRect(8 + i * 17, 116, 6, 6); } }, true);
const kNameM = new THREE.MeshBasicMaterial({ map: kNameT, color: '#333333' });
{ block(kST, C('#1c1630'), 30, .2, 20, 0, -.1, 0); block(kST, C('#2a1f45'), 10, .6, 5, 0, .3, -1); block(kST, C('#120c22'), 30, 10, .3, 0, 5, -4); plane(kST, kNameM, 8, 2, 0, 5.4, -3.8);
  block(kST, new THREE.MeshLambertMaterial({ color: '#ffc928', emissive: '#3a2400' }), 1.4, .8, 1.4, 0, 1.0, -.6); block(kST, new THREE.MeshLambertMaterial({ color: '#e0e0e0' }), 1.4, .5, 1.4, -1.6, .85, -.6); block(kST, new THREE.MeshLambertMaterial({ color: '#cd7f32' }), 1.4, .35, 1.4, 1.6, .78, -.6);
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(1.3, 7, 20, 1, true), new THREE.MeshBasicMaterial({ color: '#fff6d0', transparent: true, opacity: .14, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); m.position.set(-4.5 + i * 3, 4.1, .5); kST.add(m); kSpots.push(m); } }
const kSpot = new THREE.SpotLight('#fff2c0', 0, 20, .45, .5, 1); kSpot.position.set(kSTX, 9, 4); scene.add(kSpot); scene.add(kSpot.target); kSpot.target.position.set(kSTX, 1, -.6);
// ===== OKUL =====
const kSC = kSet(kSCX); const kBoardT = pixTex(384, 160, g => { g.fillStyle = '#1f4a2f'; g.fillRect(0, 0, 384, 160); g.strokeStyle = '#8a5a2b'; g.lineWidth = 12; g.strokeRect(0, 0, 384, 160); g.font = '900 54px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ff8ac8'; g.fillText('JENNY MOD 💗', 192, 64); g.font = '700 26px "DejaVu Sans",sans-serif'; g.fillStyle = '#ffffff'; g.fillText('ders: jenny mod 101', 192, 122); }, true);
{ block(kSC, L(rep(planks([160, 120, 80]), 8, 8)), 14, .1, 10, 0, -.05, 0); block(kSC, C('#e8dcb8'), 14, 4, .2, 0, 2, -4); block(kSC, C('#e8dcb8'), .2, 4, 10, -7, 2, 0); block(kSC, C('#e8dcb8'), .2, 4, 10, 7, 2, 0);
  plane(kSC, L(kBoardT), 4.8, 2, 0, 2.2, -3.88);
  [[-2.4, 0], [2.4, 0], [-2.4, 2], [2.4, 2], [0, 2]].forEach(([x, z]) => { block(kSC, C('#b8844f'), 1.2, .08, .7, x, .78, z - .1); block(kSC, C('#666'), 1.0, .76, .06, x, .38, z + .2); });
  block(kSC, C('#b8844f'), 1.2, .08, .7, 0, .78, -.1); block(kSC, C('#666'), 1.0, .76, .06, 0, .38, .2);
  block(kSC, C('#222'), .6, .03, .4, 0, .84, -.2); const lp = plane(kSC, kJM, .56, .36, 0, 1.03, -.43); lp.rotation.x = -.15; }
// ===== EV =====
const kEV = kSet(kEVX);
{ block(kEV, L(rep(planks([150, 110, 70]), 8, 8)), 14, .1, 10, 0, -.05, 0); block(kEV, C('#d9c6ef'), 14, 4, .2, 0, 2, -4); block(kEV, C('#d9c6ef'), .2, 4, 10, -7, 2, 0); block(kEV, C('#d9c6ef'), .2, 4, 10, 7, 2, 0); block(kEV, C('#5a2a6a'), 6, .04, 4, 0, .01, 0);
  block(kEV, C('#111'), 2.6, 1.5, .1, 0, 2.2, -3.88); plane(kEV, kJM2, 2.44, 1.37, 0, 2.2, -3.82);
  [[-4.4, 2.4], [4.4, 2.4], [-4.4, 1.0], [4.4, 1.0]].forEach(([x, y], i) => { block(kEV, C('#ffc928'), 1.5, 1.0, .06, x, y + .2, -3.9); plane(kEV, i % 2 ? kJM : kJM2, 1.36, .86, x, y + .2, -3.86); });
  const Gd = C('#ffc928'), Pk = C('#ff6fb5'); block(kEV, Pk, 1.4, .5, 1.1, 0, .45, 1.4); block(kEV, Pk, 1.4, 2.0, .25, 0, 1.4, 1.95); block(kEV, Gd, 1.55, .2, .3, 0, 2.45, 1.95); [[-.6], [0], [.6]].forEach(([x]) => block(kEV, Gd, .18, .3, .3, x, 2.68, 1.95)); block(kEV, Gd, .2, .7, 1.1, -.75, .65, 1.4); block(kEV, Gd, .2, .7, 1.1, .75, .65, 1.4); }
const kTvL = new THREE.PointLight('#ff4fa8', 0, 12, 1.2); kTvL.position.set(kEVX, 2, -2); scene.add(kTvL);
// ===== FUTBOL =====
const kFB = kSet(kFBX); const kGrass = pixTex(32, 32, g => { g.fillStyle = '#3f9a3a'; g.fillRect(0, 0, 32, 32); g.fillStyle = '#4bab44'; g.fillRect(0, 0, 16, 32); }); kGrass.wrapS = kGrass.wrapT = THREE.RepeatWrapping; kGrass.repeat.set(8, 1);
let kNet; const kCrowd = [];
{ block(kFB, L(kGrass), 40, .2, 24, 0, -.1, 0); block(kFB, new THREE.MeshBasicMaterial({ color: '#ffffff' }), .1, .02, 24, 0, .01, 0); block(kFB, new THREE.MeshBasicMaterial({ color: '#ffffff' }), .1, .02, 7, 7.0, .01, 0); block(kFB, new THREE.MeshBasicMaterial({ color: '#ffffff' }), 2, .02, .1, 8, .01, 3.5); block(kFB, new THREE.MeshBasicMaterial({ color: '#ffffff' }), 2, .02, .1, 8, .01, -3.5);
  const Wt = C('#ffffff'); block(kFB, Wt, .15, 2.3, .15, 9, 1.15, -1.9); block(kFB, Wt, .15, 2.3, .15, 9, 1.15, 1.9); block(kFB, Wt, .15, .15, 3.95, 9, 2.3, 0);
  kNet = block(kFB, new THREE.MeshLambertMaterial({ color: '#dddddd', transparent: true, opacity: .45 }), .05, 2.3, 3.8, 10.2, 1.15, 0); block(kFB, new THREE.MeshLambertMaterial({ color: '#dddddd', transparent: true, opacity: .35 }), 1.2, .05, 3.8, 9.6, 2.3, 0);
  for (let r = 0; r < 4; r++) { block(kFB, C('#6a6f80'), 40, .5, 1.2, 0, .25 + r * .5, -8 - r * 1.2); for (let i = 0; i < 34; i++) { const m = block(kFB, C(['#e74c3c', '#f1c40f', '#3498db', '#ecf0f1', '#ff6fb5'][(i + r) % 5]), .4, .5, .3, -17 + i + hash(i + r * 9) * .4, .75 + r * .5, -8 - r * 1.2); kCrowd.push(m); } } }
const kBall = new THREE.Mesh(new THREE.SphereGeometry(.22, 14, 10), L(pixTex(16, 16, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 16, 16); g.fillStyle = '#111'; g.fillRect(2, 2, 4, 4); g.fillRect(10, 8, 4, 4); g.fillRect(4, 11, 3, 3); }))); scene.add(hid(kBall));
// ===== BASKETBOL =====
const kBB = kSet(kBBX); let kRim, kBoard;
{ const fl = pixTex(16, 16, (g, w, h) => noisy(g, w, h, [205, 150, 90], 16)); fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(10, 6); block(kBB, L(fl), 30, .2, 16, 0, -.1, 0); block(kBB, C('#26324a'), 30, 8, .3, 0, 4, -8); block(kBB, new THREE.MeshBasicMaterial({ color: '#ffffff' }), .08, .02, 16, 0, .01, 0); const ck = new THREE.Mesh(new THREE.TorusGeometry(1.6, .04, 6, 40), new THREE.MeshBasicMaterial({ color: '#fff' })); ck.rotation.x = Math.PI / 2; ck.position.y = .02; kBB.add(ck);
  block(kBB, C('#555'), .2, 3.4, .2, 6.6, 1.7, 0); block(kBB, C('#555'), .9, .15, .15, 6.2, 3.3, 0); kBoard = block(kBB, C('#ffffff'), .08, 1.1, 1.7, 5.75, 3.45, 0); block(kBB, new THREE.MeshBasicMaterial({ color: '#e74c3c' }), .09, .45, .6, 5.74, 3.25, 0);
  kRim = new THREE.Group(); kRim.position.set(5.35, 3.05, 0); kBB.add(kRim); const rr = new THREE.Mesh(new THREE.TorusGeometry(.3, .03, 6, 24), C('#ff6a1a')); rr.rotation.x = Math.PI / 2; kRim.add(rr); const nt = new THREE.Mesh(new THREE.CylinderGeometry(.3, .2, .45, 12, 1, true), new THREE.MeshLambertMaterial({ color: '#ffffff', transparent: true, opacity: .55, side: THREE.DoubleSide })); nt.position.y = -.24; kRim.add(nt);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 26; i++) kCrowd.push(block(kBB, C(['#e74c3c', '#f1c40f', '#3498db', '#ecf0f1', '#ff6fb5'][(i + r) % 5]), .4, .5, .3, -13 + i + hash(i * 3 + r) * .4, .75 + r * .6, -7.2 + r * .3)); }
const kBBall = new THREE.Mesh(new THREE.SphereGeometry(.2, 14, 10), C('#e8742a')); scene.add(hid(kBBall));
const cheer = (c, t, i = 0) => { c.face('happy'); c.root.position.y += Math.abs(Math.sin(t * 9 + i)) * .3; c.armL.rotation.x = c.armR.rotation.x = -2.9; c.armL.rotation.z = -.3; c.armR.rotation.z = .3; };
CAPS_PLACEHOLDER
const REV = 2.6, KR1 = 5.92, KR2 = 8.84, F1 = 11.46, KICK = 11.75, GOAL = 12.95, F2 = 16.1, DUNK = 17.7, FIN = 19.7, ENDC = 26.9;
const STAMPS2 = [[REV + .05, 'İŞTE O 👑', '#ffd84a'], [KR1 + .05, 'OKULUN KRALI 👑', '#ffd84a'], [KR2 + .05, 'EVİN KRALI 👑💗', '#ff8ac8'], [F1 + .05, 'OSSSSSSS 💨', '#9ccf5a'], [GOAL + .25, 'GOOOL ⚽', '#ffffff'], [F2 + .05, 'OSSSSSSS 💨', '#9ccf5a'], [DUNK + .05, 'SMAÇ 🏀', '#ff8a3a'], [FIN + .55, 'KRAL 👑', '#ffd84a'], [24.1, 'ABDULLAH!! 👑', '#ffd84a']];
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
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.2) contrast(1.08)';
  const A = sen, f8 = Math.floor(t * 8);
  const S = t < 3.9 ? 0 : t < 7.5 ? 1 : t < 10.7 ? 2 : t < 14.9 ? 3 : t < FIN ? 4 : 0; kSets[S].visible = true;
  kJT.draw('j' + (f8 % 2), (g, W, H) => jen(g, W, H, f8, 40)); kJT2.draw('k' + (f8 % 2), (g, W, H) => jen(g, W, H, f8 + 1, 40, 'JENNY 💗'));
  kSpot.intensity = 0; kTvL.intensity = 0; kSpots.forEach(m => m.visible = false); kNameM.color.set('#333333');
  if (S === 0) { const lit = t > REV; lights('#05030a', null, lit ? .55 : .12, lit ? .35 : .05, V3(kSTX + 3, 12, 8), V3(kSTX, 0, 0)); kSpot.intensity = lit ? 6 : 1.2 + Math.sin(t * 9) * .3; kSpots.forEach((m, i) => { m.visible = true; m.rotation.z = Math.sin(t * 1.6 + i * 1.3) * .35; m.rotation.x = Math.cos(t * 1.2 + i) * .15; m.material.opacity = lit ? .2 : .08; }); if (lit) kNameM.color.set(Math.floor(t * 4) % 2 ? '#ffffff' : '#dddddd'); }
  else if (S === 1) lights('#20222a', null, .95, .6, V3(kSCX + 3, 12, 6), V3(kSCX, 0, 0));
  else if (S === 2) { lights('#20222a', null, .8, .4, V3(kEVX + 3, 12, 6), V3(kEVX, 0, 0)); kTvL.intensity = 1.8; }
  else if (S === 3) lights('#7ecbff', null, 1.0, .9, V3(kFBX + 8, 16, 8), V3(kFBX, 0, 0));
  else lights('#141a2a', null, .9, .7, V3(kBBX + 3, 14, 6), V3(kBBX, 0, 0));
  A.root.visible = true; let crown = false;
  kCrowd.forEach((m, i) => { m.position.y = m.userData.y0 === undefined ? (m.userData.y0 = m.position.y) : m.userData.y0; m.position.y += Math.abs(Math.sin(t * 8 + i)) * (t > GOAL && t < 14.9 || t > DUNK && t < FIN ? .3 : .06); });
  // ===== GİRİŞ =====
  if (S === 0 && t < 3.9) { A.root.position.set(kSTX, .6 + .8, -.6); A.root.rotation.y = 0; A.face(t < REV ? 'sneaky' : 'happy'); if (t > REV) { A.armL.rotation.x = A.armR.rotation.x = -2.9; A.armL.rotation.z = -.4; A.armR.rotation.z = .4; shades.visible = true; A.root.position.y += Math.abs(Math.sin((t - REV) * 7)) * .15 * (1 - seg(t, REV, 3.6)); } else { A.armL.rotation.z = -.15; A.armR.rotation.z = .15; A.head.rotation.y = Math.sin(t * 3) * .2; } }
  // ===== OKUL =====
  if (S === 1) { A.root.position.set(kSCX, .03, .05); A.root.rotation.y = Math.PI; A.sit(); A.face(t < KR1 ? 'happy' : 'relaxed'); A.type(t); crown = t > KR1 - .5;
    [[extras[0], -2.4, 0], [extras[1], 2.4, 0], [extras[2], -2.4, 2], [extras[3], 2.4, 2], [vefa, 0, 2]].forEach(([c, x, z], i) => { c.root.visible = true; c.root.position.set(kSCX + x, .03, z + .15); c.root.rotation.y = Math.PI; c.sit(); c.face('happy'); if (t > KR1) { c.root.rotation.y = Math.PI + Math.atan2(x, z + .1) * 0 + (x === 0 ? 0 : (x > 0 ? -.5 : .5)); c.root.position.y = .03 - .3; c.body.rotation.x = .45 + Math.sin(t * 6 + i) * .25; c.armL.rotation.x = c.armR.rotation.x = -2.6; c.face('happy'); } });
    hoca.root.visible = true; hoca.root.position.set(kSCX + 2.9, 0, -2.6); hoca.root.rotation.y = -.6; hoca.face(t > KR1 ? 'shock' : 'relaxed'); if (t > KR1) { hoca.body.rotation.x = .5; hoca.armL.rotation.x = hoca.armR.rotation.x = -2.4; } }
  // ===== EV =====
  if (S === 2) { A.root.position.set(kEVX, .03 + .2, 1.45); A.root.rotation.y = Math.PI; A.sit(); A.face('happy'); crown = true; shades.visible = t > KR2; A.armL.rotation.x = A.armR.rotation.x = -.9; A.armL.rotation.z = -.5; A.armR.rotation.z = .5; if (t > KR2) { A.armR.rotation.x = -2.6; A.armR.rotation.z = .3 + Math.sin(t * 8) * .2; }
    [[wife, -2.0, .6], [osman, 2.0, .6]].forEach(([c, x, z], i) => { c.root.visible = true; c.root.position.set(kEVX + x, 0, z); c.root.rotation.y = x < 0 ? .9 : -.9; c.face('happy'); if (t > KR2) { c.body.rotation.x = .45 + Math.sin(t * 5 + i) * .2; c.armL.rotation.x = c.armR.rotation.x = -2.5; } }); }
  // ===== FUTBOL =====
  if (S === 3) { kBall.visible = true; const B0 = V3(kFBX + 1.5, .22, 0), GL = V3(kFBX + 10.0, 1.3, .6);
    if (t < F1) { const k = seg(t, 10.7, 11.35); A.root.position.set(kFBX + lerp(-2.5, 1.0, k), 0, 0); A.root.rotation.y = Math.PI / 2; if (k < 1) A.walk(t, 14, .9); A.face(k < 1 ? 'happy' : 'scared'); if (k >= 1) { A.body.rotation.x = .15; shk = .015; } }
    else if (t < KICK + .6) { const k = seg(t, F1 + .05, KICK); A.root.position.set(kFBX + 1.0 + k * .9 + seg(t, KICK, KICK + .6) * 1.8, Math.sin(seg(t, F1, KICK + .6) * Math.PI) * .6, 0); A.root.rotation.y = Math.PI / 2; A.face('shock'); A.body.rotation.x = -.3; A.legR.rotation.x = -1.3; A.armL.rotation.x = A.armR.rotation.x = .9; }
    else { A.root.position.set(kFBX + 3.7, 0, 0); A.root.rotation.y = Math.PI / 2; if (t > GOAL) cheer(A, t); else A.face('shock'); }
    if (t < KICK) kBall.position.copy(B0); else { const k = seg(t, KICK, GOAL); kBall.position.lerpVectors(B0, GL, k); kBall.position.y += Math.sin(k * Math.PI) * .8; if (t > GOAL) { const e = t - GOAL; kBall.position.set(GL.x - Math.min(e, .3), Math.max(.22, GL.y - e * 2.5), GL.z); } kBall.rotation.z = -t * 12; }
    puffs(t, held(A, 0, .8, -.35), V3(-1, .1, 0), F1, 1.8, 26, 0, 1.6);
    const e = t - F1; if (e > 0 && e < 1.3) { rings.forEach((r, i) => { const ee = e * .9 + i * .12; if (ee > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, Math.PI / 2, 0); r.position.set(kFBX + 1.0 - ee * 1.5, .9, 0); r.scale.setScalar(.3 + ee * 1.6); r.material.opacity = .8 * (1 - ee); }); if (e < .5) shk = .05; }
    const gk = extras[3]; gk.root.visible = true; if (t < 12.4) { gk.root.position.set(kFBX + 8.6, 0, Math.sin(t * 4) * .3); gk.root.rotation.y = -Math.PI / 2; gk.face('happy'); gk.armL.rotation.x = gk.armR.rotation.x = -.6; gk.armL.rotation.z = -.8; gk.armR.rotation.z = .8; }
    else { const k = eo(seg(t, 12.4, 12.8)); poseQ(gk, V3(kFBX + 8.6, lerp(.9, .3, k), lerp(0, -1.6, k)), 0, -Math.PI / 2, -k * 1.5); gk.face('shock'); gk.armL.rotation.x = gk.armR.rotation.x = -2.9; }
    kNet.scale.x = 1; kNet.position.x = 10.2 + (t > GOAL && t < GOAL + .6 ? Math.sin((t - GOAL) / .6 * Math.PI) * .5 : 0);
    if (t > GOAL) kConfetti(t, V3(kFBX + 6, 0, 0), GOAL, 2.0, 5, 5); }
  // ===== BASKETBOL =====
  if (S === 4) { kBBall.visible = true; const RIM = V3(kBBX + 5.35, 3.05, 0);
    if (t < F2) { const k = seg(t, 14.9, 16.0); A.root.position.set(kBBX + lerp(-2, 2.2, k), 0, 0); A.root.rotation.y = Math.PI / 2; if (k < 1) A.walk(t, 12, .7); A.face(k < 1 ? 'happy' : 'scared'); A.armR.rotation.x = -.9; kBBall.position.copy(held(A, .4, 0, .45)); kBBall.position.y = .2 + Math.abs(Math.sin(t * 9)) * .7; if (k >= 1) { shk = .015; A.body.rotation.x = .12; } }
    else if (t < DUNK) { const k = eo(seg(t, F2 + .05, DUNK)); A.root.position.set(kBBX + lerp(2.2, 4.85, k), Math.sin(k * Math.PI * .5) * 1.25, 0); A.root.rotation.y = Math.PI / 2; A.face('shock'); A.armR.rotation.x = A.armL.rotation.x = -2.9; A.legL.rotation.x = .5; A.legR.rotation.x = -.4; kBBall.position.copy(held(A, .3, 2.25, .1)); }
    else { const e = t - DUNK; A.root.position.set(kBBX + 4.85, 1.25 - (e > .9 ? Math.min(1.25, (e - .9) * 5) : 0) + Math.sin(e * 14) * .03 * (e < .9 ? 1 : 0), 0); A.root.rotation.y = Math.PI / 2; A.face('happy'); A.armL.rotation.x = A.armR.rotation.x = -2.9; if (e > 1.2) cheer(A, t); kBBall.position.set(RIM.x, RIM.y + .1 - Math.min(e * 3.5, 2.85), RIM.z); kRim.rotation.z = e < .9 ? -.35 + Math.sin(e * 20) * .05 : -.35 * Math.max(0, 1 - (e - .9) * 3) + Math.sin(e * 25) * .08 * Math.max(0, 1 - (e - .9)); }
    if (t < DUNK) kRim.rotation.z = 0;
    const src = held(A, 0, .8, -.35); puffs(t, src, V3(-.6, -1, 0), F2, 1.8, 26, 0, 1.6);
    const e = t - F2; if (e > 0 && e < 1.3) { rings.forEach((r, i) => { const ee = e * .9 + i * .12; if (ee > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.set(kBBX + 2.2, .05, 0); r.scale.setScalar(.3 + ee * 2.0); r.material.opacity = .8 * (1 - ee); }); if (e < .5) shk = .05; }
    if (t > DUNK) kConfetti(t, V3(kBBX + 4, 0, 0), DUNK, 2.0, 5, 5); }
  // ===== FİNAL =====
  if (S === 0 && t >= FIN) { A.root.position.set(kSTX, .6 + .8, -.6); A.root.rotation.y = Math.sin(t * .8) * .2; crown = true; shades.visible = true; A.face('happy'); A.armL.rotation.x = A.armR.rotation.x = -2.9; A.armL.rotation.z = -.4; A.armR.rotation.z = .4; A.root.position.y += Math.abs(Math.sin(t * 4)) * .1;
    const fans = [yusuf, osman, wife, hoca, extras[0], extras[1], extras[2], extras[3], vefa, usta]; fans.forEach((c, i) => { if (!c) return; c.root.visible = true; const a = (i - 4.5) * .32; c.root.position.set(kSTX + Math.sin(a) * 4.2, 0, 1.4 + Math.cos(a) * 1.2 - 1.2 + 1.6); c.root.rotation.y = Math.PI + a * .7; cheer(c, t, i); if (t > 22.6 && t < 23.7) { c.armL.rotation.x = c.armR.rotation.x = -2.9; c.root.position.y += .1; } });
    kConfetti(t, V3(kSTX, 0, 0), FIN, 99, 6, 6); }
  if (crown) { kCrown.visible = true; A.root.updateMatrixWorld(true); const hp = A.head.localToWorld(V3(0, .58, 0)); let drop = 0; if (S === 1) drop = (1 - eo(seg(t, KR1 - .5, KR1 + .1))) * 2.2; kCrown.position.copy(hp).add(V3(0, drop, 0)); A.head.getWorldQuaternion(kCrown.quaternion); if (S === 1 && t > KR1 && t < KR1 + 1.2) starRing(t, hp, hp.y + .3, .4); }
  // ---- kameralar ----
  const hA = () => A.headPos();
  if (t < REV) { const a = t * .25; cam.set(kSTX + Math.sin(a) * 6, 2.6, 6.5 + Math.cos(a)); look.set(kSTX, 3.0, -.6); fov = 55; }
  else if (t < 3.9) { const k = eo(seg(t, REV, 3.6)); cam.set(kSTX + .5, 2.6, lerp(6.5, 4.4, k)); look.set(kSTX, 3.2, -.6); fov = 55; }
  else if (t < 5.6) { cam.set(kSCX + 1.8, 2.0, -2.4); look.set(kSCX, 1.0, .3); fov = 55; }
  else if (t < 7.5) { const h = hA(); cam.set(h.x + .9, h.y + .3, h.z - 2.0); look.set(h.x, h.y - .1, h.z); fov = 52; }
  else if (t < 9.0) { cam.set(kEVX + .2, 1.9, -1.8); look.set(kEVX, 1.4, 1.6); fov = 58; }
  else if (t < 10.7) { const h = hA(); cam.set(h.x + .6, h.y + .1, h.z - 1.6); look.set(h.x, h.y, h.z); fov = 52; }
  else if (t < 12.3) { cam.set(kFBX + .4, 1.4, 4.6); look.set(kFBX + 1.6, .8, 0); fov = 55; }
  else if (t < 14.9) { cam.set(kFBX + 5.5, 2.2, 6.5); look.set(kFBX + 7.5, 1.0, 0); fov = 58; }
  else if (t < 16.9) { cam.set(kBBX + 1.0, 1.6, 5.2); look.set(kBBX + 1.6, 1.0, 0); fov = 56; }
  else if (t < FIN) { cam.set(kBBX + 3.0, 2.2, 4.8); look.set(kBBX + 4.8, 2.6, 0); fov = 58; }
  else if (t < 22.6) { const a = (t - FIN) * .22; cam.set(kSTX + Math.sin(a - .3) * 7, 3.0, 6.5 + Math.cos(a) * .5); look.set(kSTX, 2.0, -.6); fov = 58; }
  else if (t < 24.0) { cam.set(kSTX + 2.5, 4.6, 7.8); look.set(kSTX, 2.0, -.4); fov = 58; }
  else { const k = eo(seg(t, 24.0, 25.0)); cam.set(kSTX + .4, 2.9, lerp(7.5, 4.6, k)); look.set(kSTX, 3.2, -.6); fov = 55; }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > ENDC) filt += ` brightness(${1 - .6 * seg(t, ENDC, ENDC + .4)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > ENDC ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /JENNY/.test(cap) ? '#ff8ac8' : /ABDULLAH/.test(cap) ? '#ffd84a' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, "ABDULLAH'I TANIYAN<br>ARKADAŞINA GÖNDER 👑💨"); setHTML(el.small, 'okul: 👑 · ev: 👑 · futbol: 💨 · basketbol: 💨'); el.title.style.fontSize = '5.0cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ffd84a'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > REV && t < REV + .2) { fl = Math.max(fl, .7); fcol = '#fff6d0'; }
  for (const x of [3.9, 7.5, 10.7, 14.9, FIN]) if (t > x && t < x + .12) { fl = Math.max(fl, .6); fcol = '#ffffff'; }
  for (const x of [F1, F2]) if (t > x && t < x + .3) { fl = Math.max(fl, .45 * (1 - (t - x) / .3)); fcol = '#c8ffb0'; }
  if (t > GOAL && t < GOAL + .15) { fl = Math.max(fl, .5); fcol = '#ffffff'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
