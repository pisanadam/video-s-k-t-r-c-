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
// ===== FUTBOL STADI =====
const FBX = GX + 15000; const B3 = (x, y, z) => V3(FBX + x, y, z);
const fbG = new THREE.Group(); fbG.position.set(FBX, 0, 0); scene.add(hid(fbG));
const sgT2 = (w, h, bg, txt, col, sz) => pixTex(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = col; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 2); }, true);
const WHT = new THREE.MeshBasicMaterial({ color: '#f4f4f4' });
{ block(fbG, C('#4f8a35'), 3000, .2, 3000, 0, -.2, 0);
  for (let k = 0; k < 10; k++) block(fbG, C(k % 2 ? '#5fae45' : '#55a03d'), 3.4, .06, 22, -15.3 + k * 3.4, .0, 0);
  block(fbG, WHT, .1, .02, 22, 0, .05, 0); const cc = new THREE.Mesh(new THREE.TorusGeometry(2.5, .05, 4, 40), WHT); cc.rotation.x = Math.PI / 2; cc.position.y = .05; fbG.add(cc);
  [-1, 1].forEach(s => { block(fbG, WHT, .1, .02, 10, s * 11, .05, 0); block(fbG, WHT, 4, .02, .1, s * 13, .05, 5); block(fbG, WHT, 4, .02, .1, s * 13, .05, -5); block(fbG, WHT, .25, .02, .25, s * 11, .05, 0); });
  block(fbG, WHT, 34, .02, .1, 0, .05, 11); block(fbG, WHT, 34, .02, .1, 0, .05, -11); block(fbG, WHT, .1, .02, 22, 15, .05, 0); block(fbG, WHT, .1, .02, 22, -15, .05, 0);
  // yan tribün
  for (let r = 0; r < 3; r++) { block(fbG, C(['#9a9aa8', '#8a8a98', '#7a7a88'][r]), 30, .5 + r * .8, 1.4, 0, (.5 + r * .8) / 2, -13.3 - r * 1.4); block(fbG, C('#d63a3a'), 30, .08, 1.0, 0, .55 + r * .8, -13.3 - r * 1.4); }
  // kale arkası tribün
  for (let r = 0; r < 3; r++) { block(fbG, C(['#9a9aa8', '#8a8a98', '#7a7a88'][r]), 1.4, .5 + r * .8, 16, 19 + r * 1.4, (.5 + r * .8) / 2, 0); block(fbG, C('#2f6fb0'), 1.0, .08, 16, 19 + r * 1.4, .55 + r * .8, 0); }
  block(fbG, C('#2f6fb0'), .4, 4.5, 16, 23.2, 2.25, 0);
  block(fbG, C('#333'), .3, 6, .3, -3.2, 3, -19); block(fbG, C('#333'), .3, 6, .3, 3.2, 3, -19); block(fbG, C('#111'), 7.6, 3.6, .4, 0, 7.4, -19.1);
  // projektörler
  [[-16, -14], [16, -14], [-16, 13], [16, 13]].forEach(([x, z]) => { block(fbG, C('#555'), .4, 12, .4, x, 6, z); block(fbG, new THREE.MeshBasicMaterial({ color: '#fff9d0' }), 2.2, 1.2, .3, x, 12.3, z); });
  for (let i = 0; i < 16; i++) { const x = -50 + i * 7, h = 8 + hash(i * 3) * 14; block(fbG, C(['#c8b8a0', '#a8b8c8', '#d0c0e0'][i % 3]), 6, h, 6, x, h / 2, -45); } }
const scb = kCan(512, 240); plane(fbG, new THREE.MeshBasicMaterial({ map: scb.t }), 7.2, 3.3, 0, 7.4, -18.88);
// kaleler
const NETM = new THREE.MeshBasicMaterial({ color: '#ffffff', wireframe: true, transparent: true, opacity: .7 });
const mkGoal = s => { const g = new THREE.Group(); g.position.set(FBX + s * 15, 0, 0); g.rotation.y = s > 0 ? 0 : Math.PI; scene.add(hid(g));
  block(g, WHT, .14, 2.5, .14, 0, 1.25, 3.66); block(g, WHT, .14, 2.5, .14, 0, 1.25, -3.66); block(g, WHT, .14, .14, 7.46, 0, 2.44, 0);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(7.32, 2.44, 14, 5), NETM); back.position.set(1.8, 1.22, 0); back.rotation.y = Math.PI / 2; g.add(back);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 7.32, 4, 14), NETM); top.position.set(.9, 2.44, 0); top.rotation.x = Math.PI / 2; g.add(top);
  [-1, 1].forEach(z => { const sd = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.44, 4, 5), NETM); sd.position.set(.9, 1.22, z * 3.66); g.add(sd); });
  return { g, back }; };
