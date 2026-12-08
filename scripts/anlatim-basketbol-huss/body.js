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
// ===== BASKETBOL SAHASI =====
const BBX = GX + 12000; const B3 = (x, y, z) => V3(BBX + x, y, z);
const bbG = new THREE.Group(); bbG.position.set(BBX, 0, 0); scene.add(hid(bbG));
const sgT2 = (w, h, bg, txt, col, sz) => pixTex(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = col; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 2); }, true);
const WHT = new THREE.MeshBasicMaterial({ color: '#f4f4f4' });
{ block(bbG, C('#5f9e3f'), 3000, .2, 3000, 0, -.2, 0); block(bbG, C('#8a8a8a'), 40, .08, 26, 0, -.02, -2);
  block(bbG, C('#d9a066'), 30, .1, 17, 0, .02, 0); block(bbG, C('#2f6fb0'), 31, .09, 18, 0, .0, 0);
  block(bbG, WHT, .1, .02, 17, 0, .08, 0); const cc = new THREE.Mesh(new THREE.TorusGeometry(1.8, .05, 4, 40), WHT); cc.rotation.x = Math.PI / 2; cc.position.y = .08; bbG.add(cc);
  [-1, 1].forEach(s => { block(bbG, C('#c0392b'), 5.8, .02, 4.9, s * 12.1, .075, 0); const ar = new THREE.Mesh(new THREE.TorusGeometry(6.7, .05, 4, 40, Math.PI), WHT); ar.rotation.x = Math.PI / 2; ar.rotation.z = s > 0 ? Math.PI / 2 : -Math.PI / 2; ar.position.set(s * 15, .08, 0); bbG.add(ar); });
  block(bbG, WHT, 30, .02, .1, 0, .08, 8.5); block(bbG, WHT, 30, .02, .1, 0, .08, -8.5); block(bbG, WHT, .1, .02, 17, 15, .08, 0); block(bbG, WHT, .1, .02, 17, -15, .08, 0);
  // çit
  for (let x = -20; x <= 20; x += 2.5) { block(bbG, C('#555'), .1, 3.5, .1, x, 1.75, 11); }
  block(bbG, new THREE.MeshBasicMaterial({ color: '#777', transparent: true, opacity: .25 }), 40, 3.4, .03, 0, 1.75, 11);
  for (let z = -15; z <= 11; z += 2.5) { block(bbG, C('#555'), .1, 3.5, .1, 20, 1.75, z); block(bbG, C('#555'), .1, 3.5, .1, -20, 1.75, z); }
  // tribün
  for (let r = 0; r < 3; r++) { block(bbG, C(['#9a9aa8', '#8a8a98', '#7a7a88'][r]), 26, .5 + r * .8, 1.4, 0, (.5 + r * .8) / 2, -10.3 - r * 1.4); block(bbG, C('#d63a3a'), 26, .08, 1.0, 0, .55 + r * .8, -10.3 - r * 1.4); }
  // skor tabelası direkleri
  block(bbG, C('#333'), .3, 6, .3, -3.2, 3, -16); block(bbG, C('#333'), .3, 6, .3, 3.2, 3, -16); block(bbG, C('#111'), 7.6, 3.6, .4, 0, 7.4, -16.1);
  // ağaçlar, binalar
  for (let i = 0; i < 20; i++) { const x = -45 + i * 4.8, z = -24 - hash(i) * 6; block(bbG, C('#6b4423'), .5, 2.4, .5, x, 1.2, z); block(bbG, C('#2f7d32'), 2.8, 2.4, 2.8, x, 3.4, z); }
  for (let i = 0; i < 14; i++) { const x = -60 + i * 9, h = 8 + hash(i * 3) * 14; block(bbG, C(['#c8b8a0', '#a8b8c8', '#d0c0e0'][i % 3]), 7, h, 6, x, h / 2, -40); } }
