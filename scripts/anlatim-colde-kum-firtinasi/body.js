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
// ===== ÇÖL ARABASI =====
const bgy = new THREE.Group(); scene.add(hid(bgy)); const bWh = [];
{ const R = C('#d63a3a'), K = C('#222'), M = C('#9a9a9a');
  block(bgy, R, 3.0, .32, 1.5, 0, .75, 0); const nz = block(bgy, R, .9, .3, 1.3, 1.55, .85, 0); nz.rotation.z = -.35; block(bgy, K, .5, .2, 1.4, -1.45, 1.0, 0);
  block(bgy, C('#333'), .7, .5, .55, -.15, 1.05, .38); block(bgy, C('#333'), .7, .5, .55, -.15, 1.05, -.38); block(bgy, C('#333'), .12, .6, .5, -.5, 1.3, .38); block(bgy, C('#333'), .12, .6, .5, -.5, 1.3, -.38);
  [.72, -.72].forEach(z => { block(bgy, M, .09, 1.75, .09, -.75, 1.75, z); block(bgy, M, .9, .09, .09, -.35, 2.6, z); const d = block(bgy, M, .09, 1.2, .09, .1, 2.05, z); d.rotation.z = .45; }); block(bgy, M, .09, .09, 1.5, -.75, 2.6, 0);
  block(bgy, K, .06, .5, .06, .55, 1.15, .38); const sw = new THREE.Mesh(new THREE.TorusGeometry(.16, .03, 6, 12), K); sw.position.set(.5, 1.42, .38); sw.rotation.y = Math.PI / 2; sw.rotation.x = .5; bgy.add(sw);
  block(bgy, C('#ffd84a'), .06, .18, .3, 1.98, .9, .45); block(bgy, C('#ffd84a'), .06, .18, .3, 1.98, .9, -.45);
  [[-1.05, .95], [-1.05, -.95], [1.1, .95], [1.1, -.95]].forEach(([x, z]) => { const w = new THREE.Group(); w.position.set(x, .55, z); bgy.add(w); const cy = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .42, 14), C('#151515')); cy.rotation.x = Math.PI / 2; w.add(cy); block(w, C('#bbbbbb'), .7, .14, .44, 0, 0, 0); bWh.push(w); });
  const lb = pixTex(128, 40, g => { g.fillStyle = '#d63a3a'; g.fillRect(0, 0, 128, 40); g.fillStyle = '#fff'; g.font = '900 28px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BRO 🏜️', 64, 22); }, true); plane(bgy, new THREE.MeshBasicMaterial({ map: lb }), 1.1, .3, .1, .76, .76); }
// ===== ÇÖL =====
const dsG = new THREE.Group(); dsG.position.set(DSX, 0, 0); scene.add(hid(dsG));
const dSand = pixTex(16, 16, (g, w, h) => noisy(g, w, h, [232, 196, 128], 22)); dSand.wrapS = dSand.wrapT = THREE.RepeatWrapping; dSand.repeat.set(400, 400);
const dunM = L(dSand), dunM2 = new THREE.MeshLambertMaterial({ color: '#d9ad6a' });
{ block(dsG, dunM, 3000, .4, 3000, 0, -.2, 0); const sg = new THREE.SphereGeometry(1, 16, 10);
  for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(sg, i % 2 ? dunM2 : dunM); const z = (hash(i * 3) > .5 ? 1 : -1) * (16 + hash(i * 5) * 160), x = (hash(i * 7) - .5) * 500; m.position.set(x, -1.5, z); m.scale.set(14 + hash(i) * 26, 5 + hash(i * 11) * 9, 10 + hash(i * 13) * 18); dsG.add(m); }
  for (let k = 0; k < 5; k++) { const m = new THREE.Mesh(sg, dunM); m.position.set(-26 + k * 8, -.35, 0); m.scale.set(2.2, .75, 3.5); dsG.add(m); }
  for (let i = 0; i < 26; i++) { const x = (hash(i * 17) - .5) * 160, z = (hash(i * 19) > .5 ? 1 : -1) * (9 + hash(i * 23) * 50); const h = 1.6 + hash(i) * 1.6, CG = C(i % 2 ? '#3f8f3f' : '#4fa04f'); block(dsG, CG, .45, h, .45, x, h / 2, z); block(dsG, CG, .3, .7, .3, x + .45, h * .55, z); block(dsG, CG, .3, .5, .3, x + .58, h * .55 + .45, z); block(dsG, CG, .3, .6, .3, x - .45, h * .4, z); block(dsG, CG, .3, .45, .3, x - .58, h * .4 + .45, z); }
  const sn = new THREE.Mesh(new THREE.SphereGeometry(9, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff1a0', fog: false })); sn.position.set(-30, 48, -150); dsG.add(sn); const sg2 = new THREE.Mesh(new THREE.SphereGeometry(14, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffd060', transparent: true, opacity: .35, fog: false })); sg2.position.copy(sn.position); dsG.add(sg2); }
