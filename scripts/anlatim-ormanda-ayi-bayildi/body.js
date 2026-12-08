const GX = 24000, DSX = GX + 6000;
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const bM = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false });
const txtS = (g, W, H, bg, lines, col = '#fff') => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; const n = lines.length; lines.forEach(([s, sz], i) => { g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; while (sz > 8 && g.measureText(s).width > W * .92) { sz -= 2; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; } g.lineWidth = sz / 7; g.strokeStyle = 'rgba(0,0,0,.6)'; g.strokeText(s, W / 2, H * (i + .5) / n); g.fillStyle = col; g.fillText(s, W / 2, H * (i + .5) / n); }); };
// ===== KARAKTERLER =====
const jonny = makeChar({ skin: '#f2cba8', hair: '#e8c34a', shirt: '#2f5d9e', sleeve: '#f2cba8', pants: '#2f5d9e', shoe: '#5a3a20', eye: '#2a6bd0', bangs: true }); all.push(jonny);
{ block(jonny.head, C('#d63a3a'), .54, .14, .54, 0, .55, 0); block(jonny.head, C('#d63a3a'), .44, .04, .26, 0, .5, -.36); block(jonny.body, C('#1f3f70'), .52, .04, .27, 0, 1.25, 0); }
const wrn = new THREE.Group(); scene.add(hid(wrn)); block(wrn, C('#9a9a9a'), .06, .45, .04, 0, 0, 0); block(wrn, C('#9a9a9a'), .16, .08, .04, 0, .24, 0);
// ===== ORMAN =====
const FRX = GX + 6000;
const frG = new THREE.Group(); frG.position.set(FRX, 0, 0); scene.add(hid(frG));
const grT = pixTex(16, 16, (g, w, h) => noisy(g, w, h, [96, 150, 70], 22)); grT.wrapS = grT.wrapT = THREE.RepeatWrapping; grT.repeat.set(300, 300);
const leafB = [], leafM = [new THREE.MeshLambertMaterial({ color: '#2f7d32' }), new THREE.MeshLambertMaterial({ color: '#3c9440' }), new THREE.MeshLambertMaterial({ color: '#27692b' })];
const tree = (x, z, h, s = 1) => { const TK = C('#6b4423'); block(frG, TK, .5 * s, h, .5 * s, x, h / 2, z); [[0, h + .2, 0, 2.6], [0, h + 1.3, 0, 1.9], [0, h + 2.2, 0, 1.1]].forEach(([dx, y, dz, w], i) => { const m = block(frG, leafM[i % 3], w * s, 1.1 * s, w * s, x + dx, y, z + dz); m.userData.s0 = m.scale.clone(); leafB.push(m); }); };
{ block(frG, L(grT), 3000, .4, 3000, 0, -.2, 0);
  for (let i = 0; i < 120; i++) { const a = hash(i * 3) * Math.PI * 2, r = 9 + hash(i * 5) * 70; const x = Math.cos(a) * r, z = Math.sin(a) * r - 4; tree(x, z, 3 + hash(i * 7) * 3, .9 + hash(i * 11) * .5); }
  tree(-4, -6.5, 4.5, 1.1); tree(5.5, -8, 4, 1); tree(-7.5, -2, 4.2, 1.1); tree(8, -3, 3.8, 1);
  // kamp
  const LG = C('#7a4a22'); const lg = block(frG, LG, 2.6, .42, .42, 0, .21, -1.5); block(frG, C('#5a3418'), .1, .4, .4, 1.31, .21, -1.5);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; block(frG, C('#888888'), .3, .22, .3, Math.cos(a) * .55, .11, .6 + Math.sin(a) * .55); }
  [0, 1.2, 2.4].forEach(a => { const m = block(frG, C('#5a3418'), 1.0, .16, .16, 0, .14, .6); m.rotation.y = a; });
  // çalılar
  for (let i = 0; i < 6; i++) block(frG, leafM[i % 3], 1.4 + hash(i) * .8, 1.1 + hash(i * 3) * .5, 1.2, 4 + (i % 3) * 1.1, .55, -5 + Math.floor(i / 3) * .9); }