const glR = mkGoal(1), glL = mkGoal(-1);
const netP = []; for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .8, 3, 2), NETM); scene.add(m); netP.push(hid(m)); }
// top
const bal = new THREE.Group(); scene.add(hid(bal)); { bal.add(new THREE.Mesh(new THREE.SphereGeometry(.22, 14, 10), C('#f6f6f6'))); for (let k = 0; k < 8; k++) { const a = k * 2.4, y = 1 - 2 * (k + .5) / 8, r = Math.sqrt(1 - y * y); const m = new THREE.Mesh(new THREE.SphereGeometry(.07, 6, 4), C('#111')); m.position.set(Math.cos(a) * r * .2, y * .2, Math.sin(a) * r * .2); bal.add(m); } }
// insan yapıcı
const mkP = (shirt, skin, hair, num, arm) => { const g = new THREE.Group(); scene.add(hid(g)); const sh = C(shirt);
  const lL = new THREE.Group(), lR = new THREE.Group(); lL.position.set(-.11, .5, 0); lR.position.set(.11, .5, 0); g.add(lL); g.add(lR); block(lL, C('#222'), .2, .5, .24, 0, -.25, 0); block(lR, C('#222'), .2, .5, .24, 0, -.25, 0);
  block(g, sh, .5, .6, .3, 0, .8, 0); block(g, C(skin), .42, .42, .42, 0, 1.32, 0); block(g, C(hair), .44, .12, .44, 0, 1.54, 0); block(g, C('#111'), .06, .06, .02, -.1, 1.36, .22); block(g, C('#111'), .06, .06, .02, .1, 1.36, .22);
  const mo = block(g, C('#5a1a1a'), .14, .04, .02, 0, 1.22, .22);
  if (num) plane(g, new THREE.MeshBasicMaterial({ map: sgT2(64, 64, shirt, num, '#111', 44) }), .34, .34, 0, .85, .152);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, arm ? C(arm) : sh, .16, .55, .16, 0, -.25, 0); block(aR, arm ? C(arm) : sh, .16, .55, .16, 0, -.25, 0);
  g.userData = { aL, aR, lL, lR, mo, ms: mo.scale.clone() }; return g; };
