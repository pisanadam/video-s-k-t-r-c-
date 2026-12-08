const GX = 24000;
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const bM = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false });
// ===== KARAKTERLER =====
const jonny = makeChar({ skin: '#f2cba8', hair: '#e8c34a', shirt: '#2f5d9e', sleeve: '#f2cba8', pants: '#2f5d9e', shoe: '#5a3a20', eye: '#2a6bd0', bangs: true }); all.push(jonny);
{ block(jonny.head, C('#d63a3a'), .54, .14, .54, 0, .55, 0); block(jonny.head, C('#d63a3a'), .44, .04, .26, 0, .5, -.36); block(jonny.body, C('#1f3f70'), .52, .04, .27, 0, 1.25, 0); block(jonny.body, C('#2a2a2a'), .12, .1, .02, -.12, 1.0, .13); }
const redF = hid(block(jonny.head, bM('#ff1a1a'), .53, .5, .53, 0, .25, 0)); redF.material.opacity = .5;
const bGlow = hid(block(jonny.root, new THREE.MeshBasicMaterial({ color: '#ff2a2a' }), .4, .2, .04, 0, .86, -.16));
const m1 = makeChar({ skin: '#e8b898', hair: '#3a2a1a', shirt: '#f6f6f6', sleeve: '#f6f6f6', pants: '#3fa79a', shoe: '#eeeeee', eye: '#333' }); all.push(m1);
const m2 = makeChar({ skin: '#c48a64', hair: '#111111', shirt: '#f6f6f6', sleeve: '#f6f6f6', pants: '#3fa79a', shoe: '#eeeeee', eye: '#222', mustache: '#111111' }); all.push(m2);
[doc, m1, m2].forEach(c => { block(c.body, C('#d01c1c'), .2, .06, .02, 0, 1.12, .14); block(c.body, C('#d01c1c'), .06, .2, .02, 0, 1.12, .14); });
// ===== TAMİRHANE + BAHÇE =====
const gar = new THREE.Group(); gar.position.x = GX; scene.add(gar); hid(gar);
const conT = pixTex(16, 16, (g, w, h) => noisy(g, w, h, [150, 150, 152], 16)); conT.wrapS = conT.wrapT = THREE.RepeatWrapping; conT.repeat.set(12, 8);
const wallG = pixTex(16, 16, (g, w, h) => { noisy(g, w, h, [120, 136, 156], 10); g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(0, 7, 16, 1); }); wallG.wrapS = wallG.wrapT = THREE.RepeatWrapping; wallG.repeat.set(8, 3);
const signT2 = pixTex(512, 96, g => { g.fillStyle = '#1b2a4a'; g.fillRect(0, 0, 512, 96); g.fillStyle = '#ffd84a'; g.fillRect(6, 6, 500, 84); g.fillStyle = '#b22234'; g.font = '900 52px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BRO AUTO REPAIR', 256, 50); }, true);
const flagT = pixTex(76, 40, g => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#b22234'; g.fillRect(0, i * 40 / 13, 76, 40 / 13 + .5); } g.fillStyle = '#3c3b6e'; g.fillRect(0, 0, 30, 21.5); g.fillStyle = '#fff'; for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) g.fillRect(2 + x * 4.6 + (y % 2) * 2, 2 + y * 4, 1.5, 1.5); }, true);
{ block(gar, L(conT), 60, .2, 50, 0, -.1, 0); const GR = C('#5f9e3f'); block(gar, GR, 30, .04, 14, -8, .01, 19); block(gar, GR, 14, .04, 6, -12, .01, 9);
  const WM = L(wallG); block(gar, WM, 16, 4.6, .2, 0, 2.3, -5); block(gar, WM, .2, 4.6, 10, -8, 2.3, 0); block(gar, WM, .2, 4.6, 10, 8, 2.3, 0);
  block(gar, WM, 4.8, 4.6, .2, -5.6, 2.3, 5); block(gar, WM, 4.8, 4.6, .2, 5.6, 2.3, 5); block(gar, WM, 6.4, 1.2, .2, 0, 4.0, 5);
  plane(gar, L(signT2), 5, .9, 0, 4.0, 5.11); block(gar, C('#3a3f48'), 16.4, .3, 10.4, 0, 4.75, 0);
  block(gar, C('#c9a46a'), 5, 1.8, .06, -3, 2.2, -4.88); for (let i = 0; i < 9; i++) block(gar, C(['#d63a3a', '#999', '#2e86de'][i % 3]), .08, .5 + hash(i) * .3, .04, -5.1 + i * .5, 2.2, -4.82);
  for (let i = 0; i < 4; i++) { const tr = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .26, 16), C('#1a1a1a')); tr.position.set(-6.6, .13 + i * .27, -3.6); gar.add(tr); }
  block(gar, C('#ffffff'), .06, 3.6, .06, -9.5, 1.8, 7); plane(gar, L(flagT), 1.6, .85, -8.7, 3.1, 7.0); plane(gar, L(flagT), 1.6, .85, -8.7, 3.1, 6.99, Math.PI);
  [[-11, 9], [12, 10], [-14, 16], [14, 20], [-6, 22]].forEach(([x, z], i) => { block(gar, C('#6b4a2b'), .4, 1.6, .4, x, .8, z); block(gar, C(i % 2 ? '#3b8f3b' : '#2f7a33'), 2.2, 1.8, 2.2, x, 2.4, z); });
  // musluk
  block(gar, C('#9a9a9a'), .2, .12, .2, 3.6, .95, 5.2); block(gar, C('#d01c1c'), .16, .06, .16, 3.6, 1.06, 5.2); }