const scb = kCan(512, 240); plane(bbG, new THREE.MeshBasicMaterial({ map: scb.t }), 7.2, 3.3, 0, 7.4, -15.88);
// potalar
const mkHoop = s => { const g = new THREE.Group(); g.position.set(BBX + s * 13.6, 0, 0); scene.add(g);
  block(g, C('#2c3e50'), .3, 4.2, .3, s * .6, 2.1, 0); block(g, C('#2c3e50'), 1.2, .2, .2, s * .1, 4.0, 0);
  const bd = new THREE.Group(); bd.position.set(-s * .7, 3.75, 0); g.add(bd); block(bd, new THREE.MeshLambertMaterial({ color: '#dff3ff', transparent: true, opacity: .75 }), .08, 1.1, 1.8, 0, 0, 0); block(bd, C('#d63a3a'), .1, .45, .6, -s * .02, -.15, 0);
  const rim = new THREE.Group(); rim.position.set(-s * 1.3, 3.05, 0); g.add(rim); const rt = new THREE.Mesh(new THREE.TorusGeometry(.45, .04, 6, 20), C('#ff6a1a')); rt.rotation.x = Math.PI / 2; rim.add(rt);
  const net = new THREE.Mesh(new THREE.CylinderGeometry(.45, .28, .55, 10, 2, true), new THREE.MeshBasicMaterial({ color: '#ffffff', wireframe: true })); net.position.y = -.28; rim.add(net);
  return { g, bd, rim, net }; };
const hpR = mkHoop(1), hpL = mkHoop(-1); [hpR.g, hpL.g].forEach(hid);
const RIMR = B3(12.3, 3.05, 0), RIML = B3(-12.3, 3.05, 0);
// cam kırıkları
const dbr = []; for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(BOX, new THREE.MeshLambertMaterial({ color: i % 3 ? '#dff3ff' : '#d63a3a', transparent: true, opacity: .85 })); m.scale.set(.18 + hash(i) * .2, .18 + hash(i * 3) * .25, .05); scene.add(m); dbr.push(hid(m)); }
// top
const bal = new THREE.Group(); scene.add(hid(bal)); { const s = new THREE.Mesh(new THREE.SphereGeometry(.24, 14, 10), C('#e8742a')); bal.add(s); [0, 1, 2].forEach(k => { const r = new THREE.Mesh(new THREE.TorusGeometry(.243, .012, 4, 24), C('#222')); r.rotation.set(k === 0 ? Math.PI / 2 : 0, k === 2 ? Math.PI / 2 : 0, 0); bal.add(r); }); }
// insan yapıcı (rakip + seyirci)
const mkP = (shirt, skin, hair, num) => { const g = new THREE.Group(); scene.add(hid(g)); const sh = C(shirt);
  const lL = new THREE.Group(), lR = new THREE.Group(); lL.position.set(-.11, .5, 0); lR.position.set(.11, .5, 0); g.add(lL); g.add(lR); block(lL, C('#222'), .2, .5, .24, 0, -.25, 0); block(lR, C('#222'), .2, .5, .24, 0, -.25, 0);
  block(g, sh, .5, .6, .3, 0, .8, 0); block(g, C(skin), .42, .42, .42, 0, 1.32, 0); block(g, C(hair), .44, .12, .44, 0, 1.54, 0); block(g, C('#111'), .06, .06, .02, -.1, 1.36, .22); block(g, C('#111'), .06, .06, .02, .1, 1.36, .22);
  const mo = block(g, C('#5a1a1a'), .14, .04, .02, 0, 1.22, .22);
  if (num) plane(g, new THREE.MeshBasicMaterial({ map: sgT2(64, 64, shirt, num, '#fff', 44) }), .34, .34, 0, .85, .152);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, num ? C(skin) : sh, .16, .55, .16, 0, -.25, 0); block(aR, num ? C(skin) : sh, .16, .55, .16, 0, -.25, 0);
  g.userData = { aL, aR, lL, lR, mo, ms: mo.scale.clone() }; return g; };