// vaha (serap)
const oas = new THREE.Group(); scene.add(hid(oas)); const oaM = [];
{ const mk = c => { const m = new THREE.MeshLambertMaterial({ color: c, transparent: true }); oaM.push(m); return m; };
  const w = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, .08, 24), mk('#3aa8e8')); w.position.y = .05; oas.add(w); const gr = new THREE.Mesh(new THREE.CylinderGeometry(8.4, 8.4, .06, 24), mk('#5fae3f')); gr.position.y = .03; oas.add(gr);
  const TR = mk('#8b5a2b'), LF = mk('#2e9d4f'); [[-6, -3], [6, -2], [-3, -7], [4, -7.5]].forEach(([x, z]) => { for (let k = 0; k < 7; k++) block(oas, TR, .35, .6, .35, x + k * .07, .3 + k * .58, z); for (let k = 0; k < 6; k++) { const lf = block(oas, LF, 2.2, .1, .5, x + .4 + Math.cos(k * 1.05) * .9, 4.2, z + Math.sin(k * 1.05) * .9); lf.rotation.y = -k * 1.05; lf.rotation.z = .3; } }); }
// deve
const cml = new THREE.Group(); scene.add(hid(cml)); const cLeg = []; let cNeck, cHead, cJaw;
{ const CM = C('#c89a5a'), CD = C('#a87a40');
  block(cml, CM, 2.0, .9, .9, 0, 2.0, 0); block(cml, CD, .9, .6, .75, -.1, 2.7, 0); block(cml, CM, .4, .4, .3, -1.1, 2.05, 0);
  [[.7, .3], [.7, -.3], [-.7, .3], [-.7, -.3]].forEach(([x, z]) => { const l = new THREE.Group(); l.position.set(x, 1.6, z); cml.add(l); block(l, CM, .22, 1.6, .22, 0, -.8, 0); block(l, CD, .3, .1, .3, 0, -1.58, 0); cLeg.push(l); });
  cNeck = new THREE.Group(); cNeck.position.set(.85, 2.2, 0); cml.add(cNeck); block(cNeck, CM, .32, 1.2, .32, 0, .6, 0);
  cHead = new THREE.Group(); cHead.position.set(0, 1.2, 0); cNeck.add(cHead); block(cHead, CM, .75, .36, .36, .25, .05, 0); block(cHead, CD, .12, .16, .1, -.05, .3, .12); block(cHead, CD, .12, .16, .1, -.05, .3, -.12);
  block(cHead, C('#111'), .08, .08, .02, .15, .12, .19); block(cHead, C('#111'), .08, .08, .02, .15, .12, -.19); block(cHead, C('#fff'), .04, .04, .02, .17, .14, .2);
  cJaw = new THREE.Group(); cJaw.position.set(.1, -.12, 0); cHead.add(cJaw); block(cJaw, CD, .55, .12, .3, .28, -.04, 0); }
