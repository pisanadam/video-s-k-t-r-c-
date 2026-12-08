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
}
// ===== ARABA =====
const STX = GX + 6000, X2 = STX + 60;
const arb = new THREE.Group(); scene.add(hid(arb)); const spk = [], arbW = []; let wsh;
{ const P = C('#6a2bd6'), K = C('#151515');
  block(arb, P, 3.9, .65, 1.8, 0, .62, 0); block(arb, P, 1.2, .3, 1.8, 1.35, 1.05, 0); block(arb, C('#4a1aa6'), 3.92, .12, 1.82, 0, .86, 0);
  wsh = block(arb, new THREE.MeshLambertMaterial({ color: '#9fdcff', transparent: true, opacity: .55 }), .06, .55, 1.6, .7, 1.45, 0); wsh.rotation.z = .35;
  [-.42, .42].forEach(z => { block(arb, C('#222'), .55, .15, .6, -.15, .95, z); block(arb, C('#222'), .12, .7, .6, -.45, 1.3, z); });
  block(arb, C('#333'), .3, .3, 1.5, .55, 1.05, 0); const sw = new THREE.Mesh(new THREE.TorusGeometry(.17, .035, 6, 14), K); sw.position.set(.4, 1.35, -.42); sw.rotation.y = Math.PI / 2; sw.rotation.x = .45; arb.add(sw);
  block(arb, C('#111'), 1.1, 1.05, 1.75, -1.4, 1.42, 0);
  [[-1.4, 1.75, .88], [-1.4, 1.15, .88], [-1.4, 1.75, -.88], [-1.4, 1.15, -.88]].forEach(([x, y, z]) => { const g = new THREE.Group(); g.position.set(x, y, z); arb.add(g); const c1 = new THREE.Mesh(new THREE.CylinderGeometry(.27, .2, .08, 16), C('#3a3a3a')); c1.rotation.x = Math.PI / 2; g.add(c1); const c2 = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .1, 12), C('#b06cff')); c2.rotation.x = Math.PI / 2; c2.position.z = Math.sign(z) * .03; g.add(c2); spk.push(g); });
  [[-1.2, .9], [-1.2, -.9], [1.25, .9], [1.25, -.9]].forEach(([x, z]) => { const w = new THREE.Group(); w.position.set(x, .38, z); arb.add(w); const cy = new THREE.Mesh(new THREE.CylinderGeometry(.38, .38, .3, 14), K); cy.rotation.x = Math.PI / 2; w.add(cy); block(w, C('#c0c0c0'), .5, .1, .32, 0, 0, 0); arbW.push(w); });
  block(arb, new THREE.MeshBasicMaterial({ color: '#fff7c2' }), .05, .16, .35, 1.96, .72, .55); block(arb, new THREE.MeshBasicMaterial({ color: '#fff7c2' }), .05, .16, .35, 1.96, .72, -.55);
  const lb = pixTex(160, 40, g => { g.fillStyle = '#111'; g.fillRect(0, 0, 160, 40); g.fillStyle = '#b06cff'; g.font = '900 26px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BRO BASS 🔊', 80, 22); }, true); plane(arb, new THREE.MeshBasicMaterial({ map: lb }), 1.3, .33, -.2, .62, .91); }