const kpr = mkP('#f1c40f', '#c98e6a', '#111', '1', '#2ecc71');
const fans = []; for (let i = 0; i < 45; i++) fans.push(mkP(['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71', '#ff8ac8', '#e67e22', '#1abc9c'][i % 8], ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'][i % 4], ['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i % 4], ''));
// hakem forması (usta)
[-.17, 0, .17].forEach(x => block(usta.body, C('#111'), .07, .76, .27, x, 1.125, 0));
const dud = new THREE.Group(); scene.add(hid(dud)); block(dud, C('#c0c0c0'), .08, .06, .14, 0, 0, 0);
// efektler
const cnf = []; for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.14, .22), new THREE.MeshBasicMaterial({ color: ['#ff3b3b', '#ffd84a', '#3bd1ff', '#ff8ac8', '#7dff5a'][i % 5], side: THREE.DoubleSide })); scene.add(m); cnf.push(hid(m)); }
const flmB = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(.12, .5, 6), new THREE.MeshBasicMaterial({ color: i % 3 ? '#ff6a1a' : '#ffd84a', transparent: true })); scene.add(m); flmB.push(hid(m)); }
const sprk = []; for (let i = 0; i < 10; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#ffe08a' })); scene.add(s); sprk.push(hid(s)); }
CAPS_PLACEHOLDER
const KEEP = 3.1, JL = 6.9, RUN = 10.7, SLIP = 14.84, FALL = 15.6, FART = 18.17, MIS = 19.5, HITK = 23.2, TEAR = 25.75, OUT = 26.5, GOL = 28.4, CROWD = 29.5, REF = 33.2, JSAY = 35.55, ASH = 38.55, ENDC = 40.3;
const STAMPS2 = [[5.6, 'DEV KALECİ 😨', '#f1c40f'], [12.4, 'KOŞ KOŞ 🏃', '#ffffff'], [SLIP + .05, 'KAYDI 🍌', '#ffd84a'], [FART + .3, 'OSSSSS 💨', '#9ccf5a'], [MIS + .05, 'FÜZE 🚀⚽', '#ff9f1a'], [HITK + .05, 'BOOM 💥', '#ffd84a'], [TEAR + .05, 'YIRT 🕸️', '#ffffff'], [27.9, 'GÜLE GÜLE 👋', '#3bd1ff'], [REF + .1, 'FIRRRT 📯', '#ffffff']];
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
  const sm = x => x * x * (3 - 2 * x);
  const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const pS = (g, x, z, yaw, s = 1) => { g.visible = true; g.position.set(x, 0, z); g.rotation.set(0, yaw, 0); g.scale.setScalar(s); const u = g.userData; u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0); u.lL.rotation.set(0, 0, 0); u.lR.rotation.set(0, 0, 0); u.mo.scale.copy(u.ms); };
  fbG.visible = true; glR.g.visible = glL.g.visible = true; glR.back.visible = t < TEAR; lights('#8fd0ff', new THREE.Fog('#cfe8ff', 80, 300), .95, .85, B3(20, 40, 30), B3(0, 0, 0));
  const hussOn = t > GOL && t < REF; const bph = ((t - GOL) / .43) % 1, beat = hussOn ? Math.pow(1 - bph, 3) : 0;
  // skor
  { const home = t < GOL ? 0 : 1, gf = t > GOL && t < REF ? Math.floor(t * 6) % 2 : -1;
    scb.draw(`${home}|${gf}`, (g, w, h) => { g.fillStyle = gf === 1 ? '#0a3a0a' : '#111'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle';
      if (gf >= 0) { g.font = '900 120px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = gf ? '#ffd84a' : '#7dff5a'; g.fillText('GOOOL!', 256, 100); g.font = '900 52px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = '#fff'; g.fillText('EV 1 - 0 RAKİP', 256, 200); return; }
      g.font = '900 34px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = '#fff'; g.fillText('EV', 128, 34); g.fillText('RAKİP', 384, 34);
      g.font = '900 120px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = '#ffd84a'; g.fillText(String(home), 128, 128); g.fillStyle = '#ff4040'; g.fillText('0', 384, 128);
      g.font = '900 44px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = '#7dff5a'; g.fillText("89:59", 256, 212); }); }
  // ===== seyirciler =====
  fans.forEach((g, i) => { const u = g.userData; if (i < 27) { const r = Math.floor(i / 9), c = i % 9; pS(g, FBX - 12 + c * 3 + (hash(i) - .5) * .8, -13.3 - r * 1.4, 0); g.position.y = .54 + r * .8; }
    else { const k = i - 27, r = Math.floor(k / 6), c = k % 6; pS(g, FBX + 19 + r * 1.4, -6.5 + c * 2.6 + (hash(i) - .5) * .6, -Math.PI / 2); g.position.y = .54 + r * .8;
      if (t > 26.2 && t < 27.6) { const d = seg(t, 26.2, 26.5) * (1 - seg(t, 27.3, 27.6)); g.position.y -= .6 * d; u.aL.rotation.x = u.aR.rotation.x = -2.9 * d; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); } }
    if (t > GOL && t < REF + 1) { g.position.y += beat * .35 * (i % 2 ? 1 : .7); u.aL.rotation.x = -2.8 + (i % 2 ? beat : 0); u.aR.rotation.x = -2.8 + (i % 2 ? 0 : beat); u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); g.rotation.y += Math.sin(t * 3 + i) * .3; }
    else if (t > FART && t < GOL && i < 27) { u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); u.aL.rotation.x = -.6; } });
  // ===== kaleci =====
  let kp = B3(14.3, 0, 0), kRot = 0, kVis = t < OUT + 2;
  { pS(kpr, kp.x, kp.z, -Math.PI / 2, 3.0); const u = kpr.userData; u.aL.rotation.z = -1.35; u.aR.rotation.z = 1.35; if (t < HITK) { kpr.position.z = Math.sin(t * 2.2) * .5; u.aL.rotation.z += Math.sin(t * 6) * .1; u.aR.rotation.z -= Math.sin(t * 6) * .1; }
    if (t > FART && t < HITK) { u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); }
    if (t > HITK) { const k1 = eo(seg(t, HITK, HITK + 1.2)); kpr.position.x = FBX + 14.3 + 2.0 * k1; kpr.rotation.set(-.6 * k1, -Math.PI / 2, 0); kpr.position.z = 0; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); u.aL.rotation.set(-2.6, 0, 0); u.aR.rotation.set(-2.6, 0, 0);
      if (t > TEAR) { const e = t - TEAR; kpr.position.set(FBX + 16.3 + 4 * e, 6 * e - .3 * e * e, 0); kpr.rotation.set(-.6 - e * 4, -Math.PI / 2, e * 2); } }
    kpr.visible = kVis; }
  // ===== top yolu =====
  const misP = k => V3(FBX + lerp(4, 14.0, k), .22 + 9 * Math.sin(Math.PI * k) * (1 - k * .3) + 2.6 * k * k, 5 * Math.sin(2 * Math.PI * k));
  let ballP = B3(4, .22, 0);
  if (t < KEEP) ballP = B3(0, .22, 0);
  if (t > MIS && t < HITK) ballP = misP(sm(seg(t, MIS, HITK)));
  else if (t >= HITK && t < TEAR) { ballP = kpr.position.clone().add(V3(-.6, 2.4, 0)); }
  else if (t >= TEAR) { ballP = kpr.position.clone().add(V3(-.6, 2.4, 0)); }
  if (t > FART && t < MIS) { ballP.x += Math.sin(t * 60) * .03 * seg(t, FART + .3, MIS); }
  bal.visible = t < OUT + 2; bal.position.copy(ballP); bal.rotation.set(t * (t > MIS ? 20 : 2), t * 3, 0);
  // ===== karakterler =====
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy');
  if (t < KEEP) { const k = seg(t, 0, KEEP - .2); stand(A, lerp(FBX - 6, FBX - .8, k), lerp(2.4, 1.2, k), Math.PI / 2); stand(J, lerp(FBX - 6.5, FBX - 1.2, k), lerp(.2, -.8, k), Math.PI / 2); if (k < 1) { A.walk(t, 8, .6); J.walk(t + .2, 8, .6); } }
  else if (t < RUN) { stand(A, FBX + 2.2, 1.4, Math.PI / 2); stand(J, FBX + 1.8, -1.3, Math.PI / 2); A.face(t < JL ? 'shock' : 'scared'); J.face(t < JL ? 'shock' : 'happy'); A.head.rotation.x = -.25;
    if (t > JL) { talk(J, 7.2, 10.1); J.root.rotation.y = Math.PI / 2 - 1.1; J.armR.rotation.x = -1.6; J.armR.rotation.z = .5; A.head.rotation.y = -.7; } }
  else if (t < GOL) {
    stand(J, FBX + 1.0, -2.6, Math.PI / 2 + .3); J.face(t > FART ? 'shock' : 'happy'); if (t > MIS) { J.head.rotation.x = -.4; J.armL.rotation.x = J.armR.rotation.x = -2.8; }
    if (t < SLIP) { const k = seg(t, 12.3, SLIP); stand(A, FBX + lerp(.4, 3.5, sm(k)), 0, Math.PI / 2); A.face(t > 13.8 ? 'angry' : 'happy'); if (k > 0 && k < 1) A.walk(t, 14, .9); if (t < 12.3) { A.armL.rotation.x = -.3; A.root.position.y = Math.abs(Math.sin(t * 6)) * .03; } }
    else { const k = eo(seg(t, SLIP, SLIP + .55)); stand(A, FBX + 3.5, 0, Math.PI / 2); A.root.rotation.x = -1.45 * k; A.root.position.y = .35 * Math.sin(k * Math.PI) + .12 * k; A.legL.rotation.x = -1.3 * k; A.legR.rotation.x = -.8 * k; A.armL.rotation.x = A.armR.rotation.x = -2.6 * k;
      A.face(t < FALL ? 'shock' : t < FART ? 'scared' : t < 19.2 ? 'shock' : 'sneaky'); if (t > FART && t < FART + .4) A.root.position.y += .25 * Math.sin(seg(t, FART, FART + .4) * Math.PI);
      if (t > MIS) { A.head.rotation.x = .5; A.armR.rotation.x = -2.9; } } }
  else if (t < REF) { stand(A, FBX + .6, 2.2, .3); stand(J, FBX + 2.0, 2.3, -.3); A.root.position.y = beat * .45; J.root.position.y = (1 - beat) * .3; A.armL.rotation.x = A.armR.rotation.x = -2.8; J.armL.rotation.x = J.armR.rotation.x = -2.8; }
  else { stand(A, FBX + 7.2, 0, .25); stand(J, FBX + 6.0, .5, .55); A.face('sneaky'); J.face('relaxed');
    if (t > JSAY) { talk(J, 35.6, 39.3); J.armR.rotation.x = -1.5; J.armR.rotation.z = .35; A.face('happy'); }
    if (t > ASH) { shades.visible = true; A.armR.rotation.x = -2.7; } }
  // ===== osuruk + füze =====
  if (t > FART && t < MIS + 1) { A.root.updateMatrixWorld(true); const src = held(A, 0, .7, -.15); const ee = t - FART; fC.forEach((m, j) => { if (j > 30) return; const q = (ee * .9 + hash(j)) % 1; m.visible = true; m.position.copy(src).add(V3(q * 2.4 + (hash(j * 5) - .5) * q, .1 + q * .6 * hash(j * 3), (hash(j * 3) - .5) * q * 1.6)); m.scale.setScalar(.12 + q * .45); m.material.opacity = .6 * (1 - q); });
    if (ee < .9) rings.forEach((r, i) => { const q = ee / .9 + i * .1; if (q > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, Math.PI / 2, 0); r.position.copy(src).add(V3(q * 2, 0, 0)); r.scale.setScalar(.4 + q * 2.5); r.material.opacity = .8 * (1 - q); }); }
  if (t > MIS && t < HITK) { const k = sm(seg(t, MIS, HITK)); const d = misP(Math.min(1, k + .01)).sub(misP(k)).normalize(); flmB.forEach((m, i) => { const q = (t * 5 + hash(i)) % 1; m.visible = true; m.position.copy(ballP).addScaledVector(d, -.25 - q * 1.2).add(V3((hash(i * 3) - .5) * .2, (hash(i * 5) - .5) * .2, 0)); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.clone().negate()); m.scale.setScalar((1 - q) * 1.3 + .2); m.material.opacity = 1 - q; });
    fC.forEach((m, j) => { if (j < 31) return; const q = (t * 1.4 + hash(j)) % 1; m.visible = true; const p = misP(Math.max(0, k - q * .12)); m.position.copy(p).add(V3((hash(j * 3) - .5) * q, (hash(j * 5) - .5) * q, (hash(j * 7) - .5) * q)); m.scale.setScalar(.15 + q * .5); m.material.opacity = .5 * (1 - q); }); }
  if (t > HITK && t < HITK + .4) shk = Math.max(shk, .1 * (1 - (t - HITK) / .4));
  // ağ yırtılması
  glR.back.scale.set(1, 1, 1); glR.back.position.x = 1.8; if (t > HITK && t < TEAR) { const b = eo(seg(t, HITK + .6, HITK + 1.4)); glR.back.position.x = 1.8 + .9 * b; }
  if (t > TEAR && t < TEAR + 2.5) { const e = t - TEAR; netP.forEach((m, i) => { m.visible = true; const zz = -3 + (i % 6) * 1.2, yy = .6 + Math.floor(i / 6) * 1.1; m.position.set(FBX + 15 + 2.7 + e * (2 + hash(i) * 3), Math.max(.1, yy + e * (2 + hash(i * 3) * 2) - 3 * e * e), zz + (hash(i * 5) - .5) * e * 3); m.rotation.set(e * 4 * hash(i), Math.PI / 2 + e * 3, e * 2); }); }
  // dışarı çıkış yıldızı
  if (t > 28.0 && t < 28.6) sprk.forEach((s, i) => { const q = seg(t, 28.0, 28.6); s.visible = true; const a = i / 10 * Math.PI * 2; s.position.set(FBX + 25.5 + Math.cos(a) * q * 1.5, 13.5 + Math.sin(a) * q * 1.5, 0); s.scale.setScalar(.8 * (1 - q) + .2); });
  // konfeti
  if (t > GOL && t < REF || t > ASH) { const cx = t > ASH ? FBX + 7 : FBX + 1; cnf.forEach((m, i) => { const q = (t * .35 + hash(i)) % 1; m.visible = true; m.position.set(cx + (hash(i * 3) - .5) * 14, 9 - q * 9, (hash(i * 7) - .5) * 10 + 2); m.rotation.set(t * 4 + i, t * 3 + i * 2, 0); }); }
  // ===== hakem =====
  if (t > REF) { U.root.visible = true; const k = seg(t, REF, REF + .6); stand(U, lerp(FBX + 11, FBX + 8.6, k), lerp(3, .7, k), k < 1 ? -2.2 : -1.0); if (k < 1) U.walk(t, 10, .6);
    U.face('angry'); if (t < 33.85) { U.armR.rotation.x = -2.2; U.armR.rotation.z = .5; dud.visible = true; const hp = U.headPos(); dud.position.copy(hp).add(V3(Math.sin(U.root.rotation.y) * .32, -.48, Math.cos(U.root.rotation.y) * .32)); dud.rotation.y = U.root.rotation.y; }
    else { talk(U, 33.9, 35.0, 'angry'); U.armL.rotation.x = U.armR.rotation.x = -.3; U.armL.rotation.z = .7; U.armR.rotation.z = -.7; }
    if (t > ASH) U.face('shock'); }
  // ===== kamera =====
  if (t < KEEP) { cam.copy(B3(-8, 5, 15)); look.copy(B3(2, 1, 0)); fov = 56; }
  else if (t < JL) { cam.copy(B3(.2, 1.4, 0)); look.copy(B3(14.3, 3.0, 0)); fov = 60; }
  else if (t < RUN) { const h = J.headPos(); const f = V3(Math.sin(Math.PI / 2 - 1.1), 0, Math.cos(Math.PI / 2 - 1.1)); cam.copy(h).addScaledVector(f, 1.6).add(V3(0, -.1, 0)); look.copy(h).add(V3(0, -.3, 0)); fov = 50; }
  else if (t < FART - .9) { cam.copy(B3(2.2, 1.6, 7)); look.copy(B3(2.8, 1.0, 0)); fov = 56; }
  else if (t < MIS) { cam.copy(B3(3.2, 1.0, 3.6)); look.copy(B3(3.0, .5, 0)); fov = 54; }
  else if (t < HITK) { cam.copy(ballP).add(V3(-4.5, 1.6, 3.5)); look.copy(ballP); fov = 58; }
  else if (t < TEAR) { cam.copy(B3(9, 2.6, 7)); look.copy(B3(15, 2.2, 0)); fov = 56; }
  else if (t < GOL) { cam.copy(B3(5, 2.6, 9)); look.copy(B3(17, 2, 0)).lerp(ballP, .6); fov = 62; }
  else if (t < CROWD) { cam.copy(B3(0, 6.2, -10.5)); look.copy(B3(0, 7.2, -19)); fov = 55; }
  else if (t < REF) { cam.copy(B3(2, 2.2, 8)); look.copy(B3(.5, 2.6, -9)); fov = 60; }
  else if (t < JSAY) { cam.copy(B3(7.4, 1.9, 6.6)); look.copy(B3(7.6, 1.4, .5)); fov = 56; }
  else if (t < ASH) { const h = J.headPos(); const f = V3(Math.sin(.55), 0, Math.cos(.55)); cam.copy(h).addScaledVector(f, 1.5).add(V3(0, -.08, 0)); look.copy(h).add(V3(0, -.3, 0)); fov = 50; }
  else { const h = A.headPos(); const f = V3(Math.sin(.25), 0, Math.cos(.25)); cam.copy(h).addScaledVector(f, 1.6).add(V3(0, -.08, 0)); look.copy(h).add(V3(0, -.3, 0)); fov = 50; }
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
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>FUTBOL ⚽🔥'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#7dff5a'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'FUTBOLDA OSURAN<br>ARKADAŞINA GÖNDER ⚽💨'); setHTML(el.small, 'skor: 1-0 · kaleci: uzayda · abdullah: bazuka'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ffd84a'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > HITK && t < HITK + .2) { fl = Math.max(fl, .5); fcol = '#fff'; }
  if (t > MIS && t < MIS + .2) { fl = Math.max(fl, .35); fcol = '#ffb070'; }
  if (t > GOL && t < GOL + .2) { fl = Math.max(fl, .4); fcol = '#fff3a0'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