// masa
const tbl = new THREE.Group(); tbl.position.set(GX, 0, 9); scene.add(hid(tbl)); const WD = C('#a8743f');
{ block(tbl, WD, 2.0, .1, 1.2, 0, .78, 0); [[-.85, -.5], [.85, -.5], [-.85, .5], [.85, .5]].forEach(([x, z]) => block(tbl, C('#7a5228'), .1, .76, .1, x, .38, z));
  block(tbl, C('#d63a3a'), 2.02, .012, 1.22, 0, .835, 0); for (let i = 0; i < 5; i++) block(tbl, C('#ffffff'), .2, .014, 1.22, -.8 + i * .4, .836, 0);
  const pl = new THREE.Mesh(new THREE.CylinderGeometry(.42, .38, .04, 24), C('#f4f4f4')); pl.position.set(0, .86, 0); tbl.add(pl);
  for (let i = 0; i < 5; i++) block(tbl, C(i % 2 ? '#5fae3a' : '#79c64a'), .26, .02, .16, -.22 + (i % 3) * .2, .885, -.18 + Math.floor(i / 3) * .3);
  [[.55, .35], [.6, -.3]].forEach(([x, z]) => { const lm = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .03, 12), C('#ffe14a')); lm.position.set(x, .855, z); tbl.add(lm); });
  for (let i = 0; i < 3; i++) { const p = block(tbl, C('#e01b1b'), .26, .06, .06, -.6, .86, -.35 + i * .12); p.rotation.y = .3 * i; block(tbl, C('#2f8a2f'), .05, .05, .05, -.75, .87, -.35 + i * .12); } }