// ===== TIR =====
const tir = new THREE.Group(); scene.add(hid(tir));
{ const R = C('#c0392b'); block(tir, R, 2.4, 2.6, 2.5, 3.6, 1.9, 0); block(tir, new THREE.MeshBasicMaterial({ color: '#1b2733' }), .05, 1.0, 2.2, 4.81, 2.5, 0); block(tir, C('#bbbbbb'), .1, .8, 1.8, 4.85, 1.2, 0); block(tir, C('#dddddd'), 8.2, 3.0, 2.5, -1.8, 2.3, 0); block(tir, C('#555'), 9.5, .4, 2.0, -.6, .75, 0);
  block(tir, C('#bbbbbb'), .5, .15, .15, 3.4, 3.3, .6); block(tir, C('#bbbbbb'), .5, .15, .15, 3.4, 3.3, -.6);
  [4.0, 2.2, -2.5, -4.6].forEach(x => [1.15, -1.15].forEach(z => { const cy = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .4, 14), C('#151515')); cy.rotation.x = Math.PI / 2; cy.position.set(x, .55, z); tir.add(cy); }));
  const tl = pixTex(256, 64, g => { g.fillStyle = '#dddddd'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#c0392b'; g.font = '900 38px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DÜÜT LOJİSTİK', 128, 34); }, true); plane(tir, new THREE.MeshBasicMaterial({ map: tl }), 6, 1.5, -1.8, 2.4, 1.26); }
// ===== MAHALLE + OKUL =====
const mhG = new THREE.Group(); mhG.position.set(STX, 0, 0); scene.add(hid(mhG)); const zil2 = new THREE.Group(); const winS = [];
{ block(mhG, C('#5f9e3f'), 3000, .2, 3000, 0, -.2, 0); block(mhG, C('#3a3a3e'), 600, .1, 8, 0, .0, 0); for (let i = -60; i < 120; i++) block(mhG, new THREE.MeshBasicMaterial({ color: '#f4f4f4' }), 2, .02, .18, i * 4, .04, 0);
  block(mhG, C('#bdbdbd'), 3000, .25, 2.2, 0, .1, -5.1); block(mhG, C('#bdbdbd'), 3000, .25, 2.2, 0, .1, 5.1);
  const HC2 = ['#e8b4a0', '#a0c8e8', '#e8e0a0', '#c8a0e8', '#a0e8b4'];
  for (let i = 0; i < 9; i++) { const x = -40 + i * 11; if (x > 44 && x < 76) continue; const h = 4 + hash(i) * 2; block(mhG, C(HC2[i % 5]), 8, h, 6, x, h / 2, -11); const rf = block(mhG, C('#a0442c'), 8.4, .4, 6.4, x, h + .2, -11); for (let k = 0; k < 3; k++) block(mhG, new THREE.MeshBasicMaterial({ color: '#bfe6ff' }), 1.2, 1.0, .05, x - 2.5 + k * 2.5, h - 1.4, -7.98); }
  for (let i = 0; i < 12; i++) { const x = -45 + i * 12, z = 9 + hash(i) * 4; block(mhG, C('#6b4423'), .4, 2.4, .4, x, 1.2, z); block(mhG, C('#2f7d32'), 2.2, 1.8, 2.2, x, 3.0, z); }
  // okul
  const OK = new THREE.Group(); OK.position.x = 60; mhG.add(OK); block(OK, C('#efe0b0'), 26, 7.5, 6, 0, 3.75, -13); block(OK, C('#c0392b'), 26.4, .5, 6.4, 0, 7.6, -13);
  for (let r = 0; r < 2; r++) for (let k = 0; k < 9; k++) { if (r === 0 && k === 5) continue; winS.push(block(OK, new THREE.MeshBasicMaterial({ color: '#bfe6ff' }), 1.6, 1.4, .05, -10 + k * 2.5, 2.0 + r * 2.8, -9.98)); }
  block(OK, C('#4a2a14'), 2.0, 2.8, .1, 2.5, 1.4, -9.96); const st = pixTex(256, 64, g => { g.fillStyle = '#1b4a8a'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#fff'; g.font = '900 36px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('🏫 OKUL', 128, 34); }, true); plane(OK, new THREE.MeshBasicMaterial({ map: st }), 4, 1, 0, 6.6, -9.94);
  block(OK, C('#d0d0d0'), 28, .1, 5, 0, .02, -7.3); for (let k = -6; k <= 6; k++) if (k !== 1 && k !== 2) block(OK, C('#2e6b9e'), .1, 1.0, .1, k * 2, .5, -4.8);
  zil2.position.set(2.5, 3.3, -9.9); OK.add(zil2); { const d = new THREE.Mesh(new THREE.SphereGeometry(.32, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), C('#d63a3a')); d.rotation.x = Math.PI / 2; zil2.add(d); } }
// öğrenciler
const ppl = []; const PC = ['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71', '#ff8ac8', '#e67e22', '#1abc9c'], PS = ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'];
for (let i = 0; i < 16; i++) { const g = new THREE.Group(); scene.add(hid(g)); const sh = C(PC[i % 8]);
  block(g, C('#2c3e50'), .44, .5, .26, 0, .25, 0); block(g, sh, .5, .6, .3, 0, .8, 0); block(g, C(PS[i % 4]), .42, .42, .42, 0, 1.32, 0); block(g, C(['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i % 4]), .44, .12, .44, 0, 1.54, 0); block(g, C('#111'), .06, .06, .02, -.1, 1.36, .22); block(g, C('#111'), .06, .06, .02, .1, 1.36, .22);
  const mo = block(g, C('#5a1a1a'), .14, .04, .02, 0, 1.22, .22);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, sh, .16, .55, .16, 0, -.25, 0); block(aR, sh, .16, .55, .16, 0, -.25, 0); g.userData = { aL, aR, mo, ms: mo.scale.clone() }; ppl.push(g); }
// SOS cihazı
const sosT = pixTex(96, 48, g => { g.fillStyle = '#ffd84a'; g.fillRect(0, 0, 96, 48); g.fillStyle = '#b00000'; g.font = '900 34px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SOS', 48, 26); }, true);
const sos = new THREE.Group(); scene.add(hid(sos)); const sosBtnM = new THREE.MeshBasicMaterial({ color: '#c01010' }); let sosBtn;
{ block(sos, C('#ffcc1a'), .3, .38, .1, 0, 0, 0); plane(sos, new THREE.MeshBasicMaterial({ map: sosT }), .24, .12, 0, .11, .051); sosBtn = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .05, 16), sosBtnM); sosBtn.rotation.x = Math.PI / 2; sosBtn.position.set(0, -.05, .07); sos.add(sosBtn); block(sos, C('#333'), .02, .14, .02, .1, .25, 0); }
// şok cihazı pedleri
const pads = []; for (let i = 0; i < 2; i++) { const g = new THREE.Group(); scene.add(hid(g)); block(g, C('#333'), .12, .2, .12, 0, 0, 0); block(g, C('#ffd84a'), .2, .04, .16, 0, -.11, 0); pads.push(g); }
// efekt havuzları
const puf = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), bM('#ffffff')); scene.add(m); puf.push(hid(m)); }
const flmB = []; for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(.07, .22, 5), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ff6a1a' : '#ffd84a', transparent: true })); scene.add(m); flmB.push(hid(m)); }
const bGlow2 = hid(block(scene, new THREE.MeshBasicMaterial({ color: '#ff2020', transparent: true, opacity: .8 }), .4, .2, .04, 0, 0, 0));
const sparkS = []; for (let i = 0; i < 8; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#ffe08a' })); scene.add(s); sparkS.push(hid(s)); }
CAPS_PLACEHOLDER
const BIND = 6.32, DROP = 10.35, JMP = 11.3, PATLA = 12.15, TITRE = 13.74, TIR = 18.26, HONK = 20.55, SHOCK = 21.9, DRIVE = 26.1, ZIL = 28.75, DANCE = 31.2, MUDUR = 34.14, KAPAT = 35.96, OFF = 37.98, FART = 40.77, BLAST = 43.02, FAINT = 46.54, SOS = 48.0, PRESS = 48.3, AMB = 49.2, DOC = 51.0, SHK1 = 52.4, SHK2 = 53.4, UP = 54.4, JSAY = 55.46, ASH = 58.3, ENDC = 60.1;
const STAMPS2 = [[DROP + .1, 'BASS 🔊🔊', '#b06cff'], [PATLA + .55, 'AHH! 🍑🔥', '#ff3b3b'], [HONK + .05, 'DCÜÜÜT 🚛', '#ffd84a'], [SHOCK + .1, 'BAS BASTIR 🔊', '#b06cff'], [ZIL + .05, 'DIRRRRIN 🔔', '#ff6b6b'], [DANCE + .3, '💃🕺💃', '#ffd84a'], [OFF + .05, '🔇', '#ffffff'], [FART + .25, 'pırt 💨', '#9ccf5a'], [BLAST + .4, 'OSSSSSS 🔊💨', '#9ccf5a'], [FAINT + .3, 'BAYILDI 😵', '#ffd84a'], [PRESS + .05, '🚨 SOS 🚨', '#ff3b3b']];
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
  const HC = hoca, DC = doc; const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const closeF = c => { const h = c.headPos(); cam.set(h.x + .2, h.y - .05, h.z + 1.6); look.set(h.x, h.y - .3, h.z); fov = 50; };
  const inGar = t < DROP; A.root.visible = J.root.visible = true; arb.visible = true;
  // müzik durumu
  const degOn = t > DROP && t < 17.0, hussOn = (t > 21.4 && t < 25.9) || (t > DANCE && t < OFF), musOn = degOn || hussOn;
  const bp = degOn ? .65 : .43, b0 = degOn ? DROP : (t < 26 ? 21.9 : DANCE); const ph = ((t - b0) / bp) % 1, beat = musOn ? Math.pow(1 - ph, 3) : 0;
  // ===== araba konumu =====
  let cx, cy = 0, cz = -1.8, cr = 0;
  if (inGar) { gar.visible = true; lights('#8fd0ff', null, .85, .75, V3(GX + 6, 14, 18), V3(GX, 0, 10)); cx = GX; cz = 12.5; }
  else { mhG.visible = true; lights('#9fd4ff', new THREE.Fog('#cfe8ff', 60, 260), .95, .85, V3(STX + 30, 40, 30), V3(STX, 0, 0)); cx = t < DRIVE ? STX : STX + 60 * (t < 27.9 ? (s => s * s * (3 - 2 * s))(seg(t, DRIVE, 27.9)) : 1);
    cy = beat * (degOn ? .35 : .45); cr = Math.sin(t * 9) * .03 * (musOn ? 1 : 0); if (t > JMP && t < PATLA) { const k = seg(t, JMP, PATLA - .05); cy = 2.2 * Math.sin(k * Math.PI); cr = .15 * Math.cos(k * Math.PI); } if (t > PATLA && t < PATLA + .4) shk = Math.max(shk, .07 * (1 - (t - PATLA) / .4)); if (musOn) shk = Math.max(shk, .025 * beat); }
  arb.position.set(cx, cy, cz); arb.rotation.set(0, 0, cr); arbW.forEach(w => w.rotation.z = -(t > DRIVE && t < 27.9 ? (cx - STX) / .38 : 0));
  spk.forEach(g => g.scale.setScalar(1 + beat * .35)); wsh.position.y = 1.45 + (musOn ? Math.sin(t * 50) * .03 : 0);
  const SEAT = (c, lz) => { arb.updateMatrixWorld(true); c.root.position.copy(arb.localToWorld(V3(-.15, .38, lz))); c.root.rotation.y = Math.PI / 2; c.sit(); };
  // ===== A & J =====
  A.face('happy'); J.face('happy');
  if (t < BIND) { stand(A, GX - 2.8, 15.0, .4); stand(J, GX - 1.8, 15.3, .2); }
  else if (t < 8.0) { const k = seg(t, BIND, 7.8); stand(A, lerp(GX - 2.8, GX - .15, k), lerp(15.0, 12.5 + .42 + .9, k), Math.PI - .4); stand(J, lerp(GX - 1.8, GX - .15, k), lerp(15.3, 12.5 - .42 - 1.6, k), Math.PI); if (k < 1) { A.walk(t, 8, .6); J.walk(t + .2, 8, .6); } }
  else { SEAT(A, .42); SEAT(J, -.42);
    if (t < DROP) { if (t > 9.6) { J.armR.rotation.x = -1.5; J.face('happy'); A.face('happy'); } }
    else if (t < OFF) { if (musOn) { const hb = beat * .5; A.head.rotation.x = hb; J.head.rotation.x = hb; A.armR.rotation.x = -2.6 - beat * .4; J.armL.rotation.x = -2.6 - beat * .4; } A.face('happy'); J.face('happy');
      if (t > PATLA && t < TITRE) { const k = seg(t, PATLA, PATLA + .2) * (1 - seg(t, 13.5, TITRE)); J.root.position.y += .9 * k; J.legL.rotation.x = J.legR.rotation.x = -Math.PI / 2 * (1 - k); J.face('shock'); J.armL.rotation.x = J.armR.rotation.x = .9; J.armL.rotation.z = J.armR.rotation.z = 0; J.head.rotation.x = -.2;
        J.root.updateMatrixWorld(true); bGlow2.visible = true; bGlow2.position.copy(held(J, 0, .85, -.2)); bGlow2.quaternion.copy(J.root.quaternion); const f = 1 + Math.sin(t * 30) * .15; bGlow2.scale.set(.7 * f, .35 * f, .04); bGlow2.material.opacity = .85;
        flmB.forEach((m, i) => { const q = (t * 3 + hash(i)) % 1; m.visible = true; m.position.copy(held(J, (hash(i * 3) - .5) * .3, .8 + q * .35, -.24 - q * .15)); m.scale.setScalar(1.2 * (1 - q) + .3); m.material.opacity = 1 - q; }); A.face('shock'); }
      if (t > TIR && t < SHOCK) { A.head.rotation.y = -.8; J.head.rotation.y = -.8; if (t > HONK) { A.face('scared'); J.face('scared'); A.armL.rotation.x = A.armR.rotation.x = -2.6; A.armL.rotation.z = .7; A.armR.rotation.z = -.7; } }
      if (t > SHOCK - .4 && t < SHOCK + .3) { A.armR.rotation.x = -1.3; A.face('angry'); }
      if (t > MUDUR && t < OFF) { A.face(t < KAPAT ? 'happy' : 'scared'); J.face(t < KAPAT ? 'happy' : 'scared'); A.head.rotation.y = J.head.rotation.y = -.9; } }
    else if (t < FART) { A.armR.rotation.x = -1.3; A.face(t < 39.9 ? 'scared' : 'angry'); J.face('relaxed'); if (t > 39.9) { A.root.position.y += Math.sin(t * 45) * .02; } }
    else if (t < SOS) { A.face(t < BLAST ? 'shock' : 'sneaky'); J.face('shock'); J.root.rotation.y = Math.PI / 2 + .6; if (t > BLAST) { J.armL.rotation.x = J.armR.rotation.x = -2.6; } if (t > FAINT) { A.face('shock'); } }
    else if (t < JSAY) { A.face(t < PRESS ? 'scared' : 'happy'); J.face('shock'); if (t < 49.5) { const k = seg(t, SOS, SOS + .3); A.armR.rotation.x = lerp(0, -1.35, eo(k)); A.armR.rotation.z = .25; sos.visible = true; sos.position.copy(handPos(A, true)).add(V3(.05, .1, 0)); sos.quaternion.copy(A.root.quaternion); if (t > PRESS - .15) { A.armL.rotation.x = -1.4; sosBtnM.color.set(Math.floor(t * 8) % 2 ? '#ff4040' : '#600000'); } } A.head.rotation.y = -.6; J.head.rotation.y = -.6; }
    else { talk(J, 56.8, 59.6); J.root.rotation.y = Math.PI / 2 + .5; J.armR.rotation.x = -1.6; J.armR.rotation.z = .4; A.face('happy'); if (t > ASH) { shades.visible = true; A.armR.rotation.x = -2.7; } } }
  // ===== garaj: usta =====
  if (inGar) { U.root.visible = true; U.root.position.set(GX - 2.6, 0, 13.2); U.root.rotation.y = t < BIND ? Math.PI / 2 : .4; U.face(t < 4.6 ? 'relaxed' : 'happy'); U.armR.rotation.x = t < 4.6 ? -1.3 + Math.sin(t * 20) * .2 : -2.6; wrn.visible = true; wrn.position.copy(handPos(U, true)); wrn.quaternion.copy(U.root.quaternion);
    if (t < 4.6) sparkS.forEach((s, i) => { const q = (t * 4 + hash(i)) % 1; s.visible = true; s.position.set(GX - 1.9 + (hash(i * 3) - .5) * q, 1.4 + q * .6, 13.0 + (hash(i * 7) - .3) * q * .6); s.scale.setScalar(.15 * (1 - q) + .05); }); }
  // ===== tır =====
  if (t > TIR && t < DRIVE) { tir.visible = true; let tx = lerp(STX - 45, STX - 8.6, eo(seg(t, TIR, 20.3))), tr = 0; if (t > SHOCK) { const k = eo(seg(t, SHOCK, 23.0)); tx -= 14 * k; tr = .35 * Math.sin(Math.min(1, seg(t, SHOCK, 23.4)) * Math.PI); } tir.position.set(tx, 0, -1.8); tir.rotation.set(0, 0, tr); if (t > HONK && t < SHOCK) tir.position.y = Math.abs(Math.sin(t * 30)) * .04; }
  // şok dalgası halkaları
  const ringAt = (t0, dur, from, dirX, big) => { const e = t - t0; if (e < 0 || e > dur) return; rings.forEach((r, i) => { const q = e / dur + i * .1; if (q > 1) return; r.visible = true; r.material.color.set(big ? '#9ccf5a' : '#b06cff'); r.rotation.set(0, Math.PI / 2, 0); r.position.copy(from).add(V3(dirX * q * 6, 0, 0)); r.scale.setScalar(.5 + q * (big ? 7 : 3.5)); r.material.opacity = .8 * (1 - q); }); };
  if (!inGar) { const rear = V3(cx - 2, 1.4, cz); if (t > SHOCK && t < SHOCK + 1.2) ringAt(SHOCK, 1.2, rear, -1, false); }
  // ===== öğrenciler =====
  ppl.forEach((g, i) => { if (t < ZIL + .3 || inGar) return; g.visible = true; const u = g.userData; u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0); u.mo.scale.copy(u.ms); g.rotation.set(0, 0, 0);
    const px = X2 - 7 + (i % 8) * 2 + (hash(i) - .5) * .6, pz = -8.4 + Math.floor(i / 8) * 1.7; const k = seg(t, ZIL + .3 + i * .08, ZIL + 1.6 + i * .08); g.position.set(lerp(X2 + 2.5, px, k), 0, lerp(-9.6, pz, k)); g.rotation.y = k < 1 ? Math.atan2(px - X2 - 2.5, pz + 9.6) : 0; if (k > 0 && k < 1) g.position.y = Math.abs(Math.sin(t * 12 + i)) * .1;
    if (t > DANCE && t < OFF) { g.position.y = beat * .35; u.aL.rotation.x = -2.8 + (i % 2 ? beat : 0); u.aR.rotation.x = -2.8 + (i % 2 ? 0 : beat); u.aL.rotation.z = -.3 * beat; g.rotation.y = Math.sin(t * 3 + i) * .4; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); }
    if (t > OFF && t < BLAST + .3) { u.aL.rotation.x = u.aR.rotation.x = -.4; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); }
    if (t > BLAST + .3) { const kb = eo(seg(t, BLAST + .3 + hash(i) * .3, BLAST + .7 + hash(i) * .3)); g.rotation.x = -1.45 * kb; g.position.z -= 1.2 * kb; g.position.y = .1 * kb; u.aL.rotation.x = u.aR.rotation.x = -2.8 * kb; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); } });
  // okul zili
  zil2.rotation.z = t > ZIL && t < ZIL + 3 ? Math.sin(t * 60) * .25 : 0; winS.forEach((m, i) => m.position.x += 0); if (t > BLAST && t < FAINT) winS.forEach((m, i) => m.rotation.z = Math.sin(t * 40 + i) * .06); else winS.forEach(m => m.rotation.z = 0);
  // ===== müdür =====
  if (t > MUDUR && !inGar) { HC.root.visible = true; HC.root.scale.setScalar(1.13); const k = seg(t, MUDUR, 35.7); const mx = X2 + 2.6, mz = -3.9; stand(HC, lerp(X2 + 2.5, mx, k), lerp(-9.6, mz, k), k < 1 ? 0 : -.25); if (k < 1) HC.walk(t, 8, .5);
    HC.face('angry'); if (t > KAPAT && t < OFF) { talk(HC, KAPAT, 37.4, 'angry'); HC.armR.rotation.x = -1.6; HC.armR.rotation.z = Math.sin(t * 10) * .3; HC.armL.rotation.x = -2.5; }
    if (t > OFF && t < BLAST) HC.face('relaxed'); if (t > BLAST && t < FAINT) { HC.face('shock'); HC.root.rotation.z = Math.sin(t * 9) * .1; HC.armL.rotation.x = HC.armR.rotation.x = -2.6; }
    if (t > FAINT) { const fk = eo(seg(t, FAINT, FAINT + .5)) * (1 - eo(seg(t, UP, UP + .4))); HC.root.rotation.x = -1.45 * fk; HC.root.position.y = .15 * fk; HC.face(t > UP ? 'shock' : 'happy'); HC.armL.rotation.x = HC.armR.rotation.x = -2.8 * fk;
      if ((t > SHK1 && t < SHK1 + .25) || (t > SHK2 && t < SHK2 + .25)) { HC.root.position.y += .35; HC.face('shock'); }
      if (t > UP) { sparkS.forEach((s, i) => { if (i > 5) return; const hp = HC.headPos(); const a = t * 4 + i * 1.05; s.visible = true; s.position.set(hp.x + Math.cos(a) * .6, hp.y + .55, hp.z + Math.sin(a) * .6); s.scale.setScalar(.26); }); } } }
  // ===== ambulans + doktor =====
  if (t > AMB && t < JSAY) { amb.visible = true; const k = eo(seg(t, AMB, DOC - .2)); amb.position.set(lerp(X2 + 70, X2 + 7.5, k), 0, 1.9); amb.rotation.set(0, -Math.PI / 2, 0); const on = Math.floor(t * 6) % 2; ambL[0].material.color.set(on ? '#ff2020' : '#550000'); ambL[1].material.color.set(on ? '#000a33' : '#2060ff'); ambGlow.intensity = 2.5; ambGlow.color.set(on ? '#ff2020' : '#2060ff'); ambGlow.position.set(amb.position.x, 3, 1.9); }
  if (t > DOC && t < JSAY) { DC.root.visible = true; const k = seg(t, DOC, 51.9); stand(DC, lerp(X2 + 6.2, X2 + 3.7, k), lerp(.6, -4.6, k), k < 1 ? Math.atan2(-2.5, -5.2) : -Math.PI / 2); if (k < 1) DC.walk(t, 12, .8); else { DC.face('angry'); DC.root.position.y = -.25; DC.armL.rotation.x = DC.armR.rotation.x = -1.3; pads.forEach((p, i) => { p.visible = true; p.position.copy(handPos(DC, i === 0)); }); if ((t > SHK1 && t < SHK1 + .25) || (t > SHK2 && t < SHK2 + .25)) { DC.armL.rotation.x = DC.armR.rotation.x = -.9; sparkS.forEach((s, i) => { if (i < 6) return; s.visible = true; s.position.copy(pads[i - 6].position).add(V3(0, .2, 0)); s.scale.setScalar(.5); }); } if (t > UP) { DC.face('happy'); DC.root.position.y = 0; DC.armR.rotation.x = -2.6; pads.forEach(p => p.visible = false); } } }
  // ===== osuruk =====
  if (t > FART && t < BLAST) { const src = held(A, 0, .5, -.25); const ee = t - FART; fC.forEach((m, j) => { if (j > 18) return; const q = (ee * .8 + hash(j)) % 1; m.visible = true; m.position.copy(src).add(V3(-q * 1.2, q * .9, (hash(j * 3) - .5) * q)); m.scale.setScalar(.08 + q * .25); m.material.opacity = .6 * (1 - q); }); }
  if (t > BLAST && t < FAINT + .8) { const e = t - BLAST; const c0 = V3(cx - 1.4, 1.4, cz); [0, .8, 1.6].forEach(o => { const e2 = e - .38 - o; if (e2 > 0 && e2 < 1.0) rings.forEach((r, i) => { if (i > 2) return; const q = e2 + i * .15; if (q > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, 0, 0); r.position.copy(c0); r.scale.setScalar(.5 + q * 9); r.material.opacity = .8 * (1 - q); }); });
    fC.forEach((m, j) => { const q = (e * .35 + hash(j)) % 1; const a = hash(j * 3) * Math.PI * 2; m.visible = true; m.position.set(c0.x + Math.cos(a) * q * 11, .3 + hash(j * 5) * 3 * q, c0.z - 3 + Math.sin(a) * q * 7); m.scale.setScalar(.3 + q * 1.1); m.material.opacity = .5 * (1 - q) * (1 - seg(t, FAINT, FAINT + .8)); }); shk = Math.max(shk, .05 * Math.max(0, Math.sin(e * 7.8))); }
  // ===== kamera =====
  if (t < BIND) { cam.set(GX + 2.8, 2.0, 20.0); look.set(GX - .8, 1.2, 12.8); fov = 54; }
  else if (t < DROP) { cam.set(GX + 3.5, 1.9, 17.5); look.set(GX - .3, 1.2, 12.5); fov = 54; }
  else if (t < PATLA) { cam.set(STX + 5.5, .8, 6); look.set(STX, 1.4 + cy * .5, -1.8); fov = 62; }
  else if (t < TITRE) { cam.set(STX + 1.3, 1.9, -6.2); look.set(STX - .2, 1.7, -2.2); fov = 52; }
  else if (t < 17.86) { const a = (t - TITRE) * .45; cam.set(STX + 7 * Math.sin(a), 2.2, -1.8 + 7 * Math.cos(a)); look.set(STX, 1.2, -1.8); fov = 56; }
  else if (t < HONK) { cam.set(STX + 6, 2.4, 4.0); look.set(STX - 6, 2.0, -1.8); fov = 56; }
  else if (t < SHOCK) { const tx = tir.position.x; cam.set(tx + 9, 3.2, 3.5); look.set(tx + 4.5, 2.6, -1.8); fov = 54; }
  else if (t < DRIVE) { cam.set(STX - 9, 2.6, 6.8); look.set(STX - 9, 1.4, -1.8); fov = 78; }
  else if (t < 28.1) { cam.set(cx - 7, 2.2, 5); look.set(cx + 3, 1.2, -1.8); fov = 56; }
  else if (t < MUDUR) { cam.set(X2 - 1, 3.2, 10); look.set(X2 + 1, 2.2, -7); fov = 60; }
  else if (t < KAPAT) { cam.set(X2 + 1, 2.4, 6.5); look.set(X2 + 2, 1.6, -4); fov = 56; }
  else if (t < OFF) closeF(HC);
  else if (t < FART) { const h = A.headPos(); cam.set(h.x + 1.0, h.y - .1, h.z + 1.0); look.set(h.x + .1, h.y - .3, h.z); fov = 48; }
  else if (t < BLAST) { const h = A.headPos(); cam.set(h.x + 1.6, h.y, h.z + 1.8); look.set(h.x, h.y - .4, h.z - .3); fov = 50; }
  else if (t < FAINT) { cam.set(X2 - 3, 3.6, 13); look.set(X2, 1.5, -5); fov = 60; }
  else if (t < SOS) { cam.set(X2 + 5.5, 2.0, -.5); look.set(X2 + 2.6, 1.0, -4.6); fov = 56; }
  else if (t < AMB) { const h = A.headPos(); cam.set(h.x + 1.0, h.y - .1, h.z + 1.0); look.set(h.x + .2, h.y - .35, h.z); fov = 48; }
  else if (t < 51.9) { cam.set(X2 + 4, 3.0, 10.5); look.set(X2 + 3.5, 1.2, -2.5); fov = 58; }
  else if (t < JSAY) { cam.set(X2 + 6.0, 1.9, -.2); look.set(X2 + 3.0, .7, -4.6); fov = 54; }
  else if (t < 0) { look.set(X2 + 3.5, 1.2, -2.5); fov = 58; }
  else if (t < ASH) { const h = J.headPos(); cam.set(h.x + 1.4, h.y - .05, h.z + .5); look.set(h.x, h.y - .3, h.z); fov = 48; }
  else { const h = A.headPos(); cam.set(h.x + 1.3, h.y - .05, h.z + .9); look.set(h.x, h.y - .3, h.z); fov = 48; }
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
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>BASS ARABA 🔊🚗'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#b06cff'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'ARABADA BAS AÇIP OSURAN<br>ARKADAŞINA GÖNDER 🔊💨'); setHTML(el.small, 'korna: yenildi · müdür: kurtarıldı · hoparlör: abdullah'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#b06cff'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > PATLA && t < PATLA + .15) { fl = Math.max(fl, .3); fcol = '#fff'; }
  if ((t > SHK1 && t < SHK1 + .1) || (t > SHK2 && t < SHK2 + .1) || (t > DROP && t < DROP + .12)) { fl = Math.max(fl, .35); fcol = '#ffffff'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