const opp = [0, 1, 2].map(i => mkP('#c0392b', ['#8d5a3b', '#e0b08c', '#c98e6a'][i], ['#111', '#6b3a1a', '#2a1a0e'][i], ['23', '7', '33'][i]));
const fans = []; for (let i = 0; i < 27; i++) fans.push(mkP(['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71', '#ff8ac8', '#e67e22', '#1abc9c'][i % 8], ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'][i % 4], ['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i % 4], ''));
// hakem forması (usta)
[-.17, 0, .17].forEach(x => block(usta.body, C('#111'), .07, .76, .27, x, 1.125, 0));
const dud = new THREE.Group(); scene.add(hid(dud)); block(dud, C('#c0c0c0'), .08, .06, .14, 0, 0, 0);
// efektler
const cnf = []; for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.14, .22), new THREE.MeshBasicMaterial({ color: ['#ff3b3b', '#ffd84a', '#3bd1ff', '#ff8ac8', '#7dff5a'][i % 5], side: THREE.DoubleSide })); scene.add(m); cnf.push(hid(m)); }
const flmB = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(.16, .6, 6), new THREE.MeshBasicMaterial({ color: i % 3 ? '#9ccf5a' : '#ffd84a', transparent: true })); scene.add(m); flmB.push(hid(m)); }
const sprk = []; for (let i = 0; i < 10; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#ffe08a' })); scene.add(s); sprk.push(hid(s)); }
CAPS_PLACEHOLDER
const TALL = 3.4, JL = 6.1, GAME = 10.2, SCORE = 13.1, LAST = 15.7, JUMP = 18.3, FART = 20.61, ROCKET = 21.95, SKY = 23.4, DUNK = 26.9, HANG = 28.5, BREAK = 31.9, BOARD = 32.8, CROWD = 35.4, REF = 38.9, JSAY = 41.75, ASH = 44.5, ENDC = 46.3;
const STAMPS2 = [[4.75, 'DEV GİBİ 😨', '#ff6b6b'], [10.5, 'SMAÇ SMAÇ SMAÇ', '#ff3b3b'], [16.0, 'SON SANİYE ⏱️', '#ffd84a'], [18.85, 'zıp 🦘', '#ffffff'], [FART + .3, 'OSSSSS 💨', '#9ccf5a'], [ROCKET + .05, '🚀💨', '#9ccf5a'], [DUNK + .05, 'SMAAAÇ 🏀', '#ff9f1a'], [BREAK + .05, 'KRAŞ 💥', '#ffd84a'], [36.0, '💃🕺🏀', '#ff8ac8'], [REF + .1, 'FIRRRT 📯', '#ffffff']];
const BTS = [10.45, 10.95, 11.45, 11.95, 12.45];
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
  bbG.visible = true; hpR.g.visible = hpL.g.visible = true; lights('#8fd0ff', new THREE.Fog('#cfe8ff', 80, 300), .95, .85, B3(20, 40, 30), B3(0, 0, 0));
  hpR.bd.visible = t < BREAK; hpR.rim.position.set(-1.3, 3.05, 0); hpR.rim.rotation.set(0, 0, 0); hpR.rim.visible = true;
  const hussOn = t > DUNK && t < REF; const bph = ((t - DUNK) / .43) % 1, beat = hussOn ? Math.pow(1 - bph, 3) : 0;
  // skor tabelası
  { const away = t < GAME ? 0 : BTS.filter(b => t > b + .1).length * 2, home = t < 33.58 ? 0 : 100; const clk = t < LAST ? '2:47' : t < BREAK ? '0:01' : '0:00'; const gl = t > 33.58 && t < 34.4 ? Math.floor(t * 12) % 3 : -1;
    scb.draw(`${away}|${home}|${clk}|${gl}|${t > LAST && t < BREAK ? Math.floor(t * 4) % 2 : 0}`, (g, w, h) => { g.fillStyle = gl === 1 ? '#3a0a3a' : '#111'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = '900 34px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = '#fff'; g.fillText('EV', 128, 34); g.fillText('RAKİP', 384, 34);
      g.font = '900 120px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = gl >= 0 ? ['#ffd84a', '#7dff5a', '#ff8ac8'][gl] : '#ffd84a'; g.fillText(String(home), 128, 128); g.fillStyle = '#ff4040'; g.fillText(String(away), 384, 128);
      g.font = '900 44px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = t > LAST && t < BREAK && Math.floor(t * 4) % 2 ? '#ff3030' : '#7dff5a'; g.fillText(clk, 256, 212); }); }
  // ===== seyirciler =====
  fans.forEach((g, i) => { const r = Math.floor(i / 9), c = i % 9; pS(g, BBX - 10 + c * 2.5 + (hash(i) - .5) * .6, -10.3 - r * 1.4, 0); g.position.y = .54 + r * .8; const u = g.userData;
    if (t > DUNK && t < REF + 1) { const ex = (t > BREAK && t < BOARD) || t > CROWD ? 1.5 : 1; g.position.y += beat * .3 * ex * ((i % 2) ? 1 : .7); u.aL.rotation.x = -2.8 + (i % 2 ? beat : 0); u.aR.rotation.x = -2.8 + (i % 2 ? 0 : beat); u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); g.rotation.y = Math.sin(t * 3 + i) * .3; }
    else if (t > GAME && t < SCORE) { u.aL.rotation.x = u.aR.rotation.x = -2.6 * (i % 3 === 0 ? 1 : 0); }
    else if (t > FART && t < DUNK) { u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); u.aL.rotation.x = -.6; g.rotation.y = Math.sin(t * 2 + i) * .1; } });
  // ===== karakterler =====
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy'); let ballP = null;
  if (t < TALL) { const k = seg(t, 0, TALL - .3); stand(A, lerp(BBX - 7, BBX - 1.5, k), lerp(2.2, 1.4, k), Math.PI / 2); stand(J, lerp(BBX - 7.5, BBX - 1.8, k), lerp(.4, -.4, k), Math.PI / 2); if (k < 1) { A.walk(t, 8, .6); J.walk(t + .2, 8, .6); }
    J.armR.rotation.x = -.6; const hp = handPos(J, true); ballP = V3(hp.x + .1, .3 + (hp.y - .35) * Math.abs(Math.sin(t * 6)), hp.z + .15); }
  else if (t < GAME) { stand(A, BBX - 1.2, 1.0, Math.PI / 2); stand(J, BBX - 1.4, -.6, Math.PI / 2); A.face(t > 4.5 ? 'scared' : 'shock'); A.head.rotation.x = -.35; J.head.rotation.x = -.35;
    if (t > JL) { talk(J, 6.2, 9.3); J.head.rotation.x = -.1; J.armR.rotation.x = -1.5; J.armR.rotation.z = .3; A.head.rotation.y = -.5; } else J.face('shock');
    opp.forEach((g, i) => { pS(g, BBX + [2.4, 2.9, 2.4][i], [-1.4, .2, 1.8][i], -Math.PI / 2, 1.75); const u = g.userData; u.aL.rotation.z = -.2; u.aR.rotation.z = .2; if (t > JL) { u.aL.rotation.x = u.aR.rotation.x = -.3; } });
    const h0 = opp[1]; h0.userData.aR.rotation.x = -3.1; h0.updateMatrixWorld(true); ballP = h0.userData.aR.localToWorld(V3(0, -.62, 0)); }
  else if (t < SCORE) { stand(A, BBX - 6, 1.5, -Math.PI / 2); stand(J, BBX - 6.3, -.8, -Math.PI / 2); A.face('scared'); J.face('shock'); A.root.position.y = Math.abs(Math.sin(t * 9)) * .06;
    opp.forEach((g, i) => { pS(g, BBX - 10.7, [-.9, 0, .9][i], -Math.PI / 2, 1.75); });
    BTS.forEach((b, k) => { const g = opp[k % 3], u = g.userData; const e = t - (b - .3); if (e < 0 || e > .8) return; g.position.y = 1.0 * Math.sin(clamp(e / .7) * Math.PI); u.aR.rotation.x = u.aL.rotation.x = -3.0;
      if (e < .3) { g.updateMatrixWorld(true); ballP = u.aR.localToWorld(V3(0, -.62, 0)); } else if (e < .55) ballP = RIML.clone().add(V3(0, .35 - (e - .3) * 2, 0)); else ballP = RIML.clone().add(V3(0, -.15 - (e - .55) * 10, 0)); if (ballP.y < .25) ballP.y = .25; }); }
  else if (t < LAST) { A.root.visible = J.root.visible = false; }
  else { // son saniye ve sonrası
    if (t < CROWD) {
      if (t < JUMP) { stand(A, BBX + 7.3, 0, Math.PI / 2); stand(J, BBX + 4, 2.6, Math.PI / 2 + .9); const k = seg(t, 16.4, 17.2); if (k < 1) { J.armR.rotation.x = -1.6 * (1 - k); J.armL.rotation.x = -1.6 * (1 - k); ballP = handPos(J, true).lerp(handPos(A, true), k).add(V3(0, Math.sin(k * Math.PI) * 1.2, 0)); } else { A.armL.rotation.x = A.armR.rotation.x = -1.2; ballP = handPos(A, true).add(handPos(A, false)).multiplyScalar(.5).add(V3(.15, 0, 0)); } A.face(t > 17.2 ? 'shock' : 'happy'); }
      else if (t < ROCKET) { stand(A, BBX + 7.3, 0, Math.PI / 2); stand(J, BBX + 4, 2.6, Math.PI / 2 + .9); A.root.position.y = .35 * eo(seg(t, JUMP, JUMP + .45)) + (t > 19.2 ? Math.sin(t * 50) * .01 : 0); A.armR.rotation.x = -3.0; A.legL.rotation.x = -.4; A.legR.rotation.x = .2; ballP = handPos(A, true).add(V3(0, .2, 0)); A.face(t < FART ? (t > 19.3 ? 'scared' : 'happy') : (t < 21.2 ? 'shock' : 'sneaky')); J.face(t > FART ? 'shock' : 'scared'); }
      else if (t < DUNK) { let x, y; if (t < SKY) { x = 7.3; y = .35 + 16 * sm(seg(t, ROCKET, SKY + .2)); } else { const k = seg(t, SKY, DUNK); x = lerp(7.3, 12.0, sm(k)); y = lerp(16.3, 5.2, k) + 3 * Math.sin(Math.PI * k); }
        stand(A, BBX + x, 0, Math.PI / 2); A.root.position.y = y; A.armR.rotation.x = -3.0; A.armL.rotation.x = -1.0; A.legL.rotation.x = .3; A.legR.rotation.x = -.3; ballP = handPos(A, true).add(V3(0, .2, 0)); A.face(t < SKY ? 'shock' : 'angry');
        stand(J, BBX + 4, 2.6, Math.PI / 2 + .9); J.face('shock'); J.head.rotation.x = -.6; }
      else if (t < BREAK) { const k = sm(seg(t, DUNK, HANG)); stand(A, BBX + 12.0, 0, Math.PI / 2); A.root.position.y = lerp(5.2, .93, k); A.armR.rotation.x = -3.1; A.armL.rotation.x = t > HANG ? -3.1 : -1.0; A.face(t < HANG ? 'angry' : 'happy');
        if (t < 28.4) ballP = handPos(A, true).add(V3(0, .2, 0)); else { const e = t - 28.4; ballP = RIMR.clone().add(V3(0, .1 - e * 3.5, 0)); if (ballP.y < .25) { const e2 = e - (2.9 / 3.5); ballP.y = .25 + Math.abs(Math.sin(e2 * 6)) * .8 * Math.exp(-e2 * 1.5); ballP.x -= e2 * 1.2; } }
        if (t > HANG) { const sw = Math.sin((t - HANG) * 4) * .15; A.root.rotation.z = sw; hpR.rim.rotation.z = .25 * seg(t, HANG, BREAK); A.root.position.y -= .25 * seg(t, HANG, BREAK); A.legL.rotation.x = Math.sin(t * 6) * .5; A.legR.rotation.x = -Math.sin(t * 6) * .5; }
        stand(J, BBX + 6, 2.6, Math.PI / 2 + .3); J.face(t > HANG ? 'happy' : 'shock'); if (t > HANG) { J.armL.rotation.x = J.armR.rotation.x = -2.8; J.root.position.y = beat * .3; } }
      else { const k = seg(t, BREAK, BREAK + .4); stand(A, BBX + 12.0, 0, Math.PI / 2); A.root.position.y = Math.max(0, .68 * (1 - k * k)); A.armR.rotation.x = -3.1 * (1 - k) - .5; hpR.rim.position.set(-1.3 - .3 * k, 3.05 - 2.95 * k, .4 * k); hpR.rim.rotation.set(1.4 * k, 0, .25); A.face(k < 1 ? 'shock' : 'happy');
        stand(J, BBX + 6, 2.6, Math.PI / 2 + .3); J.face('shock'); }
      // rakipler (son saniye)
      opp.forEach((g, i) => { pS(g, BBX + [9.4, 8.2, 8.4][i], [0, -1.6, 1.8][i], -Math.PI / 2, 1.75); const u = g.userData; u.aL.rotation.x = u.aR.rotation.x = -3.0;
        if (t > FART) { const kb = eo(seg(t, FART + .05, FART + .5)); const d = V3(g.position.x - (BBX + 7.3), 0, g.position.z).normalize(); g.position.addScaledVector(d, 3.5 * kb); g.rotation.x = -1.45 * kb; g.position.y = .1 * kb; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); } }); }
    else if (t < REF) { stand(A, BBX + .6, 2.2, .3); stand(J, BBX + 2.0, 2.3, -.3); A.root.position.y = beat * .45; J.root.position.y = (1 - beat) * .3; A.armL.rotation.x = A.armR.rotation.x = -2.8; J.armL.rotation.x = J.armR.rotation.x = -2.8; A.face('happy'); J.face('happy'); }
    else { stand(A, BBX + 7.2, 0, .25); stand(J, BBX + 6.0, .5, .55); A.face('sneaky'); J.face('relaxed');
      if (t > JSAY) { talk(J, 41.8, 45.3); J.armR.rotation.x = -1.5; J.armR.rotation.z = .35; A.face('happy'); }
      if (t > ASH) { shades.visible = true; A.armR.rotation.x = -2.7; } }
  }
  if (ballP && t < CROWD) { bal.visible = true; bal.position.copy(ballP); bal.rotation.set(t * 5, t * 3, 0); }
  // ===== osuruk + roket =====
  if (t > FART && t < ROCKET + .3) { const src = held(A, 0, .5, -.2); const ee = t - FART; fC.forEach((m, j) => { if (j > 30) return; const q = (ee * .9 + hash(j)) % 1; const a = hash(j * 3) * Math.PI * 2; m.visible = true; m.position.copy(src).add(V3(Math.cos(a) * q * 2.2, -q * .3, Math.sin(a) * q * 2.2)); m.scale.setScalar(.12 + q * .45); m.material.opacity = .6 * (1 - q); });
    if (ee < .9) rings.forEach((r, i) => { const q = ee / .9 + i * .1; if (q > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.set(src.x, .15, src.z); r.scale.setScalar(.5 + q * 5); r.material.opacity = .8 * (1 - q); }); }
  if (t > ROCKET - .2 && t < DUNK) { A.root.updateMatrixWorld(true); flmB.forEach((m, i) => { const q = (t * 4 + hash(i)) % 1; m.visible = true; m.position.copy(held(A, (hash(i * 3) - .5) * .4, .55 - q * 1.8, -.15 + (hash(i * 5) - .5) * .3)); m.quaternion.copy(A.root.quaternion); m.rotation.x += Math.PI; m.scale.setScalar((1 - q) * 1.4 + .2); m.material.opacity = 1 - q; });
    fC.forEach((m, j) => { if (j < 31) return; const q = (t * 1.2 + hash(j)) % 1; m.visible = true; const p = A.root.position; m.position.set(p.x - (t > SKY ? q * 3 : 0) + (hash(j * 3) - .5) * q, p.y - q * 5, p.z + (hash(j * 7) - .5) * q); m.scale.setScalar(.2 + q * .6); m.material.opacity = .5 * (1 - q); }); }
  // pota kırılması
  if (t > BREAK && t < BREAK + 2.5) { const e = t - BREAK; const c0 = B3(12.9, 3.75, 0); dbr.forEach((m, i) => { m.visible = true; const a = hash(i) * Math.PI * 2, v = 2 + hash(i * 3) * 4; m.position.set(c0.x - Math.abs(Math.cos(a)) * v * e * .6, Math.max(.05, c0.y + Math.sin(a) * v * e * .6 + 2 * e - 6 * e * e), c0.z + (hash(i * 7) - .5) * v * e); m.rotation.set(e * 8 * hash(i), e * 6, e * 5); });
    if (e < .4) shk = Math.max(shk, .1 * (1 - e / .4)); }
  if (t > DUNK && t < DUNK + .3) shk = Math.max(shk, .06);
  // skor kıvılcımı
  if (t > 33.58 && t < 35.2) sprk.forEach((s, i) => { const q = (t * 2 + hash(i)) % 1; s.visible = true; s.position.set(BBX + (hash(i * 3) - .5) * 7, 7.4 + (hash(i * 5) - .5) * 3.3 + q * .5, -15.6); s.scale.setScalar(.5 * (1 - q) + .1); });
  // konfeti
  if (t > CROWD - .5 && t < REF || t > ASH) { const cx = t > ASH ? BBX + 7 : BBX + 1; cnf.forEach((m, i) => { const q = (t * .35 + hash(i)) % 1; m.visible = true; m.position.set(cx + (hash(i * 3) - .5) * 14, 9 - q * 9, (hash(i * 7) - .5) * 10 + 2); m.rotation.set(t * 4 + i, t * 3 + i * 2, 0); }); }
  // ===== hakem =====
  if (t > REF) { U.root.visible = true; const k = seg(t, REF, REF + .7); stand(U, lerp(BBX + 11, BBX + 8.6, k), lerp(3, .7, k), k < 1 ? -2.2 : -1.0); if (k < 1) U.walk(t, 10, .6);
    U.face('angry'); if (t < 39.8) { U.armR.rotation.x = -2.2; U.armR.rotation.z = .5; dud.visible = true; const hp = U.headPos(); dud.position.copy(hp).add(V3(Math.sin(U.root.rotation.y) * .32, -.48, Math.cos(U.root.rotation.y) * .32)); dud.rotation.y = U.root.rotation.y; }
    else { talk(U, 40.0, 41.2, 'angry'); U.armL.rotation.x = U.armR.rotation.x = -.3; U.armL.rotation.z = .7; U.armR.rotation.z = -.7; }
    if (t > ASH) U.face('shock'); }
  // ===== kamera =====
  if (t < TALL) { cam.copy(B3(-5, 2.4, 11)); look.copy(B3(-3, 1.4, 0)); fov = 56; }
  else if (t < JL) { cam.copy(B3(-3.2, .7, 3.4)); look.copy(B3(3.5, 2.6, 0)); fov = 62; }
  else if (t < GAME) { const h = J.headPos(); cam.set(h.x + 1.5, h.y - .1, h.z + .55); look.set(h.x, h.y - .3, h.z); fov = 50; }
  else if (t < SCORE) { cam.copy(B3(-4.5, 2.6, 8)); look.copy(B3(-10.5, 2.4, 0)); fov = 58; }
  else if (t < LAST || (t > BOARD && t < CROWD)) { cam.copy(B3(0, 6.2, -7.5)); look.copy(B3(0, 7.2, -16)); fov = 55; }
  else if (t < JUMP) { cam.copy(B3(5.2, 2.2, 8.5)); look.copy(B3(7.6, 1.6, 0)); fov = 56; }
  else if (t < ROCKET) { const p = A.root.position; cam.set(p.x - .6, 1.5, p.z + 4.2); look.set(p.x + .3, 1.2, p.z); fov = 54; }
  else if (t < SKY) { cam.copy(B3(4, .8, 10)); look.copy(A.root.position).add(V3(0, 1, 0)); fov = 64; }
  else if (t < DUNK) { const p = A.root.position; cam.set(p.x - 3.5, p.y + 1.2, p.z + 5.5); look.set(p.x, p.y + .9, p.z); fov = 60; }
  else if (t < BREAK) { cam.copy(B3(8.8, 2.8, 5.2)); look.copy(B3(12.1, 3.4, 0)); fov = 62; }
  else if (t < BOARD) { cam.copy(B3(6.5, 2.4, 8.5)); look.copy(B3(11.8, 2.2, 0)); fov = 58; }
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
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>BASKETBOL 🏀🔥'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#ff9f1a'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'BASKETBOLDA OSURAN<br>ARKADAŞINA GÖNDER 🏀💨'); setHTML(el.small, 'skor: 100-10 · pota: emekli · abdullah: efsane'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ffd84a'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > DUNK && t < DUNK + .2) { fl = Math.max(fl, .45); fcol = '#ffd08a'; }
  if (t > BREAK && t < BREAK + .2) { fl = Math.max(fl, .5); fcol = '#fff'; }
  if (t > 33.58 && t < 33.75) { fl = Math.max(fl, .4); fcol = '#fff3a0'; }
  if (t > ROCKET && t < ROCKET + .2) { fl = Math.max(fl, .35); fcol = '#c8ffb0'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