const kofs = []; for (let i = 0; i < 7; i++) { const k = block(tbl, C('#8a2f1f'), .2, .08, .09, -.18 + (i % 3) * .18, .92, -.18 + Math.floor(i / 3) * .17); k.rotation.y = (hash(i) - .5) * .6; kofs.push(k); }
const flakes = []; for (let i = 0; i < 24; i++) flakes.push(hid(block(scene, C('#d0150f'), .035, .035, .035, 0, 0, 0)));
const stool = block(tbl, C('#7a5228'), .45, .42, .45, 3.2, .21, 1.6);
// el eşyaları
const koH = hid(block(scene, C('#8a2f1f'), .2, .08, .09, 0, 0, 0));
const bottle = new THREE.Group(); scene.add(hid(bottle)); { const b = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .26, 12), C('#d01c1c')); bottle.add(b); const c = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .06, 12), C('#f4f4f4')); c.position.y = .16; bottle.add(c); block(bottle, C('#ffd84a'), .1, .08, .02, 0, 0, .07); }
const cup = new THREE.Group(); scene.add(hid(cup)); { const b = new THREE.Mesh(new THREE.CylinderGeometry(.09, .07, .24, 14), C('#ffffff')); cup.add(b); const s = new THREE.Mesh(new THREE.CylinderGeometry(.092, .092, .07, 14), C('#2e86de')); cup.add(s); }
const hose = []; for (let i = 0; i < 26; i++) hose.push(hid(block(scene, C('#2f9e44'), .07, .07, .07, 0, 0, 0)));
const water = []; for (let i = 0; i < 30; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), bM(i % 2 ? '#7fd0ff' : '#bfe9ff')); scene.add(m); water.push(hid(m)); }
const smoke = []; for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshLambertMaterial({ color: '#e8e8e8', transparent: true, depthWrite: false })); scene.add(m); smoke.push(hid(m)); }
const fire = []; for (let i = 0; i < 44; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), bM(['#ff4a1a', '#ffa21a', '#ffe14a', '#ff2a10'][i % 4])); scene.add(m); fire.push(hid(m)); }
const fireL = new THREE.PointLight('#ff7a2a', 0, 9, 1.4); scene.add(fireL); const bL = new THREE.PointLight('#ff2020', 0, 3, 1.5); scene.add(bL);
// seyyar tuvalet
const wc = new THREE.Group(); wc.position.set(GX + 5.6, 0, 7.0); scene.add(hid(wc)); const wcD = new THREE.Group();
const wcT = pixTex(64, 64, g => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#1e5fb3'; g.font = '900 30px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('WC', 32, 34); }, true);
{ const BL = C('#2e78d0'); block(wc, BL, 1.3, 2.3, .06, 0, 1.15, -.62); block(wc, BL, .06, 2.3, 1.3, -.62, 1.15, 0); block(wc, BL, .06, 2.3, 1.3, .62, 1.15, 0); block(wc, C('#e9e9e9'), 1.42, .14, 1.42, 0, 2.36, 0); block(wc, C('#1f4f8f'), 1.3, .06, 1.3, 0, .03, 0);
  wcD.position.set(-.6, 0, .64); wc.add(wcD); block(wcD, BL, 1.2, 2.24, .06, .6, 1.14, 0); plane(wcD, new THREE.MeshBasicMaterial({ map: wcT }), .36, .36, .6, 1.8, .035); block(wcD, C('#ddd'), .06, .2, .08, 1.08, 1.1, .05); }
// SOS cihazı
const sosT = pixTex(96, 48, g => { g.fillStyle = '#ffd84a'; g.fillRect(0, 0, 96, 48); g.fillStyle = '#b00000'; g.font = '900 34px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SOS', 48, 26); }, true);
const sos = new THREE.Group(); scene.add(hid(sos)); const sosBtnM = new THREE.MeshBasicMaterial({ color: '#c01010' }); let sosBtn;
{ block(sos, C('#ffcc1a'), .3, .38, .1, 0, 0, 0); plane(sos, new THREE.MeshBasicMaterial({ map: sosT }), .24, .12, 0, .11, .051); sosBtn = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .05, 16), sosBtnM); sosBtn.rotation.x = Math.PI / 2; sosBtn.position.set(0, -.05, .07); sos.add(sosBtn); block(sos, C('#333'), .02, .14, .02, .1, .25, 0); }
// sedye
const str = new THREE.Group(); scene.add(hid(str)); { block(str, C('#f4f4f4'), 2.0, .12, .62, 0, .82, 0); block(str, C('#8a8a8a'), 2.3, .05, .05, 0, .74, .32); block(str, C('#8a8a8a'), 2.3, .05, .05, 0, .74, -.32); [[-.8, .25], [.8, .25], [-.8, -.25], [.8, -.25]].forEach(([x, z]) => { block(str, C('#8a8a8a'), .05, .62, .05, x, .43, z); block(str, C('#222'), .12, .12, .06, x, .08, z); }); block(str, C('#d01c1c'), .5, .125, .64, -.55, .83, 0); }
CAPS_PLACEHOLDER
const KOF = 8.56, BITE = 21.1, RED = 24.0, SMK = 25.75, AYR = 27.86, HOSE = 29.68, MORN = 32.35, SCRM = 34.45, BAS = 35.62, SIT = 37.44, CALM = 39.06, SOSO = 41.28, PRESS = 43.05, AMB = 43.7, DOCS = 46.0, RUN = 47.64, SAY = 49.86, PNT = 52.9, LOAD = 54.4, EAT = 57.82, FART = 60.95, FLY = 63.06, LAND = 64.28, ENDC = 66.3;
const STAMPS2 = [[KOF + .1, '🌶️🌶️🌶️', '#ff3b3b'], [13.2, 'PFF 😏', '#7fd0ff'], [18.3, '🌶️ x100', '#ff3b3b'], [BITE + .05, 'HAM! 😋', '#ffd84a'], [RED + .05, '🔥🔥🔥', '#ff3b3b'], [SMK + .2, 'FIIIIŞ 🚂', '#ffffff'], [28.5, 'GLUK GLUK 🥛', '#ffffff'], [30.4, 'FIŞŞŞ 💦', '#7fd0ff'],
  [MORN + .4, '☀️🐓', '#ffd84a'], [SCRM, 'AAAAAAA! 😱', '#ff3b3b'], [36.3, '🚨 POPO ALARMI 🚨', '#ff3b3b'], [37.95, 'AUUUU! 🔥', '#ff8a3a'], [PRESS + .02, 'BİP! 🆘', '#ff3b3b'], [PNT + .05, '👉 O!', '#ffd84a'], [56.0, 'BYE BRO 👋', '#7fd0ff'], [58.8, 'ÇOMP ÇOMP 😋', '#ffd84a'], [FART + .3, '🔥🔥🔥', '#ff8a3a'], [FLY + .05, 'JET MOD 🚀', '#ff8a3a'], [LAND + .6, 'ACI: 0 😎', '#ffd84a']];
