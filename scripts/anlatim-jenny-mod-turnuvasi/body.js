const GX = 24000;
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const jen = (g, W, H, f, sz) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = f % 2 ? '#ff5fb0' : '#ff7cc0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(hash(i + f * 31) * W, hash(i * 7 + f) * H, W / 26, W / 26); } g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = sz / 6; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.strokeText('JENNY MOD', W / 2, H / 2); g.fillText('JENNY MOD', W / 2, H / 2); };
const txtS = (g, W, H, bg, lines, col = '#fff') => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; const n = lines.length; lines.forEach(([s, sz], i) => { g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; while (sz > 8 && g.measureText(s).width > W * .92) { sz -= 2; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; } g.lineWidth = sz / 7; g.strokeStyle = 'rgba(0,0,0,.6)'; g.strokeText(s, W / 2, H * (i + .5) / n); g.fillStyle = col; g.fillText(s, W / 2, H * (i + .5) / n); }); };
// ===== KARAKTERLER =====
const jonny = makeChar({ skin: '#f2cba8', hair: '#e8c34a', shirt: '#2f5d9e', sleeve: '#f2cba8', pants: '#2f5d9e', shoe: '#5a3a20', eye: '#2a6bd0', bangs: true }); all.push(jonny);
{ block(jonny.head, C('#d63a3a'), .54, .14, .54, 0, .55, 0); block(jonny.head, C('#d63a3a'), .44, .04, .26, 0, .5, -.36); block(jonny.body, C('#1f3f70'), .52, .04, .27, 0, 1.25, 0); }
const robs = [0, 1].map(i => { const r = makeChar({ skin: '#a9b3bf', hair: '#7d8794', shirt: '#7a8490', sleeve: '#8a94a0', pants: '#5a6470', shoe: '#333333', eye: '#ff2020', bald: true }); all.push(r);
  block(r.head, C('#555'), .05, .3, .05, 0, .65, 0); r.bulb = block(r.head, new THREE.MeshBasicMaterial({ color: '#ff2020' }), .1, .1, .1, 0, .82, 0); block(r.body, C('#3a3f48'), .3, .22, .02, 0, 1.1, .14); r.led = block(r.body, new THREE.MeshBasicMaterial({ color: '#30ff60' }), .06, .06, .02, -.07, 1.12, .155); block(r.body, new THREE.MeshBasicMaterial({ color: '#ffd84a' }), .06, .06, .02, .07, 1.12, .155); return r; });
// ===== ARENA =====
const ar = new THREE.Group(); ar.position.x = GX; scene.add(hid(ar));
const bigScr = kCan(640, 288); const lapC = [0, 1, 2, 3].map(() => kCan(128, 80));
const flT = pixTex(16, 16, (g, w, h) => noisy(g, w, h, [40, 26, 60], 10)); flT.wrapS = flT.wrapT = THREE.RepeatWrapping; flT.repeat.set(20, 20);
const lapS = [];
{ block(ar, L(flT), 40, .2, 40, 0, -.1, 4); block(ar, C('#2a1f3d'), 40, 12, .3, 0, 6, -4.2); block(ar, C('#24183a'), .3, 12, 30, -14, 6, 6); block(ar, C('#24183a'), .3, 12, 30, 14, 6, 6);
  block(ar, C('#3b2a5a'), 14, .5, 6, 0, .25, 0); block(ar, new THREE.MeshBasicMaterial({ color: '#ff4fa8' }), 14.02, .06, .06, 0, .5, 3.0); block(ar, new THREE.MeshBasicMaterial({ color: '#4fc3ff' }), 14.02, .06, .06, 0, .1, 3.0);
  block(ar, C('#111'), 10.4, 4.9, .1, 0, 3.6, -3.98); plane(ar, new THREE.MeshBasicMaterial({ map: bigScr.t }), 10, 4.5, 0, 3.6, -3.92);
  [-1, 1].forEach(s => { block(ar, C('#1a1a24'), 2.8, .9, .9, s * 2.6, .95, .25); block(ar, new THREE.MeshBasicMaterial({ color: s < 0 ? '#4fc3ff' : '#ff3b3b' }), 2.82, .06, .92, s * 2.6, 1.37, .25);
    [-.6, .6].forEach((dx, j) => { const k = (s < 0 ? 0 : 2) + j; block(ar, C('#333'), .55, .03, .38, s * 2.6 + dx, 1.42, .3); const lid = new THREE.Group(); lid.position.set(s * 2.6 + dx, 1.43, .12); lid.rotation.x = .25; ar.add(lid); block(lid, C('#cfcfd6'), .55, .36, .02, 0, .18, .012); const sc = plane(lid, new THREE.MeshBasicMaterial({ map: lapC[k].t }), .5, .31, 0, .18, -.001, Math.PI); lapS.push(sc);
      block(ar, C('#222'), .5, .08, .5, s * 2.6 + dx, .9, -.75); block(ar, C('#222'), .5, .7, .08, s * 2.6 + dx, 1.25, -1.0); }); });
  const ped = block(ar, C('#d9b13a'), .6, .9, .6, -5.4, .95, 2.2);
  for (let i = 0; i < 4; i++) { const tr = new THREE.Mesh(new THREE.CylinderGeometry(.25, .5, .6, 12), C('#222')); tr.position.set(-6 + i * 4, 11.7, 2); ar.add(tr); } }