// efekt havuzları
const puf = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), bM('#ffffff')); scene.add(m); puf.push(hid(m)); }
const stm = []; for (let i = 0; i < 150; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: i % 3 ? '#d9b070' : '#c49050', transparent: true })); scene.add(m); stm.push(hid(m)); }
const swd = []; for (let i = 0; i < 10; i++) swd.push(hid(block(scene, new THREE.MeshBasicMaterial({ color: '#7fd0ff' }), .07, .11, .07, 0, 0, 0)));
const sparkS = []; for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#ffe08a' })); scene.add(s); sparkS.push(hid(s)); }
const btl = new THREE.Group(); scene.add(hid(btl)); block(btl, new THREE.MeshLambertMaterial({ color: '#8fd8ff', transparent: true, opacity: .7 }), .16, .4, .16, 0, 0, 0); block(btl, C('#2e86de'), .09, .08, .09, 0, .24, 0);
// tablet
const tab = new THREE.Group(); scene.add(hid(tab)); const tabC = kCan(160, 100); block(tab, C('#222'), .5, .34, .03, 0, 0, 0); { const m = new THREE.MeshBasicMaterial({ map: tabC.t, side: THREE.DoubleSide }); plane(tab, m, .46, .3, 0, 0, .017); plane(tab, m, .46, .3, 0, 0, -.017, Math.PI); }
tabC.draw('j', (g, W, H) => { txtS(g, W, H, '#ff7ac8', [['JENNY', 34], ['MOD 💖', 26]]); });
// araba yolu
const X0 = DSX - 30 + 42.56 + 4.8;
const bxD = t => { if (t < 9.0) return DSX - 30 + 16 * (t - 6.34); const u = Math.min(t - 9, .6); return DSX - 30 + 42.56 + 16 * (u - u * u / 1.2); };
CAPS_PLACEHOLDER
const GAR = 2.72, JMP = 6.34, STK = 8.96, SUN = 10.88, JS1 = 12.7, OAS = 15.94, RUN = 17.96, SRP = 19.68, CML = 21.2, EAT = 22.82, ASAY = 25.14, MAD = 28.68, FART = 30.87, STORM = 33.22, LIFT = 35.64, SPIT = 37.96, JSAY = 40.58, ASH = 43.5, ENDC = 45.3;
const STAMPS2 = [[GAR + .9, '🔧🏜️', '#ffd84a'], [JMP + .3, 'VIIIIN 💨', '#ffb347'], [9.9, 'GÖMÜLDÜ 😩', '#ffb347'], [OAS + .7, '🌴💧✨', '#7fd0ff'], [20.0, 'SERAP 🤡', '#ff6b6b'], [24.05, 'HAM! 🐪', '#ffd84a'], [FART + .3, 'OSSSSSS 💨', '#9ccf5a'], [STORM + .3, '🌪️🌪️🌪️', '#e0b070'], [39.35, 'PÜH! 🐪💦', '#7fd0ff']];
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
  const sc = t < GAR ? 'd' : t < JMP - .1 ? 'g' : 'd';
  const SEAT = (c, lz) => { bgy.updateMatrixWorld(true); c.root.position.copy(bgy.localToWorld(V3(-.15, .78, lz))); c.root.rotation.y = bgy.rotation.y + Math.PI / 2; c.root.rotation.x = 0; c.sit(); };
  const PA = V3(X0 - 3.2, 0, 2.4), PJ = V3(X0 - 4.7, 0, 2.2);
  const stand = (c, p, yaw) => { c.root.position.copy(p); c.root.rotation.y = yaw; };
  const talk = (c, a, b) => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : 'happy');
  A.root.visible = J.root.visible = true; bgy.visible = true; let spin = 0;
  // ================= GARAJ =================
  if (sc === 'g') { gar.visible = true; lights('#8fd0ff', null, .85, .75, V3(GX + 6, 14, 18), V3(GX, 0, 10)); bgy.position.set(GX, 0, 12.5); bgy.rotation.set(0, 0, 0);
    A.root.position.set(GX - 2.8, 0, 15.0); J.root.position.set(GX - 1.8, 0, 15.3); A.root.rotation.y = .4; J.root.rotation.y = .2; A.face('happy'); J.face('happy'); if (t > 4.4) { A.armL.rotation.x = A.armR.rotation.x = -1.3 + Math.abs(Math.sin(t * 9)) * .3; J.armL.rotation.x = J.armR.rotation.x = -2.8; J.armL.rotation.z = Math.sin(t * 10) * .3; }
    U.root.visible = true; U.root.position.set(GX + 1.4, 0, 14.0); U.root.rotation.y = t < 4.4 ? Math.PI * .85 : -.2; U.face(t < 4.4 ? 'relaxed' : 'happy'); U.armR.rotation.x = t < 4.4 ? -1.3 + Math.sin(t * 20) * .2 : -2.6; wrn.visible = true; wrn.position.copy(handPos(U, true)); wrn.quaternion.copy(U.root.quaternion);
    if (t < 4.4) sparkS.forEach((s, i) => { const ph = (t * 4 + hash(i)) % 1; s.visible = true; s.position.set(GX + 1.0 + (hash(i * 3) - .5) * ph, .9 + ph * .6, 13.3 + (hash(i * 7) - .3) * ph * .6); s.scale.setScalar(.15 * (1 - ph) + .05); });
    cam.set(GX + 2.8, 2.0, 20.0); look.set(GX - .3, 1.2, 12.8); fov = 54; }
  // ================= ÇÖL =================
  if (sc === 'd') { dsG.visible = true; const stormK = t > STORM ? seg(t, STORM, STORM + 1.2) * (1 - seg(t, 37.3, 38.2)) : 0;
    lights('#9fd4f0', new THREE.Fog(stormK > .02 ? '#d8b47a' : '#f2dcae', lerp(80, 4, stormK), lerp(500, 45, stormK)), .95, .9, V3(DSX + 30, 40, 40), V3(DSX, 0, 0)); filt = `saturate(1.25) contrast(1.06) sepia(${.12 + .35 * stormK})`;
    // araba
    let bx, by = 0, bp = 0, br = 0;
    if (t < GAR) { bx = DSX - 100 + 14 * t; by = Math.abs(Math.sin(t * 6)) * .08; spin = t * 14 / .55; }
    else if (t < STK + .1) { bx = bxD(t); const ph = (bx - (DSX - 26)) / 8; by = t < 9.0 ? 1.5 * Math.abs(Math.sin(Math.PI * ph)) : 0; bp = t < 9.0 ? -.18 * Math.cos(Math.PI * ph) * Math.sign(Math.sin(Math.PI * ph)) : 0; spin = bx / .55; }
    else { bx = bxD(t); spin = bx / .55 + (t < 10.4 ? Math.sin(t * 40) * .5 : 0); const k = seg(t, 9.4, 10.0); by = -.45 * k; bp = -.12 * k; br = .05 * k; if (t > 9.4 && t < 10.4) shk = .02; }
    if (t > LIFT && t < 37.5) { const k = seg(t, LIFT + .15, 36.6), k2 = seg(t, 36.6, 37.2); by = -.45 + 4.2 * eo(k) - 3.75 * (k2 * k2); bp = Math.sin(t * 5) * .3 * (1 - k2); }
    if (t >= 37.2) { by = 0; bp = 0; br = 0; }
    bgy.position.set(bx, by, 0); bgy.rotation.set(br, (t > LIFT && t < 37.2 ? (t - LIFT) * 6 * (1 - seg(t, 36.6, 37.2)) : 0), bp); bWh.forEach(w => w.rotation.z = -spin);
    const b = bgy.position.clone();
    if (t < 37.2 && t > STK + .4 && t < 10.6) puf.forEach((m, i) => { const ph = (t * 2 + hash(i)) % 1; m.visible = true; m.material.color.set('#e0bf80'); m.position.set(b.x + (i % 2 ? 1.1 : -1.05) + (hash(i * 3) - .5) * ph * 2, .2 + ph * 1.2 - ph * ph, (i % 4 < 2 ? 1 : -1) * (.95 + ph * 1.4)); m.scale.setScalar(.12 + ph * .25); m.material.opacity = .8 * (1 - ph); });
    if (t < STK + .9) { puf.forEach((m, i) => { if (i > 23) return; const ph = (t * 3 + hash(i)) % 1; m.visible = true; m.material.color.set('#e8c890'); m.position.set(b.x - 1.4 - ph * 3.5, .2 + ph * .9, (i % 2 ? 1 : -1) * (.95 + ph * .8)); m.scale.setScalar(.15 + ph * .4); m.material.opacity = .7 * (1 - ph); }); }
    // karakterler
    A.face('happy'); J.face('happy');
    if (t < SUN) { SEAT(A, .38); SEAT(J, -.38); if (t < STK) { A.armR.rotation.x = -2.8; A.armR.rotation.z = Math.sin(t * 10) * .3; J.armL.rotation.x = J.armR.rotation.x = -2.8; if (t > JMP) { A.face('shock'); A.armL.rotation.x = -2.8; } } else { A.face('shock'); J.face('scared'); A.armL.rotation.x = A.armR.rotation.x = -1.5; } }
    else if (t < OAS) { stand(A, PA, 0); stand(J, PJ, t > JS1 ? 0 : .2); A.face('scared'); J.face(t > JS1 ? (t > 14.0 && t < 15.4 && Math.floor(t * 7) % 2 ? 'talk' : 'scared') : 'scared'); A.root.rotation.z = Math.sin(t * 3) * .04; J.root.rotation.z = -Math.sin(t * 3) * .04;
      A.armR.rotation.x = -2.2; A.armR.rotation.z = -.4; if (t < JS1) { J.armL.rotation.x = -2.2; J.armL.rotation.z = .4; }
      swd.forEach((m, i) => { const c = i % 2 ? A : J; const h = c.headPos(); const ph = (t * 1.3 + hash(i)) % 1; m.visible = true; m.position.set(h.x + (hash(i * 3) - .5) * .5, h.y + .2 - ph * 1.2, h.z + .3); });
      if (t > 13.9) { btl.visible = true; J.armR.rotation.x = -2.4; btl.position.copy(handPos(J, true)).add(V3(0, .3, .1)); btl.rotation.set(0, 0, Math.PI); const dk = (t - 14.6) % 1.2; if (dk > 0) { swd[0].position.copy(btl.position).add(V3(0, -.3 - dk * dk * 4, 0)); } } }
    else if (t < CML) { oas.visible = true; oas.position.set(X0 - 3.9, 0, -34); const fade = 1 - seg(t, 19.8, 20.3); oaM.forEach(m => m.opacity = fade * (.85 + Math.sin(t * 9) * .1)); oas.scale.set(1 + Math.sin(t * 6) * .03, 1 + Math.sin(t * 7.3) * .05, 1); oas.visible = fade > .01;
      const rk = seg(t, RUN, 20.0); const rz = -10.5 * rk; stand(A, V3(PA.x + .2, 0, PA.z + rz), Math.PI); stand(J, V3(PJ.x - .2, 0, PJ.z + rz), Math.PI); A.face('happy'); J.face('happy');
      if (t < RUN) { A.armR.rotation.x = -2.6; J.armL.rotation.x = -2.6; A.root.position.y = J.root.position.y = Math.abs(Math.sin(t * 8)) * .15; }
      else if (t < 20.0) { A.walk(t, 14, .8); J.walk(t + .2, 14, .8); }
      else { const fk = eo(seg(t, 20.0, 20.35)); A.root.rotation.x = J.root.rotation.x = 1.45 * fk; A.face('shock'); J.face('shock'); A.armL.rotation.x = A.armR.rotation.x = J.armL.rotation.x = J.armR.rotation.x = -2.9 * fk;
        if (t > 20.25) puf.forEach((m, i) => { const ph = clamp((t - 20.25) * 1.5 + hash(i) * .2); m.visible = ph < 1; m.material.color.set('#e0bf80'); const c = i % 2 ? A : J; m.position.copy(c.root.position).add(V3((hash(i * 3) - .5) * 2 * ph, .2 + Math.sin(ph * Math.PI) * .8, -1.2 + (hash(i * 5) - .5) * 2 * ph)); m.scale.setScalar(.12 + ph * .2); m.material.opacity = .8 * (1 - ph); }); } }
    else { stand(A, PA, 0); stand(J, PJ, .25); A.face('happy'); J.face('relaxed');
      // tablet
      const tabOn = (t < 24.0) || (t > 39.7); const tabA = () => { A.armL.rotation.x = A.armR.rotation.x = -1.25; A.armL.rotation.z = .25; A.armR.rotation.z = -.25; tab.visible = true; tab.position.copy(held(A, 0, 1.62, .55)); tab.scale.setScalar(1.6); tab.quaternion.copy(A.root.quaternion); tab.rotateX(.25); };
      if (tabOn) tabA();
      // deve
      cml.visible = true; cml.rotation.set(0, Math.PI, 0); let cx = X0 - .8, th = .25, jaw = 0; cLeg.forEach(l => l.rotation.z = 0);
      if (t < 23.25) { const k = seg(t, CML + .1, 23.25); cx = lerp(X0 + 14, X0 - .8, k); if (k < 1) cLeg.forEach((l, i) => l.rotation.z = Math.sin(t * 9 + (i % 2) * Math.PI + (i > 1 ? 1 : 0)) * .45); cml.position.y = Math.abs(Math.sin(t * 9)) * .05 * (1 - k); }
      if (t > 23.25 && t < 24.6) { th = .25 + 1.25 * eo(seg(t, 23.25, 23.75)) * (1 - seg(t, 24.2, 24.6)); jaw = t > 23.7 && t < 24.3 ? -Math.abs(Math.sin((t - 23.7) * 14)) * .5 : 0; if (t > 23.8 && t < 24.0) tabA(); }
      if (t > 24.6 && t < MAD) jaw = -Math.abs(Math.sin(t * 7)) * .25;
      if (t > STORM && t < 37.6) { cLeg.forEach((l, i) => l.rotation.z = (i < 2 ? .35 : -.35)); cml.rotation.z = Math.sin(t * 7) * .06; th = -.1; jaw = -.3; }
      if (t > 38.3 && t < 39.6) { const k = seg(t, 38.3, 38.7); cml.position.y = Math.sin(k * Math.PI) * .9; th = -.2 + (t > 39.0 ? 1.0 * seg(t, 39.0, 39.25) : 0); jaw = t > 39.2 ? -.6 : -.2; }
      if (t > 39.6) { th = .4; jaw = 0; }
      cml.position.x = cx; cml.position.z = PA.z + .55; if (t < 38.3 || t > 39.6) cml.position.y = t < 23.25 ? cml.position.y : 0; cNeck.rotation.z = -th; cHead.rotation.z = th; cJaw.rotation.z = jaw;
      // tükürük: tablet uçar
      if (t > 39.2 && t <= 39.7) { cml.updateMatrixWorld(true); const m0 = cHead.localToWorld(V3(.6, 0, 0)), m1 = held(A, 0, 1.62, .55); const k = seg(t, 39.2, 39.7); tab.visible = true; tab.position.lerpVectors(m0, m1, k); tab.position.y += Math.sin(k * Math.PI) * 1.2; tab.scale.setScalar(1.6); tab.rotation.set(t * 14, t * 9, 0); }
      if (t > 39.2 && t < 40.2) puf.forEach((m, i) => { if (i > 14) return; const ph = clamp((t - 39.2) * 1.6 + hash(i) * .2); m.visible = ph < 1; m.material.color.set('#bfe8ff'); m.position.copy(tab.position).add(V3((hash(i * 3) - .5) * ph, (hash(i * 5) - .5) * ph, (hash(i * 7) - .5) * ph)); m.scale.setScalar(.05 + ph * .07); m.material.opacity = .9 * (1 - ph); });
      // A tepkileri
      if (t > 23.9 && t < MAD) { A.face(t < ASAY ? 'shock' : (t > 26.3 && t < 28.2 && Math.floor(t * 7) % 2 ? 'talk' : 'angry')); A.armL.rotation.x = A.armR.rotation.x = -1.4; A.armL.rotation.z = .5; A.armR.rotation.z = -.5; if (t > 26.3) A.head.rotation.y = Math.sin(t * 11) * .15; J.face('shock'); }
      if (t > MAD && t < STORM) { A.face('angry'); J.face('scared'); const sh = t < FART ? .06 : 0; A.root.position.x += Math.sin(t * 50) * sh; A.armL.rotation.x = A.armR.rotation.x = -.3; A.armL.rotation.z = .6; A.armR.rotation.z = -.6;
        if (t < FART) puf.forEach((m, i) => { if (i > 15) return; const ph = (t * 2.2 + hash(i)) % 1; const h = A.headPos(); m.visible = true; m.material.color.set('#ffffff'); m.position.set(h.x + (i % 2 ? .35 : -.35) + (i % 2 ? 1 : -1) * ph * .4, h.y + .3 + ph * 1.2, h.z); m.scale.setScalar(.08 + ph * .2); m.material.opacity = .85 * (1 - ph); });
        if (t > FART - .4) { A.root.rotation.y = Math.PI / 2; A.face(t < FART + 1.2 ? 'shock' : 'angry'); } }
      if (t > FART) { const src = held(A, 0, .82, -.3); const bk = held(A, 0, .82, -1.3).sub(src).normalize(); const ee = t - FART; if (ee < 3) { fC.forEach((m, j) => { if (j > 44) return; const ph = (ee * .8 + hash(j)) % 1; m.visible = true; m.position.copy(src).addScaledVector(bk, ph * 4).add(V3(0, (hash(j * 3) - .5) * ph * 1.4 + ph * .5, (hash(j * 7) - .5) * ph * 1.8)); m.scale.setScalar(.15 + ph * .6); m.material.opacity = .7 * (1 - ph) * (1 - seg(ee, 2.4, 3)); });
        if (ee < 1.3) rings.forEach((r, i) => { const q2 = ee * .9 + i * .12; if (q2 > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, 0, Math.PI / 2); r.position.copy(src).addScaledVector(bk, q2 * 1.6); r.scale.setScalar(.3 + q2 * 1.6); r.material.opacity = .8 * (1 - q2); }); } if (ee < .6) shk = Math.max(shk, .06); }
      if (t > STORM && t < 38.2) { A.root.rotation.y = t * 3; A.armL.rotation.x = A.armR.rotation.x = -2.8; A.face('angry'); J.face('scared'); J.root.rotation.z = Math.sin(t * 8) * .12; J.armL.rotation.x = J.armR.rotation.x = -2.6; shk = Math.max(shk, .03 * stormK); }
      if (stormK > .01) stm.forEach((m, i) => { const a = hash(i) * 6.283 + t * (2.5 + hash(i * 3) * 2.5); const r = (.8 + hash(i * 5) * 7) * (.4 + .6 * stormK); const y = hash(i * 7) * 8 * stormK; m.visible = true; m.position.set(PA.x + Math.cos(a) * r, y, PA.z - 1 + Math.sin(a) * r * .8); const s = .12 + hash(i * 11) * .3; m.scale.set(s, s, s); m.rotation.set(t * 3 + i, t * 2, 0); m.material.opacity = Math.min(1, stormK * 1.5); });
      if (t > 38.2 && t < SPIT + 2) { A.face('shock'); A.root.rotation.y = 0; }
      if (t > 39.7) { A.face('happy'); J.face('happy'); A.root.rotation.y = 0; }
      if (t > JSAY) { J.root.rotation.y = 0; talk(J, 41.7, 44.6); J.armR.rotation.x = -1.6; J.armR.rotation.z = .4; }
      if (t > ASH) { shades.visible = true; A.face('happy'); A.armL.rotation.set(0, 0, 0); A.armR.rotation.set(-2.9, 0, -.2); tab.visible = true; tab.position.copy(handPos(A, true)).add(V3(0, .35, .05)); tab.quaternion.copy(A.root.quaternion); tab.scale.setScalar(1.6); } }
    // kamera
    if (t < GAR) { cam.set(b.x - 6.5, 2.4, 7.5); look.set(b.x + 1, 1.0, 0); fov = 55; }
    else if (t < STK) { cam.set(b.x - 3.0, 1.6, 9.0); look.set(b.x + 2.5, 1.5, 0); fov = 56; }
    else if (t < SUN) { cam.set(X0 + 4.5, 2.2, 7.5); look.set(X0, .9, 0); fov = 54; }
    else if (t < JS1) { cam.set(X0 - 2.6, 1.15, 6.2); look.set(X0 - 5.5, 4.8, -10); fov = 62; }
    else if (t < OAS) { const h = J.headPos(); cam.set(h.x + .2, h.y - .05, h.z + 1.6); look.set(h.x, h.y - .3, h.z); fov = 50; }
    else if (t < CML) { const cz = Math.min(A.root.position.z, J.root.position.z); if (t < 20.0) { cam.set(X0 - 4.0, 3.3, cz + 6.0); look.set(X0 - 3.9, 1.0, cz - 24); } else { cam.set(X0 - 1.4, 1.6, cz + 3.2); look.set(X0 - 3.9, .5, cz - 1); } fov = 56; }
    else if (t < EAT) { cam.set(X0 - 1.5, 2.6, 11.5); look.set(X0 - 1.2, 1.4, 2.6); fov = 56; }
    else if (t < ASAY) { cam.set(X0 - 1.5, 2.0, 7.4); look.set(X0 - 2.2, 1.6, 2.8); fov = 52; }
    else if (t < MAD) { const h = A.headPos(); cam.set(h.x + .2, h.y - .05, h.z + 1.6); look.set(h.x, h.y - .3, h.z); fov = 50; }
    else if (t < FART - .4) { cam.set(PA.x + .6, 1.8, PA.z + 3.8); look.set(PA.x, 1.6, PA.z); fov = 52; }
    else if (t < STORM) { cam.set(PA.x + .5, 2.2, PA.z + 8.5); look.set(PA.x - .6, 1.2, PA.z); fov = 56; }
    else if (t < 37.6) { cam.set(X0 - 1.5, 3.8, 16); look.set(X0 - 2, 2.4, 0); fov = 58; }
    else if (t < JSAY) { cam.set(X0 - 1.6, 2.2, 9.0); look.set(X0 - 1.8, 1.6, 2.6); fov = 54; }
    else if (t < ASH) { const h = J.headPos(); cam.set(h.x - .2, h.y - .05, h.z + 1.6); look.set(h.x, h.y - .3, h.z); fov = 50; }
    else { const h = A.headPos(); cam.set(h.x + .3, h.y + .1, h.z + 3.0); look.set(h.x + .25, h.y - .15, h.z); fov = 50; } }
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
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>ÇÖLDE 🏜️🐪'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#ffb347'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'ÇÖLDE BİLE OSURAN<br>ARKADAŞINA GÖNDER 🏜️💨'); setHTML(el.small, 'su: 0 · deve: korktu · kum fırtınası: abdullah'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ffb347'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > 20.0 && t < 20.2) { fl = Math.max(fl, .3); fcol = '#fff'; }
  if (t > 37.1 && t < 37.3) { fl = Math.max(fl, .35); fcol = '#ffe0a0'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