const bush = []; frG.children.slice(-6).forEach(m => bush.push(m));
// büyük ağaç + dal
const bigT = new THREE.Group(); bigT.position.set(FRX - 4, 0, 1.2); scene.add(hid(bigT)); const brA = new THREE.Group(), brB = new THREE.Group();
{ const TK = C('#6b4423'); block(bigT, TK, .8, 7, .8, 0, 3.5, 0); [[0, 7.3, 0, 4], [0, 8.4, 0, 2.8], [0, 9.3, 0, 1.6]].forEach(([dx, y, dz, w], i) => { const m = block(bigT, leafM[i % 3], w, 1.3, w, dx, y, dz); m.userData.s0 = m.scale.clone(); leafB.push(m); });
  for (let k = 0; k < 6; k++) block(bigT, C('#5a3418'), .14, .06, .5, .45, .4 + k * .5, 0);
  brA.position.set(.4, 3.2, 0); bigT.add(brA); block(brA, TK, 1.3, .28, .28, .65, 0, 0); brB.position.set(1.3, 3.2, 0); bigT.add(brB); block(brB, TK, 1.5, .24, .24, .75, 0, 0); block(brB, leafM[0], .6, .5, .6, 1.3, .25, 0); }
// ateş
const fire = new THREE.Group(); scene.add(hid(fire)); const flm = []; const fireL = new THREE.PointLight('#ff9a40', 0, 12, 1.5); fire.add(fireL); fireL.position.y = 1;
[['#ff5a1f', .38, 1.0], ['#ff9a2a', .28, .8], ['#ffd84a', .18, .55]].forEach(([c, r, h], i) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .9 })); m.position.y = h / 2 + .15; fire.add(m); flm.push(m); });
// çadır
const tent = new THREE.Group(); scene.add(hid(tent));
{ const TC = C('#e8742c'); const a = block(tent, TC, .1, 2.3, 2.6, -.75, .95, 0); a.rotation.z = -.6; const b = block(tent, TC, .1, 2.3, 2.6, .75, .95, 0); b.rotation.z = .6; block(tent, C('#3a2a1a'), .9, 1.3, .05, 0, .6, 1.3); }
// marshmallow
const sticks = []; for (let i = 0; i < 2; i++) { const g = new THREE.Group(); scene.add(hid(g)); block(g, C('#8b5a2b'), .035, .035, 1.4, 0, 0, .7); block(g, C('#fff8ec'), .16, .16, .2, 0, 0, 1.42); sticks.push(g); }
const mBag = new THREE.Group(); scene.add(hid(mBag)); block(mBag, C('#f4f4f4'), .45, .55, .3, 0, .28, 0); block(mBag, C('#ff8ac8'), .46, .18, .31, 0, .32, 0);
// ayı
const ayi = new THREE.Group(); scene.add(hid(ayi)); const aLeg = []; let aHead, aJaw;
{ const BR = C('#5a3a22'), BD = C('#3f2814'), BL = C('#c89a6a'); block(ayi, BR, 1.5, 1.3, 2.1, 0, 1.45, 0); block(ayi, BL, 1.0, .8, .1, 0, 1.35, 1.06);
  [[.5, .7], [-.5, .7], [.5, -.7], [-.5, -.7]].forEach(([x, z]) => { const l = new THREE.Group(); l.position.set(x, .95, z); ayi.add(l); block(l, BD, .45, 1.0, .5, 0, -.5, 0); aLeg.push(l); });
  aHead = new THREE.Group(); aHead.position.set(0, 1.9, 1.1); ayi.add(aHead); block(aHead, BR, 1.0, .9, .9, 0, 0, .3); block(aHead, BL, .5, .36, .4, 0, -.15, .9); block(aHead, C('#111'), .2, .14, .08, 0, -.02, 1.11);
  block(aHead, BR, .28, .28, .16, .38, .52, .2); block(aHead, BR, .28, .28, .16, -.38, .52, .2); block(aHead, C('#111'), .14, .14, .04, .24, .14, .76); block(aHead, C('#111'), .14, .14, .04, -.24, .14, .76);
  aJaw = new THREE.Group(); aJaw.position.set(0, -.33, .7); aHead.add(aJaw); block(aJaw, BL, .42, .14, .4, 0, -.05, .2); block(aJaw, C('#c03030'), .3, .04, .3, 0, .03, .2); }