const beams = []; for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.25, 1.6, 11, 16, 1, true), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ff4fa8' : '#4fc3ff', transparent: true, opacity: .1, depthWrite: false, side: THREE.DoubleSide })); scene.add(m); beams.push(hid(m)); }
const pkL = new THREE.PointLight('#ff4fa8', 0, 22, 1.2); scene.add(pkL); const blL = new THREE.PointLight('#4fc3ff', 0, 22, 1.2); scene.add(blL); const scL = new THREE.PointLight('#ff7cc0', 0, 12, 1.2); scene.add(scL);
// kupa
const cupG = new THREE.Group(); scene.add(hid(cupG)); const GOLD = new THREE.MeshLambertMaterial({ color: '#ffd23a', emissive: '#5a3a00' });
{ const b = new THREE.Mesh(new THREE.CylinderGeometry(.3, .14, .4, 16), GOLD); b.position.y = .55; cupG.add(b); const s = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .2, 8), GOLD); s.position.y = .25; cupG.add(s); block(cupG, GOLD, .3, .12, .3, 0, .1, 0); block(cupG, C('#5a3a1a'), .36, .06, .36, 0, .02, 0);
  [-1, 1].forEach(sg => { const h = new THREE.Mesh(new THREE.TorusGeometry(.12, .03, 6, 12), GOLD); h.position.set(sg * .32, .6, 0); cupG.add(h); }); }