const ambP = t => { if (t < AMB) return null; if (t < 45.6) return V3(GX + 4.5 + 36 * Math.pow(1 - eo((t - AMB) / 1.9), 1), 0, 14.5); if (t < 57.9) return V3(GX + 4.5, 0, 14.5); return V3(GX + 4.5 - 30 * Math.pow(seg(t, 57.9, 60.5), 1.6), 0, 14.5); };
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
  const A = sen, J = jonny; const f8 = Math.floor(t * 8);
  gar.visible = true; tbl.visible = true; wc.visible = true;
  const morn = t > MORN;
  if (!morn) lights('#8fd0ff', null, .85, .75, V3(GX + 6, 14, 14), V3(GX, 0, 6)); else lights('#ffcf9a', null, .8, .8, V3(GX - 8, 9, 14), V3(GX, 0, 6));
  fireL.intensity = 0; bL.intensity = 0;
  // köfte sayısı
  let nK = t < 20.0 ? 7 : 6; if (t > EAT) nK = Math.max(0, 6 - Math.floor((t - EAT - .2) / .36)); kofs.forEach((k, i) => k.visible = i < nK);
  const P = (x, z) => V3(GX + x, 0, z);
  // ---- ABDULLAH ----
  A.root.visible = true; const AP = P(-1.3, 9);
  if (t > CALM) shades.visible = true;
  if (t < 1.9) { const k = seg(t, 0, 1.8); A.root.position.copy(AP).add(V3(0, 0, lerp(6, 0, k))); A.root.rotation.y = Math.PI; if (k < 1) A.walk(t, 9, .6); else A.root.rotation.y = Math.PI / 2; A.face('happy'); }
  else if (t < RUN) { A.root.position.copy(AP); A.root.rotation.y = Math.PI / 2; A.face(t < 15 ? 'happy' : t < 19.3 ? 'sneaky' : t < 24 ? 'happy' : t < 32 ? 'sneaky' : 'relaxed');
    if (t > 5.0 && t < 8.4) { A.armR.rotation.x = -1.3; A.armR.rotation.z = Math.sin(t * 6) * .15; A.face(Math.floor(t * 7) % 2 ? 'talk' : 'happy'); }
    if (t > 15.0 && t < 19.2) { A.face(Math.floor(t * 7) % 2 ? 'talk' : 'sneaky'); }
    if (t > 16.3 && t < 19.4) { A.armR.rotation.x = -1.45; A.armR.rotation.z = Math.sin(t * 30) * .12; bottle.visible = true; bottle.position.copy(handPos(A, true)).add(V3(0, .05, 0)); bottle.rotation.set(0, 0, -2.4 + Math.sin(t * 30) * .2); }
    if (t > 24 && t < 32) { A.armL.rotation.x = -2.0 + Math.sin(t * 12) * .2; A.head.rotation.z = Math.sin(t * 9) * .1; }
    if (t > SOSO && t < 44.2) { const k = seg(t, SOSO, SOSO + .6); A.armR.rotation.x = lerp(0, -1.35, eo(k)); A.armR.rotation.z = .25; sos.visible = true; sos.position.copy(handPos(A, true)).add(V3(.05, .1, 0)); sos.quaternion.copy(A.root.quaternion); if (t > PRESS - .25) { A.armL.rotation.x = -1.4; A.armL.rotation.z = -.35; } }
    if (t > 44.2 && t < RUN) { A.face('relaxed'); A.head.rotation.y = -.5; } }
  else if (t < EAT) { A.root.position.copy(P(-1.6, 9.3)); A.root.rotation.y = 0; A.face(t < SAY ? 'shock' : 'relaxed');
    if (t < SAY) { A.armL.rotation.x = A.armR.rotation.x = -.6; A.armL.rotation.z = .3; A.armR.rotation.z = -.3; }
    else if (t < PNT) { A.face(Math.floor(t * 7) % 2 ? 'talk' : 'relaxed'); if (t > 51.1) { A.armR.rotation.x = -1.7; A.armR.rotation.z = Math.sin(t * 9) * .25; } }
    else if (t < LOAD) { A.root.rotation.y = Math.PI * .4; A.armR.rotation.x = -1.6; A.face('sneaky'); }
    else { A.root.rotation.y = Math.PI * .35; A.face('happy'); if (t > 55.6) { A.armR.rotation.x = -2.7; A.armR.rotation.z = Math.sin(t * 10) * .4; } } }
  else if (t < FLY) { A.root.position.copy(AP); A.root.rotation.y = Math.PI / 2; A.face(t < FART ? (Math.floor(t * 6) % 2 ? 'happy' : 'relaxed') : t < FART + 1.0 ? 'shock' : 'relaxed');
    if (t < 60.4) { const ph = Math.floor((t - EAT) / .36) % 2; (ph ? A.armL : A.armR).rotation.x = -2.2; (ph ? A.armR : A.armL).rotation.x = -.8; }
    if (t > FART && t < FART + .6) { A.body.rotation.x = .15; shk = Math.max(shk, .04); } }
  else if (t < LAND) { const k = eo(seg(t, FLY, FLY + .7)); const c = AP.clone().add(V3(0, .9 + 2.2 * k + Math.sin(t * 9) * .08, 0)); poseQ(A, c, -.45 * k, Math.PI / 2, Math.sin(t * 13) * .05); A.legL.rotation.x = A.legR.rotation.x = -1.2 * k; A.armL.rotation.x = A.armR.rotation.x = -2.8; A.face('happy'); shk = Math.max(shk, .03); }
  else { const k = seg(t, LAND, LAND + .35); A.root.position.copy(AP).add(V3(0, 2.0 * (1 - k * k), 0)); A.root.rotation.y = lerp(Math.PI / 2, 0, eo(seg(t, LAND, LAND + .5))); A.face('relaxed'); if (t > LAND + .5) { A.armR.rotation.x = -1.6; A.armR.rotation.z = -.2; } }
  // ---- JONNY ----
  const JP = P(1.3, 9); let jVis = true;
  if (t < 1.9) { const k = seg(t, .1, 1.85); J.root.position.copy(JP).add(V3(0, 0, lerp(6, 0, k))); J.root.rotation.y = Math.PI; if (k < 1) J.walk(t, 9, .6); else J.root.rotation.y = -Math.PI / 2; J.face('happy'); }
  else if (t < MORN) { J.root.position.copy(JP); J.root.rotation.y = -Math.PI / 2; J.face(t < 10 ? 'happy' : t < 14.5 ? (Math.floor(t * 7) % 2 ? 'talk' : 'sneaky') : t < 19.5 ? 'sneaky' : t < RED ? 'happy' : 'shock');
    if (t > 11.3 && t < 14.5) { J.armR.rotation.x = -1.5; J.armR.rotation.z = -.2; J.head.rotation.y = Math.sin(t * 3) * .2; }
    if (t > 19.8 && t < BITE + .15) { const k = seg(t, 19.9, 20.8); J.armR.rotation.x = k < .5 ? lerp(0, -1.1, k * 2) : lerp(-1.1, -2.3, (k - .5) * 2); J.armR.rotation.z = .35; if (t > 20.0) { koH.visible = true; koH.position.copy(handPos(J, true)); } }
    if (t > BITE && t < RED) { J.face(Math.floor(t * 5) % 2 ? 'happy' : 'talk'); J.head.rotation.x = Math.sin(t * 14) * .05; }
    if (t > RED) { redF.visible = true; redF.material.opacity = .33 * seg(t, RED, RED + .5); J.root.position.y = Math.abs(Math.sin(t * 9)) * .12; J.armL.rotation.x = J.armR.rotation.x = -.5 + Math.sin(t * 15) * .4; J.armL.rotation.z = -1.3 - Math.sin(t * 13) * .3; J.armR.rotation.z = 1.3 + Math.sin(t * 13) * .3; shk = Math.max(shk, .02); }
    if (t > RED && t < RED + .6) shk = Math.max(shk, .06);
    if (t > AYR && t < HOSE) { J.armR.rotation.x = .1; J.armR.rotation.z = 0; J.armL.rotation.z = 0; J.armL.rotation.x = -2.3; J.armL.rotation.z = -.3; J.head.rotation.x = -.35; cup.visible = true; cup.position.copy(J.headPos()).add(V3(-.34, -.4, -.05)); cup.rotation.set(0, 0, -1.7); J.root.position.y = 0; if (t > 28.9) { J.head.rotation.x = 0; J.head.rotation.y = Math.sin(t * 14) * .5; cup.visible = false; J.armL.rotation.x = 0; } }
    if (t > HOSE) { J.armL.rotation.x = J.armR.rotation.x = -2.0; J.armL.rotation.z = -.3; J.armR.rotation.z = .3; J.root.position.y = 0; J.head.rotation.x = t < 31.0 ? -.2 : 0; if (t > 31.0) J.head.rotation.y = Math.sin(t * 14) * .5; } }
  else if (t < SCRM + .05) { jVis = false; }
  else if (t < SIT) { const k = seg(t, SCRM, SCRM + .8); const from = P(5.6, 7.3), to = P(4.3, 9.6); J.root.position.lerpVectors(from, to, eo(k)); J.root.position.x += Math.sin(t * 3) * (t > BAS ? .4 : 0); J.root.position.y = Math.abs(Math.sin(t * 8)) * (k < 1 ? .8 : .35); J.root.rotation.y = t < BAS ? 0 : Math.PI + Math.sin(t * 4) * .6; J.face('scared'); J.armL.rotation.x = J.armR.rotation.x = .9; J.armL.rotation.z = .3; J.armR.rotation.z = -.3; if (t < SCRM + .6) { J.face('shock'); J.armL.rotation.x = J.armR.rotation.x = -2.8; } }
  else if (t < LOAD) { const S0 = P(3.2, 10.6); J.root.position.copy(S0); J.root.rotation.y = -Math.PI / 2; J.face('scared'); J.armL.rotation.x = J.armR.rotation.x = .9; J.armL.rotation.z = .3; J.armR.rotation.z = -.3;
    if (t < 37.65) { J.root.position.lerpVectors(P(4.3, 9.6), S0, seg(t, SIT, 37.65)); }
    else if (t < 37.92) { J.sit(); J.root.position.y += .45 * (1 - seg(t, 37.65, 37.8)); J.face('relaxed'); J.armL.rotation.x = J.armR.rotation.x = 0; }
    else if (t < 38.8) { const e = (t - 37.92) / .88; J.root.position.y = 2.2 * 4 * e * (1 - e); J.face('shock'); J.armL.rotation.x = J.armR.rotation.x = -2.9; }
    else { J.root.position.y = Math.abs(Math.sin(t * 8)) * .25; if (t > SAY && t < LOAD) J.root.rotation.y = -Math.PI / 2 + Math.sin(t * 3) * .3; } }
  else if (t < 57.0) { const k = eo(seg(t, 55.7, 57.0)); const sp = V3().lerpVectors(P(3.2, 11.8), P(8.2, 14.5), k); str.visible = true; str.position.copy(sp); const ly = seg(t, LOAD, 55.2);
    if (ly < 1) { J.root.position.copy(P(3.2, 10.6)); J.root.rotation.y = Math.PI; J.face('scared'); J.root.position.z += ly * .9; J.armL.rotation.x = J.armR.rotation.x = .9; }
    else { poseQ(J, sp.clone().add(V3(0, .99, 0)), Math.PI / 2, -Math.PI / 2); J.face('scared'); J.head.rotation.x = -.4; J.armL.rotation.x = J.armR.rotation.x = 2.9; } }
  else jVis = false;
  J.root.visible = jVis;
  if (jVis && t > BAS && t < 57.0) { bGlow.visible = true; const p = .6 + .4 * Math.abs(Math.sin(t * 7)); bGlow.material.color.setRGB(1, .12 * p, .1 * p); bGlow.scale.set(.4 * (.9 + .2 * p), .2 * (.9 + .2 * p), .04); bL.intensity = 1.6 * p; bL.position.copy(held(J, 0, .9, -.6)); }
  // ---- DOKTORLAR ----
  const docs = [doc, m1, m2];
  if (t > DOCS && t < 57.0) docs.forEach((c, i) => { c.root.visible = true; const st = P(7.4, 12.9 - i * .5), mid = P(5.4 + i * .5, 11.6 - i * .3), fin = [P(-.9, 10.7), P(-2.8, 10.0), P(-.3, 10.1)][i];
    if (t < RUN) { const k = seg(t, DOCS + i * .15, DOCS + 1.3 + i * .15); c.root.position.lerpVectors(st, mid, k); c.root.rotation.y = -Math.PI / 2 - .6; if (k > 0 && k < 1) c.walk(t, 10, .6); c.face('happy'); }
    else if (t < LOAD) { const k = seg(t, RUN, RUN + 1.2); c.root.position.lerpVectors(mid, fin, eo(k)); const d = V3().subVectors(P(-1.6, 9.3), c.root.position); c.root.rotation.y = Math.atan2(d.x, d.z); if (k < 1) c.walk(t, 16, .9); c.face(t < SAY ? 'shock' : t < PNT ? 'scared' : 'shock'); if (k < 1) { c.armL.rotation.x = c.armR.rotation.x = -1.3; }
      if (t > PNT) { c.root.rotation.y = Math.PI / 2; c.face('shock'); } if (i === 0 && t > RUN + 1.2 && t < SAY) { c.armR.rotation.x = -1.4; kit.visible = true; kit.position.copy(handPos(c, true)); kit.quaternion.copy(c.root.quaternion); } }
    else { const k = eo(seg(t, 55.7, 57.0)); const sp = V3().lerpVectors(P(3.2, 11.8), P(8.2, 14.5), k); const off = [V3(0, 0, -.9), V3(-1.3, 0, 0), V3(1.3, 0, 0)][i]; const run0 = seg(t, LOAD, LOAD + .8);
      c.root.position.lerpVectors(fin, sp.clone().add(off), eo(run0)); c.root.rotation.y = Math.PI / 2 * .9; if (run0 < 1 || (t > 55.7 && k < 1)) c.walk(t, 12, .6); c.face('happy'); if (i > 0 && t > 55.2) { c.armL.rotation.x = c.armR.rotation.x = -.9; } } });
  // ---- AMBULANS ----
  const ap = ambP(t); if (ap) { amb.visible = true; amb.position.copy(ap); amb.rotation.set(0, -Math.PI / 2, 0); const on = Math.floor(t * 6) % 2; ambL[0].material.color.set(on ? '#ff2020' : '#550000'); ambL[1].material.color.set(on ? '#000a33' : '#2060ff'); ambGlow.intensity = 2.5; ambGlow.color.set(on ? '#ff2020' : '#2060ff'); ambGlow.position.copy(ap).add(V3(-1.9, 2.8, 0)); }
  // ---- tuvalet ----
  wcD.rotation.y = 0; wc.position.set(GX + 5.6, 0, 7.0); wc.rotation.set(0, 0, 0);
  if (t > 33.5 && t < SCRM) { wc.position.x += Math.sin(t * 50) * .04 * seg(t, 33.5, 34.2); wc.rotation.z = Math.sin(t * 37) * .03 * seg(t, 33.5, 34.2); }
  if (t > SCRM) wcD.rotation.y = -1.9 * easeOutBack(seg(t, SCRM, SCRM + .35));
  // ---- efektler ----
  if (t > 16.5 && t < 19.6) flakes.forEach((m, i) => { const ph = ((t - 16.5) * 1.6 + hash(i)) % 1; const b = bottle.position; m.visible = true; const tgt = V3(GX - .1 + (hash(i * 3) - .5) * .5, .93, 9 + (hash(i * 7) - .5) * .4); m.position.lerpVectors(b, tgt, ph); m.rotation.set(t * 5 + i, t * 3, 0); });
  const earS = (base, n, t0, t1, col) => { if (t < t0 || t > t1) return; J.root.updateMatrixWorld(true); [-1, 1].forEach((s, si) => { const ear = J.head.localToWorld(V3(s * .3, .25, 0)), dirv = J.head.localToWorld(V3(s * 1.3, .55, 0)).sub(ear).normalize(); for (let j = 0; j < n; j++) { const m = (col ? water : smoke)[(base + si * n + j) % (col ? water.length : smoke.length)]; const ph = ((t - t0) * 1.5 + j / n) % 1; m.visible = true; m.position.copy(ear).addScaledVector(dirv, ph * 1.1); m.position.y += col ? -ph * ph * .9 : ph * .3; m.scale.setScalar(col ? .05 + ph * .04 : .07 + ph * .2); m.material.opacity = (col ? .9 : .8) * (1 - ph); } }); };
  if (J.root.visible && t < MORN) { earS(0, 12, SMK, AYR - .05, false); earS(0, 15, HOSE + .7, MORN, true); }
  if (t > HOSE && t < MORN) { const tap = V3(GX + 3.6, .95, 5.35), mouth = J.head.localToWorld(V3(0, .1, .3)); const n = Math.floor(seg(t, HOSE, HOSE + .5) * hose.length); for (let i = 0; i < n; i++) { const k = i / (hose.length - 1); const m = hose[i]; m.visible = true; m.position.lerpVectors(tap, mouth, k); m.position.y -= Math.sin(k * Math.PI) * .9 * (1 - k * .3); if (m.position.y < .04) m.position.y = .04; } }
  if (t > FART && t < LAND + .3) { A.root.updateMatrixWorld(true); const src = held(A, 0, .82, -.25); const back = held(A, 0, .7, -1.5).sub(src).normalize(); const e = t - FART; const pw = t < FLY ? (e < 1.6 ? 1 : .35) : 1.4;
    fire.forEach((m, i) => { const ph = (t * 2.6 + hash(i)) % 1; m.visible = true; const sp = (hash(i * 5) - .5) * ph * .7; m.position.copy(src).addScaledVector(back, ph * 2.2 * pw).add(V3(sp, (hash(i * 3) - .5) * ph * .6 + ph * .3, (hash(i * 7) - .5) * ph * .7)); m.scale.setScalar((.07 + ph * .26) * pw); m.material.opacity = .95 * (1 - ph); }); fireL.intensity = 3 * pw; fireL.position.copy(src).addScaledVector(back, .8);
    if (e < .5) shk = Math.max(shk, .06); }
  // ---- kameralar ----
  const hJ = () => J.headPos(), hA = () => A.headPos();
  if (t < 1.9) { cam.set(GX + .4, 2.3, 18.5); look.set(GX, 1.3, 11); fov = 52; }
  else if (t < 4.6) { const h = hJ(); cam.set(h.x - .9, h.y - .15, h.z + 1.6); look.set(h.x, h.y - .3, h.z); fov = 50; }
  else if (t < KOF) { cam.set(GX - .2, 1.9, 12.4); look.set(GX, 1.2, 9); fov = 50; }
  else if (t < 10.25) { cam.set(GX + .05, 1.75, 10.0); look.set(GX, .9, 9); fov = 48; }
  else if (t < 14.6) { const h = hJ(); cam.set(h.x - 1.5, h.y - .05, h.z + .8); look.set(h.x, h.y - .3, h.z); fov = 48; }
  else if (t < 17.8) { const h = hA(); cam.set(h.x + 1.5, h.y - .05, h.z + .9); look.set(h.x, h.y - .35, h.z); fov = 48; }
  else if (t < 19.75) { cam.set(GX - .05, 1.55, 10.05); look.set(GX - .15, .95, 9); fov = 50; }
  else if (t < 21.85) { cam.set(GX + .3, 1.7, 11.6); look.set(GX + .9, 1.3, 9); fov = 46; }
  else if (t < RED) { const h = hJ(); const k = seg(t, 21.85, RED); cam.set(h.x - lerp(1.6, .95, k), h.y - .12, h.z + lerp(.5, .3, k)); look.set(h.x, h.y - .32, h.z); fov = 46; }
  else if (t < 27.4) { const h = hJ(); cam.set(h.x - 1.4, h.y - .1, h.z + .6); look.set(h.x, h.y - .3, h.z); fov = 50; }
  else if (t < HOSE) { const h = hJ(); cam.set(h.x - 1.3, h.y - .2, h.z + 1.3); look.set(h.x, h.y - .4, h.z); fov = 52; }
  else if (t < MORN) { cam.set(GX + .1, 1.9, 11.0); look.set(GX + 1.9, 1.35, 7.9); fov = 54; }
  else if (t < 35.55) { cam.set(GX + 3.6, 1.8, 13.4); look.set(GX + 5.2, 1.3, 7.4); fov = 50; }
  else if (t < SIT) { cam.set(GX + 2.0, 1.4, 6.6); look.set(J.root.position.x, 1.0, J.root.position.z); fov = 52; }
  else if (t < CALM) { cam.set(GX + 2.4, 1.9, 15.4); look.set(GX + 3.1, 2.0, 10.6); fov = 58; }
  else if (t < SOSO) { const h = hA(); cam.set(h.x + 1.3, h.y - .05, h.z + .75); look.set(h.x, h.y - .3, h.z); fov = 46; }
  else if (t < 44.15) { const s = sos.position; cam.set(s.x + .75, s.y + .12, s.z + .3); look.copy(s); fov = 46; if (t < SOSO + .7) { const h = hA(); cam.set(h.x + 1.5, h.y - .3, h.z + 1.1); look.set(h.x + .3, h.y - .55, h.z); } }
  else if (t < RUN) { cam.set(GX + .5, 3.0, 7.6); look.set(GX + 6.5, 1.2, 13); fov = 56; }
  else if (t < SAY) { cam.set(GX - 1.0, 2.6, 16.6); look.set(GX - .9, 1.1, 10); fov = 52; }
  else if (t < 51.15) { cam.set(GX - 1.6, 2.15, 13.8); look.set(GX - 1.6, 1.35, 9.3); fov = 50; }
  else if (t < PNT) { const h = hA(); cam.set(h.x, h.y - .1, h.z + 1.35); look.set(h.x, h.y - .32, h.z); fov = 48; }
  else if (t < LOAD) { cam.set(GX - 1.2, 2.0, 15.2); look.set(GX + 1.4, 1.1, 10.2); fov = 56; }
  else if (t < EAT) { cam.set(GX + 1.0, 2.6, 7.9); look.set(GX + 5, 1.0, 12.8); fov = 56; }
  else if (t < 60.5) { const h = hA(); cam.set(GX + .25, 1.65, 7.35); look.set(h.x, h.y - .45, h.z); fov = 52; }
  else if (t < FLY) { cam.set(GX - 2.7, 1.45, 12.6); look.set(GX - 2.3, 1.0, 9); fov = 54; }
  else if (t < LAND) { cam.set(GX - 1.2, 2.6, 16); look.set(GX - 1.4, 2.9, 9); fov = 60; }
  else { const h = hA(); cam.set(h.x + .1, h.y - .05, h.z + 1.7); look.set(h.x, h.y - .35, h.z); fov = 48; }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > ENDC) filt += ` brightness(${1 - .6 * seg(t, ENDC, ENDC + .4)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > ENDC ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#ff9a3a' : /"/.test(cap) ? '#ff6b6b' : /ÇİĞ KÖFTE|ACI/.test(cap) ? '#ff5a3a' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH VS JONNY BRO<br>ACILI ÇİĞ KÖFTE 🌶️🔥'); setHTML(el.small, ''); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '22%'; el.title.style.color = '#ff6a3a'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'ACILI ÇİĞ KÖFTEYE DAYANAMAYAN<br>ARKADAŞINA GÖNDER 🌶️🚑'); setHTML(el.small, 'jonny bro: yüzüstü · çiğ köfte: bitti · abdullah: alev alev 🔥'); el.title.style.fontSize = '4.2cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ff6a3a'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > RED && t < RED + .2) { fl = Math.max(fl, .5); fcol = '#ff2a2a'; }
  if (t > MORN - .25 && t < MORN + .35) { fl = Math.max(fl, 1 - Math.abs(t - MORN) / .35); fcol = '#ffffff'; }
  if (t > PRESS && t < PRESS + .2) { fl = Math.max(fl, .45); fcol = '#ff2020'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .5 * (1 - (t - FART) / .3)); fcol = '#ffb050'; }
  if (t > PRESS && t < 44.2) { sosBtnM.color.set(Math.floor(t * 8) % 2 ? '#ff2020' : '#880000'); sosBtn.position.z = t < PRESS + .2 ? .05 : .07; } else sosBtnM.color.set('#c01010');
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