// kuşlar
const brd = []; for (let i = 0; i < 14; i++) { const g = new THREE.Group(); scene.add(hid(g)); block(g, C(i % 3 ? '#222' : '#c0392b'), .22, .18, .32, 0, 0, 0); block(g, C('#f1c40f'), .08, .06, .1, 0, 0, .2); const wl = new THREE.Group(), wr = new THREE.Group(); g.add(wl); g.add(wr); block(wl, C('#333'), .35, .04, .2, -.18, 0, 0); block(wr, C('#333'), .35, .04, .2, .18, 0, 0); g.userData = { wl, wr }; brd.push(g); }
// efekt havuzları
const puf = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), bM('#ffffff')); scene.add(m); puf.push(hid(m)); }
const lfP = []; for (let i = 0; i < 160; i++) lfP.push(hid(block(scene, new THREE.MeshLambertMaterial({ color: ['#e67e22', '#f1c40f', '#c0392b', '#3c9440'][i % 4], side: THREE.DoubleSide }), .25, .03, .2, 0, 0, 0)));
const swd = []; for (let i = 0; i < 12; i++) swd.push(hid(block(scene, new THREE.MeshBasicMaterial({ color: '#7fd0ff' }), .08, .12, .08, 0, 0, 0)));
const sparkS = []; for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#ffe08a' })); scene.add(s); sparkS.push(hid(s)); }
CAPS_PLACEHOLDER
const CAMP = 3.22, FIRE = 4.48, JS1 = 5.94, MARSH = 7.26, BUSH = 9.58, BEAR = 11.5, EAT = 13.0, WALK = 15.12, CLIMB = 17.14, ASAY = 19.36, AUP = 20.7, SNAP = 23.25, LAND = 23.75, SNIFF = 25.82, FART = 28.11, FAINT = 30.36, LEAF = 31.78, BIRD = 33.9, WAKE = 35.6, RUNB = 36.4, JSAY = 38.52, ASH = 41.0, ENDC = 43.3;
const STAMPS2 = [[FIRE + .2, '🔥⛺', '#ff8a3a'], [BEAR + .3, 'AYIIII! 🐻😱', '#ff6b6b'], [CLIMB + .9, '🌳🧗', '#9ccf5a'], [SNAP + .02, 'ÇAT! 💥', '#ffd84a'], [FART + .3, 'OSSSSSS 💨', '#9ccf5a'], [FAINT + .35, 'BAYILDI 😵', '#ffd84a'], [33.0, '🍂🍂🍂', '#ff8a3a'], [34.3, '🐦💨', '#7fd0ff'], [35.95, '😭🐻💨', '#7fd0ff']];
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
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.2) contrast(1.06)';
  const A = sen, J = jonny, U = usta; const f8 = Math.floor(t * 8);
  const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const close = c => { const h = c.headPos(); cam.set(h.x + .2, h.y - .05, h.z + 1.6); look.set(h.x, h.y - .3, h.z); fov = 50; };
  frG.visible = bigT.visible = fire.visible = tent.visible = true; A.root.visible = J.root.visible = true;
  lights('#f6b27a', new THREE.Fog('#e8b88a', 22, 110), .8, .75, V3(FRX + 20, 30, 20), V3(FRX, 0, 0));
  leafB.forEach(m => m.scale.copy(m.userData.s0)); brB.position.set(1.3, 3.2, 0); brB.rotation.set(0, 0, 0);
  // ateş + çadır
  fire.position.set(FRX, 0, .6); const fk = seg(t, FIRE, FIRE + .4); flm.forEach((m, i) => { m.scale.set(fk * (1 + Math.sin(t * 13 + i) * .12), fk * (1 + Math.sin(t * 17 + i * 2) * .25), fk); m.rotation.y = t * (1 + i); }); fireL.intensity = 2.2 * fk * (1 + Math.sin(t * 19) * .15);
  tent.position.set(FRX - 3.2, 0, -4.2); tent.rotation.y = .35; tent.scale.set(1, t < CAMP ? .06 : .06 + .94 * easeOutBack(seg(t, CAMP + .2, CAMP + .8)), 1);
  mBag.visible = t < 14.4; mBag.position.set(FRX + 1.6, 0, -1.2); if (t > 13.6) mBag.scale.setScalar(1 - seg(t, 13.6, 14.4)); else mBag.scale.setScalar(1);
  // ===== karakterler =====
  const AX = FRX - .7, JX = FRX + .7, LZ = -1.5;
  A.face('happy'); J.face('happy');
  if (t < CAMP) { const k = seg(t, 0, 3.0); stand(A, lerp(FRX + 7, AX - .6, k), lerp(3, 1.0, k), -Math.PI / 2 - .4); stand(J, lerp(FRX + 8.4, JX + .6, k), lerp(3.4, 1.2, k), -Math.PI / 2 - .4); if (k < 1) { A.walk(t, 7, .6); J.walk(t + .3, 7, .6); } }
  else if (t < JS1 - .3) { stand(A, AX - .6, 1.0, -.5); stand(J, JX + .6, 1.2, .3); A.armL.rotation.x = A.armR.rotation.x = -2.8; A.armR.rotation.z = Math.sin(t * 10) * .3; if (t > FIRE) { J.face('happy'); J.armL.rotation.x = J.armR.rotation.x = -2.6; } else { J.armR.rotation.x = -1.2 + Math.sin(t * 20) * .3; } }
  else if (t < EAT) { stand(A, AX, LZ, 0); stand(J, JX, LZ, 0); A.sit(); J.sit(); talk(J, 7.3, 9.0); if (t > JS1 + 1.0) [A, J].forEach((c, i) => { c.armR.rotation.x = -1.2; c.armR.rotation.z = i ? .35 : -.15; const g = sticks[i]; g.visible = true; g.position.copy(handPos(c, true)); g.lookAt(FRX + (i ? .15 : -.15), .75, .6); });
    if (t > BUSH) { A.face('shock'); J.face('shock'); A.head.rotation.y = J.head.rotation.y = .7; } }
  else if (t < CLIMB) { stand(A, AX, LZ + .4, .4); stand(J, JX, LZ + .4, t < WALK ? .5 : -.2); A.face('scared'); J.face('scared'); A.armL.rotation.x = A.armR.rotation.x = -2.6; J.armL.rotation.x = J.armR.rotation.x = -2.6; A.root.position.y = J.root.position.y = Math.abs(Math.sin(t * 9)) * .08; }
  else if (t < SNAP) { const jk = seg(t, CLIMB, CLIMB + .7), jc = seg(t, CLIMB + .7, 18.7); stand(J, lerp(JX, FRX - 3.3, jk), lerp(LZ + .4, 1.75, jk), jk < 1 ? -Math.PI / 2 : Math.PI); J.root.position.y = 3.34 * eo(jc); if (jk < 1) J.walk(t, 12, .8); else if (jc < 1) { J.armL.rotation.x = J.armR.rotation.x = -2.9 + Math.sin(t * 16) * .3; J.legL.rotation.x = Math.sin(t * 16) * .5; J.legR.rotation.x = -Math.sin(t * 16) * .5; } else { J.root.rotation.y = 0; J.root.position.z = 1.2; J.sit(); J.root.position.y += .3; J.face('scared'); J.armR.rotation.x = -2.0; }
    const ak = seg(t, 17.6, 18.6); stand(A, lerp(AX, FRX - 3.0, ak), lerp(LZ + .4, 2.1, ak), ak < 1 ? -Math.PI / 2 - .2 : 0); if (ak > 0 && ak < 1) A.walk(t, 12, .8); A.face('scared'); if (ak >= 1 && t < AUP) { talk(A, 20.7, 22.2, 'scared'); A.armL.rotation.x = A.armR.rotation.x = -2.8; A.head.rotation.x = -.3; }
    if (t > AUP) { const ck = seg(t, AUP, 21.7), wk = seg(t, 21.7, 22.6); A.root.position.set(lerp(FRX - 3.0, FRX - 2.0, wk), 3.34 * eo(ck), lerp(2.1, 1.3, ck)); A.root.rotation.y = wk > 0 ? Math.PI / 2 : Math.PI; talk(A, 20.7, 22.2, 'scared'); if (ck < 1) { A.armL.rotation.x = A.armR.rotation.x = -2.9 + Math.sin(t * 16) * .3; } else { A.armL.rotation.z = .9 + Math.sin(t * 9) * .3; A.armR.rotation.z = -.9 - Math.sin(t * 9) * .3; A.root.rotation.z = Math.sin(t * 7) * .1; if (wk > 0 && wk < 1) A.walk(t, 6, .3); } } }
  else if (t < JSAY) { stand(J, FRX - 3.3, 1.2, 0); J.root.position.y = 3.04; J.sit(); J.root.position.y += .3; J.face('shock'); J.armR.rotation.x = -2.0;
    const fk2 = seg(t, SNAP, LAND); stand(A, FRX - 2.0, 1.3, Math.PI / 2); if (t < LAND) { A.root.position.y = 3.34 * (1 - fk2 * fk2); A.face('shock'); A.armL.rotation.x = A.armR.rotation.x = -2.9; A.root.rotation.z = fk2 * .8; } else { A.sit(); A.face('scared'); A.armL.rotation.x = A.armR.rotation.x = -.6; A.armL.rotation.z = .5; A.armR.rotation.z = -.5; if (t < LAND + .5) shk = Math.max(shk, .06 * (1 - (t - LAND) / .5)); }
    if (t > SNIFF && t < FART) { A.root.position.y += Math.sin(t * 40) * .015; }
    if (t > FART) { A.face(t < FART + 1.2 ? 'shock' : 'happy'); }
    if (t > LEAF) { J.face('shock'); }
    if (t > WAKE) { A.face('happy'); A.armR.rotation.x = -2.6; } }
  else { stand(J, FRX - 3.4, 2.2, .15); stand(A, FRX - 2.0, 2.0, -.1); talk(J, 39.9, 42.9); J.armR.rotation.x = -1.6; J.armR.rotation.z = .4; A.face('happy'); if (t > ASH) { shades.visible = true; A.armR.rotation.x = -1.7; A.armR.rotation.z = .3; } }
  // dal
  if (t > SNAP) { const k = seg(t, SNAP, LAND + .05); brB.rotation.z = -1.3 * k; brB.position.y = 3.2 - 3.0 * k * k; if (t > LAND + .05) { brB.position.y = .2; brB.rotation.z = -1.5; brB.position.x = 1.6; } }
  // ===== ayı =====
  ayi.visible = t > BUSH; ayi.rotation.set(0, 0, 0); aHead.rotation.set(0, 0, 0); aJaw.rotation.x = 0; aLeg.forEach(l => l.rotation.x = 0); let bw = false;
  const bp0 = V3(FRX + 5.2, 0, -7.5), bpE = V3(FRX + 2.66, 0, -2.9), bpT = V3(FRX + .6, 0, 1.2);
  if (t < BUSH) { } else if (t < EAT) { const k = seg(t, BEAR, EAT - .1); ayi.position.lerpVectors(bp0, bpE, k); ayi.rotation.y = Math.atan2(bpE.x - bp0.x, bpE.z - bp0.z); bw = k > 0 && k < 1; ayi.visible = t > BEAR - .2; }
  else if (t < WALK) { ayi.position.copy(bpE); ayi.rotation.y = Math.atan2(bpE.x - bp0.x, bpE.z - bp0.z); aHead.rotation.x = .55; if (t < 14.5) aJaw.rotation.x = Math.abs(Math.sin(t * 14)) * .5; else { aHead.rotation.x = -.2; aJaw.rotation.x = .2; } }
  else if (t < SNAP) { const k = seg(t, WALK, 19.0); ayi.position.lerpVectors(bpE, bpT, k); ayi.rotation.y = k < 1 ? Math.atan2(bpT.x - bpE.x, bpT.z - bpE.z) : -Math.PI / 2; bw = k > 0 && k < 1; if (k >= 1) { aHead.rotation.x = -.5 + Math.sin(t * 3) * .1; aJaw.rotation.x = .4; } }
  else if (t < FAINT) { ayi.position.copy(bpT); ayi.rotation.y = -Math.PI / 2; if (t > SNIFF && t < FART + .3) { aHead.rotation.x = .35 + Math.sin(t * 12) * .08; ayi.position.x -= .25 * seg(t, SNIFF, SNIFF + .5); } if (t > FART) { aJaw.rotation.x = .5; aHead.rotation.x = -.3; ayi.rotation.z = Math.sin(t * 20) * .05 * (1 - seg(t, FART, FAINT)); } }
  else if (t < WAKE + .4) { ayi.position.copy(bpT); ayi.rotation.y = -Math.PI / 2; const k = eo(seg(t, FAINT, FAINT + .5)) * (1 - eo(seg(t, WAKE, WAKE + .4))); ayi.rotation.z = -1.5 * k; ayi.position.y = .55 * k; aJaw.rotation.x = .5 * k; aLeg.forEach(l => l.rotation.x = .3 * k); if (t > FAINT + .4 && t < WAKE) sparkS.forEach((s, i) => { aHead.updateMatrixWorld(true); const hp = aHead.localToWorld(V3(0, 0, .3)); const a = t * 4 + i * 1.05; s.visible = true; s.position.set(hp.x + Math.cos(a) * .7, hp.y + .7, hp.z + Math.sin(a) * .7); s.scale.setScalar(.3); }); }
  else { const k = seg(t, RUNB, 38.3); ayi.position.set(bpT.x + 2 * k, 0, bpT.z - 16 * k); ayi.rotation.y = t < RUNB ? -Math.PI / 2 + 2.0 * seg(t, WAKE + .4, RUNB) : Math.PI - .1; bw = t > RUNB; ayi.visible = k < 1; aHead.rotation.x = -.3; aJaw.rotation.x = .5;
    swd.forEach((m, i) => { aHead.updateMatrixWorld(true); const ph = (t * 2.5 + hash(i)) % 1; const s = i % 2 ? 1 : -1; m.visible = ayi.visible; m.position.copy(aHead.localToWorld(V3(s * (.3 + ph * .5), .14 + ph * .3 - ph * ph * 1.4, .8))); }); }
  if (bw) aLeg.forEach((l, i) => l.rotation.x = Math.sin(t * (t > RUNB ? 16 : 8) + (i === 0 || i === 3 ? 0 : Math.PI)) * .5);
  // çalı sallanması
  bush.forEach((m, i) => { m.rotation.z = t > BUSH && t < BEAR + .5 ? Math.sin(t * 25 + i) * .12 : 0; });
  // osuruk bulutu
  if (t > FART && t < LEAF + 1) { const src = held(A, 0, .5, -.2); const ee = t - FART; fC.forEach((m, j) => { if (j > 50) return; const ph = (ee * .7 + hash(j)) % 1; const a = hash(j * 3) * Math.PI * 2; m.visible = true; m.position.copy(src).add(V3(Math.cos(a) * ph * 3.2 + ph * 1.2, .2 + hash(j * 5) * ph * 2.4, Math.sin(a) * ph * 2.4)); m.scale.setScalar(.2 + ph * .7); m.material.opacity = .65 * (1 - ph) * (1 - seg(t, LEAF, LEAF + 1)); });
    if (ee < 1.3) rings.forEach((r, i) => { const q2 = ee * .9 + i * .12; if (q2 > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src).add(V3(0, .1, 0)); r.scale.setScalar(.3 + q2 * 3); r.material.opacity = .8 * (1 - q2); }); if (ee < .6) shk = Math.max(shk, .06); }
  // yapraklar
  if (t > LEAF) { const sk = 1 - seg(t, 32.4, 33.6); leafB.forEach(m => m.scale.set(m.userData.s0.x * sk, m.userData.s0.y * sk, m.userData.s0.z * sk)); lfP.forEach((m, i) => { const st = LEAF + hash(i) * 1.6; if (t < st) return; const e = t - st; const x0 = FRX - 9 + hash(i * 3) * 16, z0 = -6 + hash(i * 5) * 12, y0 = 4 + hash(i * 7) * 5; const y = y0 - e * 1.6; if (y < .02) { m.visible = true; m.position.set(x0 + Math.sin(st * 3) * 1.2, .02, z0); m.rotation.set(0, i, 0); return; } m.visible = true; m.position.set(x0 + Math.sin(e * 2 + i) * .6, y, z0 + Math.cos(e * 1.7 + i) * .4); m.rotation.set(e * 3 + i, e * 2, e * 4); }); }
  // kuşlar
  brd.forEach((g, i) => { g.visible = t > 30 && t < 36.5; if (!g.visible) return; const p0 = V3(FRX - 8 + hash(i * 3) * 16, 5 + hash(i * 5) * 3, -7 + hash(i * 7) * 5); const st = BIRD + hash(i) * .5; const e = Math.max(0, t - st); g.position.copy(p0).add(V3((hash(i * 9) - .5) * e * 6, e * 4 + e * e * .8, -e * 3)); g.rotation.y = Math.PI + (hash(i * 9) - .5); const fl2 = e > 0 ? Math.sin(t * 30 + i) * .9 : 0; g.userData.wl.rotation.z = fl2; g.userData.wr.rotation.z = -fl2; });
  // kamera
  if (t < CAMP) { cam.set(FRX + 1.5, 3.2, 11.5 - t * .5); look.set(FRX, 1, -1.5); fov = 56; }
  else if (t < JS1) { cam.set(FRX - .5, 2.6, 8); look.set(FRX - 1, 1, -2); fov = 56; }
  else if (t < MARSH) close(J);
  else if (t < BUSH) { cam.set(FRX, 2.3, 4.2); look.set(FRX, 1.1, -1.2); fov = 52; }
  else if (t < BEAR) { cam.set(FRX + .5, 1.7, 4.5); look.set(FRX + 4.5, 1.0, -4.5); fov = 56; }
  else if (t < EAT) { cam.set(FRX + .2, 2.0, 6); look.set(FRX + 3, 1.2, -3); fov = 56; }
  else if (t < WALK) { cam.set(FRX + 1.2, 1.9, 4.6); look.set(FRX + 2.2, 1.0, -1.8); fov = 56; }
  else if (t < CLIMB) { cam.set(FRX + .5, 2.8, 8.5); look.set(FRX - .5, 1.0, -1); fov = 56; }
  else if (t < ASAY) { cam.set(FRX + .5, 3.0, 10); look.set(FRX - 2.5, 2.4, 1); fov = 56; }
  else if (t < AUP) close(A);
  else if (t < SNIFF) { cam.set(FRX + .2, 2.9, 7.8); look.set(FRX - 2.2, 2.3, 1.2); fov = 56; }
  else if (t < FART) { cam.set(FRX - 1.0, 1.3, 5.2); look.set(FRX - 1.4, 1.0, 1.2); fov = 54; }
  else if (t < LEAF) { cam.set(FRX - .8, 1.8, 7.2); look.set(FRX - 1.0, 1.0, 1.2); fov = 56; }
  else if (t < BIRD) { cam.set(FRX + 1, 2.0, 10.5); look.set(FRX - 1.5, 3.8, -1); fov = 62; }
  else if (t < WAKE) { cam.set(FRX + 1, 1.8, 10); look.set(FRX - 1.5, 5.5, -2); fov = 62; }
  else if (t < JSAY) { cam.set(FRX - .5, 2.2, 8.5); look.set(FRX - .5, 1.2, -1.5); fov = 56; }
  else if (t < ASH) close(J);
  else close(A);
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > ENDC) filt += ` brightness(${1 - .6 * seg(t, ENDC, ENDC + .4)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > ENDC ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /"/.test(cap) ? '#ff6b6b' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>ORMANDA 🌲🐻'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#9ccf5a'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'ORMANDA BİLE OSURAN<br>ARKADAŞINA GÖNDER 🌲💨'); setHTML(el.small, 'ayı: bayıldı · yapraklar: döküldü · böcek ilacı: abdullah'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#9ccf5a'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > SNAP && t < SNAP + .15) { fl = Math.max(fl, .3); fcol = '#fff'; }
  if (t > FIRE && t < FIRE + .2) { fl = Math.max(fl, .3); fcol = '#ffb060'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
