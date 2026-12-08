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
// ===== SINIF =====
const CRX = GX + 6000;
const clsG = new THREE.Group(); clsG.position.set(CRX, 0, 0); scene.add(hid(clsG));
const wdT = pixTex(16, 16, (g, w, h) => { noisy(g, w, h, [176, 128, 82], 14); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 7, 16, 1); g.fillRect(0, 15, 16, 1); }); wdT.wrapS = wdT.wrapT = THREE.RepeatWrapping; wdT.repeat.set(14, 12);
const wlT = pixTex(16, 16, (g, w, h) => noisy(g, w, h, [236, 226, 196], 8)); wlT.wrapS = wlT.wrapT = THREE.RepeatWrapping; wlT.repeat.set(8, 3);
const boardC = kCan(512, 200);
{ const WM = L(wlT); block(clsG, L(wdT), 14.4, .2, 12.4, 0, -.1, 0); block(clsG, WM, 14.4, 4.4, .2, 0, 2.2, -6.1); block(clsG, WM, .2, 4.4, 12.4, -7.1, 2.2, 0);
  block(clsG, WM, .2, 4.4, 8.3, 7.1, 2.2, -2.05); block(clsG, WM, .2, 4.4, 2.0, 7.1, 2.2, 5.2); block(clsG, WM, .2, 1.4, 2.1, 7.1, 3.7, 3.15); block(clsG, C('#8b5a2b'), .26, .12, 2.2, 7.1, 3.0, 3.15);
  block(clsG, C('#c9b48a'), 14.4, .35, .25, 0, .17, -5.95); // süpürgelik
  block(clsG, C('#5a3a1a'), 6.6, 2.7, .1, 0, 2.3, -5.98); block(clsG, new THREE.MeshBasicMaterial({ map: boardC.t }), 6.2, 2.4, .1, 0, 2.3, -5.92); block(clsG, C('#8b5a2b'), 6.6, .1, .3, 0, .95, -5.85);
  [-4.5, 0, 4.5].forEach(z => block(clsG, new THREE.MeshBasicMaterial({ color: '#bfe6ff' }), .05, 1.8, 2.0, -6.98, 2.4, z));
  block(clsG, C('#7a4a22'), 2.4, .1, 1.1, 2.6, .85, -3.9); block(clsG, C('#7a4a22'), 2.4, .8, .08, 2.6, .45, -4.4);
  const clk = new THREE.Mesh(new THREE.CylinderGeometry(.4, .4, .06, 20), C('#ffffff')); clk.rotation.x = Math.PI / 2; clk.position.set(-4.5, 3.7, -5.98); clsG.add(clk); block(clsG, C('#111'), .04, .3, .02, -4.5, 3.8, -5.93);
  const fl2 = pixTex(256, 64, g => { g.fillStyle = '#e74c3c'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#fff'; g.font = '900 34px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SESSİZ OL! 🤫', 128, 34); }, true); plane(clsG, new THREE.MeshBasicMaterial({ map: fl2 }), 1.8, .45, 4.5, 3.8, -5.98);
  for (let c = -1; c <= 1; c++) for (let r = 0; r < 3; r++) { const x = c * 3.2, z = -2.2 + r * 2.2, DM = C('#c8925a'); block(clsG, DM, 1.9, .08, .75, x, .78, z); block(clsG, C('#a8723a'), 1.9, .6, .05, x, .45, z - .36); block(clsG, C('#555'), .06, .75, .06, x - .9, .37, z + .3); block(clsG, C('#555'), .06, .75, .06, x + .9, .37, z + .3);
    [-.55, .55].forEach(sx => { block(clsG, C('#2e86de'), .45, .06, .45, x + sx, .48, z + .7); block(clsG, C('#2e86de'), .45, .5, .05, x + sx, .75, z + .93); block(clsG, C('#555'), .05, .45, .05, x + sx, .23, z + .7); }); } }
// hoca tebeşir, zil, sinek
const chalk = hid(block(scene, C('#ffffff'), .05, .05, .16, 0, 0, 0));
const zil = new THREE.Group(); scene.add(hid(zil)); { const d = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), C('#d63a3a')); d.rotation.x = -Math.PI / 2; zil.add(d); block(zil, C('#888'), .1, .1, .1, 0, 0, .05); }
const snk = new THREE.Group(); scene.add(hid(snk)); block(snk, C('#111'), .07, .06, .1, 0, 0, 0); const snW = [block(snk, bM('#dfefff'), .1, .01, .06, -.07, .03, 0), block(snk, bM('#dfefff'), .1, .01, .06, .07, .03, 0)]; snW.forEach(m => m.material.opacity = .7);
// öğrenciler
const ppl = []; const PC = ['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71', '#ff8ac8', '#e67e22', '#1abc9c'], PS = ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'];
const SEATZ = []; for (let c = -1; c <= 1; c++) for (let r = 0; r < 3; r++) [-.55, .55].forEach(sx => { if (c === 0 && r === 1) return; SEATZ.push([CRX + c * 3.2 + sx, -2.2 + r * 2.2 + .7]); });
for (let i = 0; i < 14; i++) { const g = new THREE.Group(); scene.add(hid(g)); const sh = C(PC[i % 8]);
  block(g, C('#2c3e50'), .44, .5, .26, 0, .25, 0); block(g, sh, .5, .6, .3, 0, .8, 0); block(g, C(PS[i % 4]), .42, .42, .42, 0, 1.32, 0); block(g, C(['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i % 4]), .44, .12, .44, 0, 1.54, 0); block(g, C('#111'), .06, .06, .02, -.1, 1.36, .22); block(g, C('#111'), .06, .06, .02, .1, 1.36, .22);
  const mo = block(g, C('#5a1a1a'), .14, .04, .02, 0, 1.22, .22);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, sh, .16, .55, .16, 0, -.25, 0); block(aR, sh, .16, .55, .16, 0, -.25, 0); g.userData = { aL, aR, mo, ms: mo.scale.clone() }; ppl.push(g); }
// efekt havuzları
const puf = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), bM('#ffffff')); scene.add(m); puf.push(hid(m)); }
const swd = []; for (let i = 0; i < 10; i++) swd.push(hid(block(scene, new THREE.MeshBasicMaterial({ color: '#7fd0ff' }), .07, .11, .07, 0, 0, 0)));
const sparkS = []; for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#ffe08a' })); scene.add(s); sparkS.push(hid(s)); }
CAPS_PLACEHOLDER
const BOARD = 3.32, QUIET = 5.94, WHIS = 9.86, ASAY = 13.5, GURL = 16.26, SNEAK = 17.34, FART = 20.53, FREEZE = 22.78, TURN = 25.0, KIM = 27.02, POINT = 28.34, JSAY1 = 30.86, SMELL = 33.9, FAINT = 35.72, CHALK = 36.6, BELL = 38.44, RUN = 39.6, JSAY = 42.46, ASH = 45.0, ENDC = 47.0;
const STAMPS2 = [[8.1, 'VIZZZ 🪰', '#ffffff'], [GURL, 'GURUUUL 😰', '#ffd84a'], [FART + .3, 'OSSSSSS 💨', '#9ccf5a'], [FREEZE + .3, '😶😶😶', '#ffffff'], [34.8, '🤢', '#9ccf5a'], [36.0, 'BAYILDI 😵', '#ffd84a'], [39.05, 'DIRRRRIN 🔔', '#ff6b6b']];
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
  const HC = hoca; const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const closeB = c => { const h = c.headPos(); cam.set(h.x + .2, h.y - .05, h.z - 1.6); look.set(h.x, h.y - .3, h.z); fov = 50; };
  const closeF = c => { const h = c.headPos(); cam.set(h.x + .2, h.y - .05, h.z + 1.6); look.set(h.x, h.y - .3, h.z); fov = 50; };
  clsG.visible = true; A.root.visible = J.root.visible = HC.root.visible = true; zil.visible = true;
  lights('#cfe6ff', null, .95, .8, V3(CRX + 3, 10, 6), V3(CRX, 0, 0));
  const frz = t > FREEZE && t < TURN; if (frz) filt = 'saturate(.15) contrast(1.15)';
  // tahta
  const wr = seg(t, BOARD + .2, 5.6); const Q = 'MATEMATİK', Q2 = '37 × 48 = ?';
  boardC.draw('b' + Math.floor(wr * 20) + (t > FAINT ? 'f' : ''), (g, W, Hh) => { g.fillStyle = '#1f4a34'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#f4f4f4'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 30px "DejaVu Sans",sans-serif'; g.fillText(Q, W / 2, 36); g.font = '900 64px "DejaVu Sans",sans-serif'; const n = Math.floor(Q2.length * wr); g.fillText(Q2.slice(0, n), W / 2, 112); if (t > FAINT) { g.strokeStyle = '#f4f4f4'; g.lineWidth = 4; g.beginPath(); g.moveTo(W * .3, 160); g.lineTo(W * .45, 185); g.lineTo(W * .7, 150); g.stroke(); } });
  // zil
  zil.position.set(CRX + 6.95, 3.4, -2); zil.rotation.set(0, -Math.PI / 2, t > 38.9 && t < 40.6 ? Math.sin(t * 60) * .25 : 0);
  // sinek
  if (t > QUIET - .3 && t < WHIS) { snk.visible = true; const u = t * 1.3; snk.position.set(CRX + Math.sin(u * 1.7) * 2.2, 1.9 + Math.sin(u * 3.1) * .4, -2.6 + Math.cos(u * 1.3) * 1.8); snk.rotation.y = u * 2; snW[0].rotation.z = Math.sin(t * 90) * .8; snW[1].rotation.z = -snW[0].rotation.z; }
  // ===== hoca =====
  HC.face('relaxed'); let hx = CRX - 1.2, hz = -5.1;
  stand(HC, hx, hz, Math.PI); HC.root.scale.setScalar(1.13);
  if (t < TURN) { if (t > BOARD && t < 5.8) { HC.armR.rotation.x = -2.3 + Math.sin(t * 14) * .15; HC.armR.rotation.z = Math.sin(t * 7) * .3; } else { HC.armR.rotation.x = -1.0; } if (t > FART && t < FREEZE) HC.head.rotation.y = .2; }
  else if (t < FAINT) { const k = seg(t, TURN + .2, 26.6); HC.root.rotation.y = Math.PI * (1 - k); HC.face(k < 1 ? 'relaxed' : 'angry'); if (t > KIM && t < 27.9) talk(HC, KIM, 27.9, 'angry'); HC.armR.rotation.x = -1.0; if (t > SMELL + .8) { HC.face('shock'); HC.armL.rotation.x = HC.armR.rotation.x = -2.3; HC.armL.rotation.z = .5; HC.armR.rotation.z = -.5; HC.root.rotation.z = Math.sin(t * 6) * .08; } }
  else { HC.root.rotation.y = 0; const k = eo(seg(t, FAINT, FAINT + .6)); HC.root.rotation.z = 1.45 * k; HC.root.position.y = .2 * k; HC.face('shock'); HC.armL.rotation.x = HC.armR.rotation.x = -2.8 * k; if (t > FAINT + .5) { HC.face('happy'); sparkS.forEach((s, i) => { const hp = HC.headPos(); const a = t * 4 + i * 1.05; s.visible = true; s.position.set(hp.x + Math.cos(a) * .6, hp.y + .5, hp.z + Math.sin(a) * .6); s.scale.setScalar(.28); }); } }
  // tebeşir
  chalk.visible = true; if (t < FAINT + .1) { chalk.position.copy(handPos(HC, true)); chalk.rotation.set(0, 0, 0); } else { const e = t - FAINT - .1; const p0 = V3(hx, 1.6, hz + .3); const y = Math.max(.03, p0.y + 7 * e - 6 * e * e); chalk.position.set(p0.x + e * 1.2, y, p0.z + e * 2.0); chalk.rotation.set(e * 12, e * 9, 0); if (y <= .03) { chalk.position.set(p0.x + 1.55, .03, p0.z + 2.6); chalk.rotation.set(0, .5, 0); } }
  // ===== A & J =====
  const SAX = CRX - .55, SJX = CRX + .55, SZ = .7;
  A.face('happy'); J.face('relaxed');
  if (t < BELL) { stand(A, SAX, SZ, Math.PI); stand(J, SJX, SZ, Math.PI); A.sit(); J.sit(); J.armL.rotation.x = J.armR.rotation.x = -.9; A.armL.rotation.x = A.armR.rotation.x = -.9;
    if (t < WHIS) { A.face('relaxed'); if (t > QUIET && t < WHIS) { A.head.rotation.y = Math.sin(t * 1.3 * 1.7) * .5; J.head.rotation.y = Math.sin(t * 1.3 * 1.7 + .3) * .5; } }
    else if (t < ASAY) { J.root.rotation.y = Math.PI + .5; talk(J, 11.2, 13.0, 'sneaky'); A.head.rotation.y = -.4; A.face('relaxed'); }
    else if (t < SNEAK) { A.root.rotation.y = Math.PI - .4; talk(A, 14.7, 16.0, 'relaxed'); if (t > GURL) { A.face('scared'); A.armL.rotation.x = A.armR.rotation.x = -.5; A.armL.rotation.z = -.3; A.armR.rotation.z = .3; A.root.position.x += Math.sin(t * 40) * .02; } J.root.rotation.y = Math.PI + .4; }
    else if (t < FART) { A.face('sneaky'); A.root.rotation.z = .18 * seg(t, SNEAK, 18.2); A.head.rotation.y = Math.sin(t * 2.5) * .35; swd.forEach((m, i) => { if (i > 3) return; const h = A.headPos(); const ph = (t * 1.3 + hash(i)) % 1; m.visible = true; m.position.set(h.x + (hash(i * 3) - .5) * .5, h.y + .2 - ph * 1.0, h.z - .3); }); }
    else if (t < POINT) { A.face(t < FREEZE ? 'shock' : 'sneaky'); J.face('shock'); if (t > TURN) { A.face('scared'); A.head.rotation.y = 0; } }
    else if (t < SMELL) { A.root.rotation.y = Math.PI / 2 + .3; A.face('sneaky'); A.armR.rotation.x = -1.6; A.armL.rotation.x = -.6; J.root.rotation.y = Math.PI - .2; J.face(t < JSAY1 ? 'shock' : 'angry'); if (t > 32.1) { talk(J, 32.1, 33.4, 'angry'); J.armL.rotation.x = J.armR.rotation.x = -1.7; J.armL.rotation.z = Math.sin(t * 14) * .5; J.armR.rotation.z = -Math.sin(t * 14) * .5; } else { J.armR.rotation.x = -1.4; J.armR.rotation.z = -.6; } }
    else { A.face('sneaky'); J.face('shock'); if (t > FAINT) { A.face('shock'); J.face('shock'); } } }
  else if (t < JSAY) { const k = seg(t, RUN + .1, RUN + 1.3), k2 = seg(t, RUN + 1.3, RUN + 2.0); [[A, SAX, 0], [J, SJX, .15]].forEach(([c, sx, d]) => { const kk = seg(t, RUN + .1 + d, RUN + 1.3 + d); stand(c, lerp(sx, CRX + 5.6, kk), lerp(SZ, 3.2, kk) , kk > 0 && kk < 1 ? Math.atan2(CRX + 5.6 - sx, 3.2 - SZ) : Math.PI); if (t < RUN) { c.sit(); c.face('shock'); c.head.rotation.y = .6; } else { c.walk(t + d, 13, .8); c.face('scared'); c.armL.rotation.x = c.armR.rotation.x = -2.6; } if (kk >= 1) { const ko = seg(t, RUN + 1.3 + d, RUN + 1.9 + d); c.root.position.x = lerp(CRX + 5.6, CRX + 9, ko); c.root.rotation.y = Math.PI / 2; c.root.visible = ko < 1; } }); }
  else { stand(J, CRX + 4.4, 4.4, .2); stand(A, CRX + 5.6, 4.5, -.2); talk(J, 43.7, 46.6); J.armR.rotation.x = -1.6; J.armR.rotation.z = .4; A.face('happy'); if (t > ASH) { shades.visible = true; A.armR.rotation.x = -1.7; A.armR.rotation.z = .3; } }
  // ===== öğrenciler =====
  ppl.forEach((g, i) => { const [sx, sz] = SEATZ[i]; const u = g.userData; g.visible = true; g.rotation.set(0, Math.PI, 0); g.position.set(sx, -.32 + Math.sin(t * 2 + i) * .01, sz); u.aL.rotation.set(-.9, 0, 0); u.aR.rotation.set(-.9, 0, 0); u.mo.scale.copy(u.ms);
    const face = () => { g.rotation.y = Math.atan2(SAX - sx, SZ - sz); };
    if (t > FART && t < TURN) { face(); u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); if (t < FREEZE) { u.aL.rotation.x = u.aR.rotation.x = -2.2; } else { u.aL.rotation.x = u.aR.rotation.x = -2.2; } }
    if (t > TURN && t < POINT) { g.rotation.y = Math.PI; u.aL.rotation.x = u.aR.rotation.x = -.3; }
    if (t > POINT && t < BELL) { g.rotation.y = Math.atan2(SJX - sx, SZ - sz); if (t > SMELL + .3) { const k2 = seg(t, SMELL + .3 + hash(i) * .5, SMELL + .6 + hash(i) * .5); u.aL.rotation.x = u.aR.rotation.x = -2.5 * k2; u.aL.rotation.z = -.55 * k2; u.aR.rotation.z = .55 * k2; } }
    if (t > BELL && t < RUN) { g.rotation.y = Math.PI; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); u.aL.rotation.x = u.aR.rotation.x = -2.8; }
    if (t > RUN) { const d = .1 + hash(i * 7) * 1.0, kk = seg(t, RUN + d, RUN + d + 1.2), ko = seg(t, RUN + d + 1.2, RUN + d + 1.8); const p = kk < 1 ? V3(lerp(sx, CRX + 5.6, kk), Math.abs(Math.sin(t * 13 + i)) * .12, lerp(sz, 3.2 + (hash(i) - .5) * .8, kk)) : V3(lerp(CRX + 5.6, CRX + 9, ko), Math.abs(Math.sin(t * 13 + i)) * .12, 3.2 + (hash(i) - .5) * .8); g.position.copy(p); g.rotation.y = kk < 1 ? Math.atan2(CRX + 5.6 - sx, 3.2 - sz) : Math.PI / 2; u.aL.rotation.x = -2.8; u.aR.rotation.x = -2.8; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); g.visible = ko < 1 && t < JSAY; if (t > JSAY) g.visible = false; } });
  // osuruk
  if (t > FART && t < SMELL + 2.2) { const src = V3(SAX, .55, SZ + .25); const ee = t - FART; const tr = t > SMELL ? seg(t, SMELL, SMELL + .9) : 0; const hp = HC.headPos();
    fC.forEach((m, j) => { if (j > 44) return; const ph = (ee * .6 + hash(j)) % 1; const a = hash(j * 3) * Math.PI * 2; m.visible = true; const base = V3().lerpVectors(src, hp, tr * (.4 + .6 * hash(j * 11))); m.position.copy(base).add(V3(Math.cos(a) * ph * 1.6, .15 + hash(j * 5) * ph * 1.4, Math.sin(a) * ph * 1.2)); m.scale.setScalar(.15 + ph * .5); m.material.opacity = (t < FREEZE + .5 ? .65 : .4) * (1 - ph) * (1 - seg(t, SMELL + 1.4, SMELL + 2.2)); });
    if (ee < 1.3) rings.forEach((r, i) => { const q2 = ee * .9 + i * .12; if (q2 > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.3 + q2 * 2.5); r.material.opacity = .8 * (1 - q2); }); if (ee < .6) shk = Math.max(shk, .05); }
  // kamera
  if (t < BOARD) { cam.set(CRX + 3.5 - t * .3, 3.2, 7.2); look.set(CRX - .5, 1.4, -2); fov = 56; }
  else if (t < QUIET) { cam.set(CRX + .6, 2.4, -2.0); look.set(CRX - .4, 2.2, -6); fov = 56; }
  else if (t < WHIS) { cam.set(CRX, 2.5, -4.6); look.set(CRX, 1.0, 1.0); fov = 58; }
  else if (t < ASAY) closeB(J);
  else if (t < SNEAK) closeB(A);
  else if (t < FART) { const h = A.headPos(); const k = seg(t, SNEAK, FART); cam.set(h.x + .1, h.y - .1, h.z - 2.8 + 1.4 * k); look.set(h.x, h.y - .4, h.z); fov = 50; }
  else if (t < FREEZE) { cam.set(CRX, 2.1, -3.2); look.set(CRX, 1.0, 1.0); fov = 58; }
  else if (t < TURN) { const k = seg(t, FREEZE, TURN); cam.set(CRX - 3 + 6 * k, 2.0, -3.4); look.set(CRX, 1.0, .8); fov = 56; }
  else if (t < KIM) { cam.set(CRX - .2, 2.1, 3.6); look.set(CRX - .9, 2.0, -5); fov = 56; }
  else if (t < POINT) closeF(HC);
  else if (t < JSAY1) { cam.set(CRX, 1.8, -2.0); look.set(CRX, 1.2, .8); fov = 54; }
  else if (t < SMELL) closeB(J);
  else if (t < FAINT) { cam.set(CRX + 5.5, 2.5, -1.2); look.set(CRX - .5, 1.6, -2.4); fov = 58; }
  else if (t < BELL) { cam.set(CRX + 1.2, 1.9, -1.4); look.set(CRX - 1.0, .9, -4.8); fov = 56; }
  else if (t < JSAY) { cam.set(CRX - 5.5, 3.4, -4.6); look.set(CRX + 1.5, 1.0, 1.5); fov = 58; }
  else if (t < ASH) closeF(J);
  else closeF(A);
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
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>MATEMATİK DERSİNDE 📚'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#ffd84a'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'DERSTE OSURAN<br>ARKADAŞINA GÖNDER 📚💨'); setHTML(el.small, 'hoca: bayıldı · soru: çözülmedi · yangın alarmı: abdullah'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ffd84a'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > FAINT + .5 && t < FAINT + .65) { fl = Math.max(fl, .3); fcol = '#fff'; }
  if (t > 39.0 && t < 39.15) { fl = Math.max(fl, .3); fcol = '#ff6b6b'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