const kofP = new THREE.Group(); scene.add(hid(kofP)); for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.3, .27, .04, 16), C('#f4f4f4')); p.position.y = i * .14; kofP.add(p); for (let j = 0; j < 4; j++) block(kofP, C('#8a2f1f'), .16, .07, .08, -.12 + j * .08, i * .14 + .05, (hash(i * 4 + j) - .5) * .2); }
// seyirci
const fans = []; const FCOL = ['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71', '#ff8ac8', '#e67e22', '#ecf0f1'], SKN = ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'];
for (let r = 0; r < 5; r++) for (let i = 0; i < 12; i++) { const g = new THREE.Group(); const x = -6.6 + i * 1.2 + (r % 2) * .5 + (hash(r * 12 + i) - .5) * .3, z = 5.2 + r * 1.3; g.position.set(GX + x, r * .25, z); g.rotation.y = Math.PI + (hash(i + r * 9) - .5) * .4 - x * .03; scene.add(hid(g)); const sh = C(FCOL[(i * 3 + r) % 8]);
  block(g, C('#2b2b3a'), .44, .5, .26, 0, .25, 0); block(g, sh, .5, .6, .3, 0, .8, 0); block(g, C(SKN[(i + r) % 4]), .42, .42, .42, 0, 1.32, 0); block(g, C(['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][(i * 7 + r) % 4]), .44, .12, .44, 0, 1.54, 0);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, sh, .16, .55, .16, 0, -.25, 0); block(aR, sh, .16, .55, .16, 0, -.25, 0); g.userData = { aL, aR, y0: r * .25 }; fans.push(g); }
const conf = []; for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.12, .07), new THREE.MeshBasicMaterial({ color: ['#ff4fa8', '#ffd84a', '#4fc3ff', '#7dff6a', '#ffffff'][i % 5], side: THREE.DoubleSide })); scene.add(m); conf.push(hid(m)); }
const fog = []; for (let i = 0; i < 20; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshLambertMaterial({ color: '#c8c8d8', transparent: true, depthWrite: false })); scene.add(m); fog.push(hid(m)); }
const spk = []; for (let i = 0; i < 16; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#9fe8ff' })); scene.add(s); spk.push(hid(s)); }
const rsm = []; for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshLambertMaterial({ color: '#444', transparent: true, depthWrite: false })); scene.add(m); rsm.push(hid(m)); }
CAPS_PLACEHOLDER
const PRIZE = 4.82, SPEED = 8.44, GO = 10.0, JOPEN = 13.6, AOPEN = 15.45, CHEER = 17.02, ROB = 18.94, BEEP = 22.6, ROPEN = 24.7, JSC = 26.62, ACF = 30.26, STAND = 33.7, TURN = 35.42, FART = 37.55, SPARK = 39.76, SHORT = 41.58, REF = 43.6, WIN = 44.52, CUP = 46.84, JEF = 48.66, BIL = 52.1, ENDC = 54.6;
const STAMPS2 = [[PRIZE + .1, '🏆 + 🌯', '#ffd84a'], [15.85, '0.5 sn ⚡', '#ffd84a'], [CHEER + .3, 'WOOOOO! 🙌', '#ff8ac8'], [BEEP - .05, 'BİP BİP 🤖', '#9fe8ff'], [ACF + .4, '😏', '#fff'], [TURN + .3, '🍑➡️🤖', '#ffd84a'], [FART + .3, 'OSSSSSS 💨', '#9ccf5a'], [SPARK + .1, 'BZZZT ⚡', '#9fe8ff'], [SHORT + .6, 'KISA DEVRE 💥', '#ff3b3b'], [CUP + .1, '🏆🏆🏆', '#ffd84a'], [BIL + 1.0, '😎', '#fff']];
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
  const A = sen, J = jonny, H = hoca, [R1, R2] = robs; const f8 = Math.floor(t * 8); const P = (x, y, z) => V3(GX + x, y, z);
  ar.visible = true; lights('#140c24', null, .55, .5, V3(GX + 2, 12, 10), V3(GX, 0, 0));
  pkL.intensity = 2.2; pkL.position.set(GX - 4, 5, 3); blL.intensity = 2.2; blL.position.set(GX + 4, 5, 3); scL.intensity = 1.4; scL.position.set(GX, 3.5, -2);
  beams.forEach((b, i) => { b.visible = true; const sw = Math.sin(t * .9 + i * 1.7) * .35; b.position.set(GX - 6 + i * 4 + Math.sin(sw) * 5.5 * .5, 6.2, 2 + Math.cos(i) * .5); b.rotation.set(.15, 0, sw); });
  // ---- dev ekran ----
  const hype = (t > CHEER && t < CHEER + 1.6) || t > WIN;
  if (t < PRIZE) bigScr.draw('t' + (f8 % 2), (g, W, H) => { const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#ff4fa8'); gr.addColorStop(1, '#7a2bd6'); txtS(g, W, H, gr, [['DÜNYA', 44], ['JENNY MOD TURNUVASI', 64], ['🏆', 70]]); });
  else if (t < SPEED) bigScr.draw('p', (g, W, H) => txtS(g, W, H, '#5a2bd6', [['BÜYÜK ÖDÜL', 52], ['🏆 ALTIN KUPA', 58], ['+ 1 YIL BEDAVA ÇİĞ KÖFTE', 44]], '#ffd84a'));
  else if (t < JOPEN) bigScr.draw('s' + (t > GO + 1.2 ? Math.min(3, Math.floor((t - GO - 1.2) / .5)) : -1), (g, W, H) => { const k = t > GO + 1.2 ? Math.min(3, Math.floor((t - GO - 1.2) / .5)) : -1; txtS(g, W, H, '#1d3fb3', k < 0 ? [['HIZ TURU', 84], ['⏱️', 80]] : [['HIZ TURU ⏱️', 50], [['3', '2', '1', 'BAŞLA!'][k], 110]]); });
  else if (t < ROB) bigScr.draw('r' + (t > AOPEN) + (hype ? f8 % 2 : 0), (g, W, H) => txtS(g, W, H, hype && f8 % 2 ? '#ff4fa8' : '#1d3fb3', t > AOPEN ? [['JONNY BRO: 3.0 sn', 54], ['ABDULLAH: 0.5 sn ⚡', 62]] : [['JONNY BRO: 3.0 sn', 62]]));
  else if (t < ROPEN) bigScr.draw('f', (g, W, H) => txtS(g, W, H, '#8a1020', [['FİNAL', 70], ['🤖 ROBOT TAKIMI 🤖', 60]]));
  else if (t < FART) bigScr.draw('o', (g, W, H) => txtS(g, W, H, '#8a1020', [['ROBOTLAR: 0.0 sn 🤖', 60], ['ABDULLAH: 0.5 sn', 46]]));
  else if (t < REF) bigScr.draw('e' + (t > SPARK ? f8 % 2 : 2), (g, W, H) => { if (t < SPARK) { g.fillStyle = '#5a7a20'; g.fillRect(0, 0, W, H); txtS(g, W, H, '#5a7a20', [['💨💨💨', 110]], '#c8ff9a'); } else { txtS(g, W, H, f8 % 2 ? '#000' : '#300', [['⚠️ HATA ⚠️', 80], ['ROBOT.EXE ÇÖKTÜ', 48]], '#ff3b3b'); for (let i = 0; i < 12; i++) { g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(0, hash(i + f8) * H, W, 4); } } });
  else bigScr.draw('w' + (f8 % 2), (g, W, H) => { const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, f8 % 2 ? '#ffd23a' : '#ff9f1a'); gr.addColorStop(1, '#ff4fa8'); txtS(g, W, H, gr, [['KAZANAN', 60], ['ABDULLAH & JONNY BRO', 56], ['🏆', 70]]); });
  // laptoplar: 0 A, 1 J, 2 R1, 3 R2
  const lapState = k => { if (k === 0) return t > AOPEN ? 'j' : t > GO ? 'd' : 'o'; if (k === 1) return t > JOPEN ? 'j' : t > 12.8 ? 'l' : t > GO ? 'd' : 'o'; return t > SPARK ? 'x' : t > ROPEN ? 'j' : t > 22.0 ? 'd' : 'o'; };
  lapC.forEach((c, k) => { const s = lapState(k); c.draw(s + (s === 'j' || s === 'x' || s === 'l' ? f8 % 2 : ''), (g, W, H) => { if (s === 'j') jen(g, W, H, f8, 22); else if (s === 'x') txtS(g, W, H, f8 % 2 ? '#000' : '#400', [['ERROR', 26]], '#ff3b3b'); else if (s === 'l') txtS(g, W, H, '#1d3fb3', [['YÜKLENİYOR...', 13]]); else if (s === 'd') txtS(g, W, H, '#1d3fb3', [['💻', 30]]); else txtS(g, W, H, '#111', [['', 10]]); }); });
  // ---- seyirci ----
  const cheer = (t > CHEER - .3 && t < CHEER + 1.8) || (t > AOPEN && t < 16.6) || t > WIN, gasp = t > FART && t < SPARK + .5, boo = t > ROPEN && t < ROPEN + 1.4;
  fans.forEach((g, i) => { g.visible = true; const u = g.userData; g.position.y = u.y0; u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0);
    if (cheer) { g.position.y += Math.abs(Math.sin(t * 9 + i * 1.3)) * .25; u.aL.rotation.z = -2.7 + Math.sin(t * 12 + i) * .3; u.aR.rotation.z = 2.7 - Math.sin(t * 12 + i) * .3; }
    else if (gasp) { u.aL.rotation.x = u.aR.rotation.x = -2.6; u.aL.rotation.z = .5; u.aR.rotation.z = -.5; }
    else if (boo) { u.aL.rotation.x = u.aR.rotation.x = -1.2; }
    else { u.aL.rotation.z = -.2 * Math.sin(t * 2 + i); } });
  // ---- karakterler ----
  A.root.visible = J.root.visible = true; const AS = P(-3.2, .5, -.62), JS = P(-2.0, .5, -.62);
  const seat = (c, p, ph) => { c.root.position.copy(p); c.root.rotation.y = 0; c.sit(); c.root.position.y += .12; };
  if (t < 3.6) { const k = seg(t, 0, 3.4); [[A, AS, 0], [J, JS, .3]].forEach(([c, p, d]) => { const kk = seg(t, d, 3.4); c.root.position.copy(P(lerp(-8, p.x - GX, kk), .5, lerp(1.6, 1.6, kk))); c.root.rotation.y = Math.PI / 2; c.walk(t, 9, .6); c.face('happy'); c.armL.rotation.x = -2.8; c.armL.rotation.z = Math.sin(t * 10) * .3; }); }
  else if (t < STAND) { seat(A, AS); seat(J, JS); A.face('happy'); J.face('happy');
    if (t < 4.6) { const k = seg(t, 3.6, 4.5); A.root.position.z = J.root.position.z = lerp(1.6, -.62, k); }
    if (t > GO && t < 15.5) { J.type(t); J.face('sneaky'); A.face('relaxed'); A.armL.rotation.x = A.armR.rotation.x = -.9; }
    if (t > JOPEN && t < 15.4) { J.face('happy'); J.armR.rotation.x = -2.6; }
    if (t > AOPEN - .2 && t < AOPEN) { A.type(t * 3); }
    if (t > AOPEN && t < 18.4) { A.face('happy'); A.armR.rotation.x = A.armL.rotation.x = -2.8; A.armL.rotation.z = .3; A.armR.rotation.z = -.3; J.face('shock'); J.armR.rotation.x = -.9; }
    if (t > ROB) { A.face('relaxed'); J.face('sneaky'); A.head.rotation.y = J.head.rotation.y = -.6; }
    if (t > ROPEN) { A.face('shock'); J.face('scared'); A.head.rotation.y = J.head.rotation.y = -.4; }
    if (t > JSC && t < ACF) { J.head.rotation.y = .9; J.face(Math.floor(t * 7) % 2 ? 'talk' : 'scared'); J.armL.rotation.x = J.armR.rotation.x = -1.2; A.head.rotation.y = -.4; A.face('relaxed'); }
    if (t > ACF) { J.head.rotation.y = .9; J.face('scared'); A.head.rotation.y = -.9; A.face(Math.floor(t * 7) % 2 && t < 33 ? 'talk' : 'sneaky'); if (t > 31.5) shades.visible = true; } }
  else { shades.visible = true; seat(J, JS); J.face(t < FART ? 'scared' : t < SPARK ? 'shock' : 'happy'); J.head.rotation.y = t < REF ? (t < FART ? -.3 : -.9) : 0;
    if (t > FART && t < REF) { J.armL.rotation.x = -2.0; J.armR.rotation.x = -2.0; J.armL.rotation.z = .5; J.armR.rotation.z = -.5; }
    if (t < TURN) { const k = seg(t, STAND, STAND + .5), w = seg(t, 34.2, 35.2); A.root.position.copy(AS).lerp(P(0, .5, -.2), eo(w)); A.root.position.z = lerp(-.62, -.2, w); A.root.rotation.y = w > 0 && w < 1 ? Math.PI / 2 : 0; if (k < 1) { A.root.position.y += .1 * k; } if (w > 0 && w < 1) A.walk(t, 10, .6); A.face('sneaky'); }
    else if (t < REF) { A.root.position.copy(P(0, .5, -.2)); A.root.rotation.y = lerp(0, -Math.PI / 2, eo(seg(t, TURN, TURN + .5))); A.head.rotation.y = .6 * seg(t, TURN, TURN + .5); A.face(t < FART ? 'sneaky' : t < FART + 1.2 ? 'shock' : 'relaxed'); if (t > FART && t < FART + .6) { A.body.rotation.x = .2; shk = Math.max(shk, .04); } if (t > SPARK) A.head.rotation.y = 1.0; }
    if (t > REF) { [[A, -.6], [J, .6]].forEach(([c, x]) => { c.root.position.copy(P(x, .5, 1.0)); c.root.rotation.y = 0; c.legL.rotation.x = c.legR.rotation.x = 0; c.face('happy'); });
      if (t < WIN) { const k = seg(t, REF - .1, REF + .3); A.root.position.lerpVectors(P(0, .5, -.2), P(-.6, .5, 1.0), k); J.root.position.lerpVectors(JS, P(.6, .5, 1.0), k); }
      if (t > WIN && t < CUP) { A.armL.rotation.x = -2.9; J.armR.rotation.x = -2.9; }
      if (t > CUP) { const up = eo(seg(t, CUP, CUP + .5)); A.armL.rotation.x = J.armR.rotation.x = -2.9 * up; A.armL.rotation.z = -.25 * up; J.armR.rotation.z = .25 * up; A.root.position.y += Math.abs(Math.sin(t * 6)) * .08; J.root.position.y += Math.abs(Math.sin(t * 6 + 1)) * .08; }
      if (t > JEF && t < BIL) { J.face(Math.floor(t * 7) % 2 && t < 51.5 ? 'talk' : 'happy'); J.head.rotation.y = -.5; A.face('relaxed'); }
      if (t > BIL) { A.face(Math.floor(t * 7) % 2 && t < 53.8 ? 'talk' : 'sneaky'); A.head.rotation.y = .4; J.face('happy'); J.head.rotation.y = -.5; } } }
  // robotlar
  const RS = [P(2.0, .5, -.62), P(3.2, .5, -.62)];
  if (t > ROB - .2) robs.forEach((r, i) => { r.root.visible = true; r.face(t > SPARK ? 'shock' : 'angry'); r.bulb.material.color.set(t > SPARK ? (f8 % 2 ? '#ffffff' : '#222') : (Math.floor(t * 3 + i) % 2 ? '#ff2020' : '#660000')); r.led.material.color.set(t > SPARK ? '#ff2020' : '#30ff60');
    const k = seg(t, ROB + i * .3, ROB + 2.4 + i * .3);
    if (k < 1) { r.root.position.copy(P(lerp(8.5, RS[i].x - GX, k), .5, lerp(1.4, 1.4, k))); r.root.rotation.y = -Math.PI / 2; r.walk(t, 7, .4); r.armL.rotation.x = r.armR.rotation.x = -1.4; }
    else if (k >= 1 && t < 21.9) { const kk = seg(t, ROB + 2.4 + i * .3, 21.9); r.root.position.copy(RS[i]); r.root.position.z = lerp(1.4, -.62, kk); r.root.rotation.y = 0; }
    else { seat(r, RS[i]); if (t > 22.3 && t < ROPEN + .3) { r.type(t * 1.6); r.head.rotation.y = Math.sin(t * 20) * .05; } if (t > ROPEN + .3 && t < FART) { r.armL.rotation.x = r.armR.rotation.x = -2.8; r.head.rotation.y = -.5; }
      if (t > FART + .6 && t < SPARK) { r.head.rotation.y = -.3; r.root.position.x += Math.sin(t * 40) * .01; }
      if (t > SPARK && t < SHORT) { r.head.rotation.y = (t - SPARK) * 14 * (i ? -1 : 1); r.root.position.x += Math.sin(t * 60) * .03; r.armL.rotation.x = Math.sin(t * 30) * 1.5; r.armR.rotation.x = Math.cos(t * 28) * 1.5; shk = Math.max(shk, .015); }
      if (t > SHORT) { const fk = eo(seg(t, SHORT + .4 + i * .15, SHORT + 1.0 + i * .15)); r.root.rotation.x = -1.35 * fk; r.root.position.y -= .1 * fk; r.root.position.z -= .3 * fk; r.head.rotation.y = .4; r.face('shock'); } } });
  // hakem
  if (t > REF - .4) { H.root.visible = true; const k = seg(t, REF - .4, REF + .6); H.root.position.copy(P(lerp(-7, 2.2, k), .5, 1.0)); H.root.rotation.y = k < 1 ? Math.PI / 2 : -.4; if (k < 1) H.walk(t, 12, .8); H.face(Math.floor(t * 7) % 2 && t > WIN && t < 46.3 ? 'talk' : 'happy'); if (t > WIN) { H.armR.rotation.x = -2.6; H.armR.rotation.z = .6; } }
  // kupa / köfte
  cupG.visible = true; cupG.scale.setScalar(1.2); kofP.visible = t < CUP; kofP.position.copy(P(-4.5, .5, 2.2));
  if (t < CUP) { cupG.position.copy(P(-5.4, 1.4, 2.2)); cupG.rotation.set(0, t * .8, 0); } else { const k = eo(seg(t, CUP - .6, CUP + .3)); const top = P(0, 2.55 + Math.abs(Math.sin(t * 6)) * .08, 1.0); cupG.position.lerpVectors(P(-5.4, 1.4, 2.2), top, k); cupG.position.y += Math.sin(k * Math.PI) * 1.5; cupG.rotation.set(0, 0, Math.sin(t * 5) * .1); }
  // ---- efektler ----
  if (t > ROB - .3 && t < 21.8) fog.forEach((m, i) => { m.visible = true; const ph = ((t - ROB) * .4 + hash(i)) % 1; m.position.set(GX + 6.8 - ph * 2.5 + (hash(i * 3) - .5) * 1.5, .7 + ph * .6, .2 + (hash(i * 7) - .5) * 2.8); m.scale.setScalar(.4 + ph * .6); m.material.opacity = .45 * Math.sin(ph * Math.PI) * (1 - seg(t, 21.0, 21.8)); });
  if (t > FART && t < SPARK + 1.0) { const e = t - FART; const src = held(A, 0, .8, -.3); for (let j = 0; j < 36; j++) { const m = fC[j]; m.visible = true; const tgt = RS[j % 2].clone().add(V3((hash(j) - .5) * .9, 1.4 + (hash(j * 3) - .5) * .8, (hash(j * 7) - .5) * .7)); const k = eo(seg(e, j * .02, 1.4 + j * .02)); const p = V3().lerpVectors(src, tgt, k); p.y += Math.sin(k * Math.PI) * .5; m.position.copy(p).add(V3(Math.sin(t * 3 + j) * .1, 0, Math.cos(t * 2 + j) * .1)); m.scale.setScalar(.12 + k * (.2 + hash(j) * .14)); m.material.opacity = .7 * (1 - seg(t, SPARK + .3, SPARK + 1.0)); }
    if (e < .5) shk = Math.max(shk, .05); if (e > 0 && e < 1.2) rings.forEach((r, i) => { const ee = e * .9 + i * .12; if (ee > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, 0, Math.PI / 2); r.position.copy(src).add(V3(ee * 1.0, 0, 0)); r.scale.setScalar(.3 + ee * 1.2); r.material.opacity = .8 * (1 - ee); }); }
  if (t > SPARK && t < SHORT + 1.6) { robs.forEach((r, ri) => { const hp = r.headPos(); for (let j = 0; j < 8; j++) { const s = spk[ri * 8 + j]; const ph = (t * 3 + hash(j + ri * 8)) % 1; s.visible = true; s.position.copy(hp).add(V3((hash(j * 5 + ri) - .5) * ph * 1.4, -.3 + ph * .8, (hash(j * 9 + ri) - .5) * ph * 1.2)); s.scale.setScalar(.12 + .12 * (1 - ph)); }
    for (let j = 0; j < 8; j++) { const m = rsm[ri * 8 + j]; const ph = (t * .8 + hash(j * 3 + ri)) % 1; m.visible = true; m.position.copy(hp).add(V3((hash(j) - .5) * .4, -.2 + ph * 1.6, (hash(j * 2) - .5) * .4)); m.scale.setScalar(.1 + ph * .35); m.material.opacity = .6 * (1 - ph); } }); if (Math.floor(t * 10) % 3 === 0) { fl = Math.max(fl, .15); fcol = '#9fe8ff'; } }
  if ((t > CHEER && t < CHEER + 1.8) || t > WIN) conf.forEach((m, i) => { const t0 = t > WIN ? WIN : CHEER; const e = t - t0; m.visible = true; const ph = (e * .35 + hash(i)) % 1; m.position.set(GX + (hash(i * 3) - .5) * 12, 7.5 - ph * 7.5, -1 + hash(i * 7) * 6); m.rotation.set(t * 3 + i, t * 2 + i * .5, 0); });
  // ---- kameralar ----
  const hJ = () => J.headPos(), hA = () => A.headPos();
  if (t < PRIZE) { const k = seg(t, 0, PRIZE); cam.set(GX + lerp(1.5, -1, k), lerp(3.6, 2.8, k), lerp(11.5, 8.5, k)); look.set(GX - 1.5, 2.0, 0); fov = 58; }
  else if (t < SPEED) { cam.set(GX - 4.4, 2.0, 4.6); look.set(GX - 5.0, 1.6, 2.2); fov = 50; }
  else if (t < GO) { cam.set(GX, 3.8, 6.5); look.set(GX, 3.6, -3.9); fov = 58; }
  else if (t < 12.7) { cam.set(GX - 2.6, 2.2, 3.4); look.set(GX - 2.6, 1.5, -.4); fov = 50; }
  else if (t < 14.85) { cam.set(GX - 2.0, 1.8, -.5); look.set(GX - 2.0, 1.6, .12); fov = 50; J.root.visible = false; }
  else if (t < 16.9) { cam.set(GX - 3.2, 1.8, -.5); look.set(GX - 3.2, 1.6, .12); fov = 50; A.root.visible = false; if (t > 15.8) { cam.set(GX - 2.6, 1.9, 3.0); look.set(GX - 2.6, 1.7, -.4); } }
  else if (t < ROB) { cam.set(GX + 1, 3.0, -2.6); look.set(GX, 1.2, 8); fov = 62; }
  else if (t < 22.3) { cam.set(GX + 1.2, 2.2, 5.0); look.set(GX + 4, 1.5, .5); fov = 56; }
  else if (t < ROPEN + 1.2) { cam.set(GX + 2.6, 2.1, 3.0); look.set(GX + 2.6, 1.5, -.4); fov = 50; if (t > ROPEN) { cam.set(GX + 2.0, 1.8, -.5); look.set(GX + 2.0, 1.6, .12); robs[0].root.visible = false; } }
  else if (t < JSC) { cam.set(GX, 3.8, 7.5); look.set(GX, 3.4, -3.9); fov = 54; }
  else if (t < ACF) { const h = hJ(); cam.set(h.x + 1.0, h.y - .05, h.z + 1.1); look.set(h.x - .2, h.y - .3, h.z); fov = 48; }
  else if (t < STAND) { const h = hA(); cam.set(h.x + .4, h.y - .05, h.z + 1.3); look.set(h.x, h.y - .3, h.z); fov = 48; }
  else if (t < TURN) { cam.set(GX - 1.4, 2.3, 5.4); look.set(GX - 1.4, 1.5, -.4); fov = 54; }
  else if (t < FART) { const h = hA(); cam.set(h.x - .4, h.y - .1, h.z + 1.6); look.set(h.x + .3, h.y - .4, h.z); fov = 50; }
  else if (t < SPARK) { cam.set(GX + 3.8, 2.2, 3.6); look.set(GX + 1.0, 1.4, -.4); fov = 58; }
  else if (t < SHORT) { cam.set(GX + 2.6, 2.3, 4.2); look.set(GX + 2.6, 1.5, -.6); fov = 52; }
  else if (t < REF) { cam.set(GX + 2.6, 3.4, 3.6); look.set(GX + 2.6, .9, -1.0); fov = 54; }
  else if (t < CUP) { cam.set(GX + .4, 2.6, 4.8); look.set(GX + .4, 1.8, .5); fov = 58; }
  else if (t < JEF) { cam.set(GX, 2.6, 4.7); look.set(GX, 2.1, .5); fov = 58; }
  else if (t < BIL) { const h = hJ(); cam.set(h.x + .3, h.y - .05, h.z + 1.4); look.set(h.x, h.y - .35, h.z); fov = 48; }
  else { const h = hA(); cam.set(h.x - .2, h.y - .05, h.z + 1.35); look.set(h.x, h.y - .35, h.z); fov = 48; }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > ENDC) filt += ` brightness(${1 - .6 * seg(t, ENDC, ENDC + .4)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > ENDC ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /"/.test(cap) ? '#ff6b6b' : /JENNY/.test(cap) ? '#ff8ac8' : /ROBOT/.test(cap) ? '#9fe8ff' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>JENNY MOD TURNUVASI 🏆💗'); setHTML(el.small, ''); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '22%'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'JENNY MOD TURNUVASINI KAZANAN<br>ARKADAŞINA GÖNDER 🏆💗'); setHTML(el.small, 'robotlar: kısa devre · kupa: bizde · çiğ köfte: 1 yıl bedava'); el.title.style.fontSize = '4.2cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > AOPEN && t < AOPEN + .15) { fl = Math.max(fl, .5); fcol = '#ff4fa8'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > WIN && t < WIN + .2) { fl = Math.max(fl, .5); fcol = '#ffd84a'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
