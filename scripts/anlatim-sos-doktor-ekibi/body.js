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
const SNX = GX + 48000; const C3 = (x, y, z) => V3(SNX + x, y, z);
const clG = new THREE.Group(); clG.position.set(SNX, 0, 0); scene.add(hid(clG));
let clkH, door;
{ const WD = L(pixTex(16, 16, (g, w, h) => { g.fillStyle = '#b8864e'; g.fillRect(0, 0, w, h); g.fillStyle = '#a0743e'; for (let y = 0; y < 16; y += 4) g.fillRect(0, y, 16, 1); })); WD.map.wrapS = WD.map.wrapT = THREE.RepeatWrapping; WD.map.repeat.set(8, 8);
  const WL = C('#e8e0c8'), WL2 = C('#9fc4a8');
  block(clG, WD, 15, .2, 13.5, 0, -.1, .75); block(clG, WL, 15, 4.5, .3, 0, 2.25, -5.6); block(clG, WL, .3, 4.5, 13.5, -7.5, 2.25, .75); block(clG, WL, .3, 4.5, 13.5, 7.5, 2.25, .75);
  block(clG, WL2, 14.9, 1.1, .32, 0, .55, -5.58); block(clG, WL2, .32, 1.1, 13.4, -7.48, .55, .75); block(clG, WL2, .32, 1.1, 13.4, 7.48, .55, .75); block(clG, C('#f4f4f4'), 15, .2, 13.5, 0, 4.5, .75);
  for (let i = 0; i < 3; i++) { block(clG, new THREE.MeshBasicMaterial({ color: '#fffbe8' }), 2.4, .06, .4, -4 + i * 4, 4.37, .5); block(clG, new THREE.MeshBasicMaterial({ color: '#bfe6ff' }), .05, 1.8, 2.2, -7.33, 2.4, -3 + i * 3.5); }
  // tahta
  block(clG, C('#6b4423'), 6.4, 2.4, .1, 0, 2.2, -5.42); const bt = pixTex(320, 112, g => { g.fillStyle = '#24463a'; g.fillRect(0, 0, 320, 112); g.fillStyle = '#f4f4f4'; g.font = '900 44px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.fillText('SINAV 📝', 160, 50); g.font = '700 24px "DejaVu Sans",sans-serif'; g.fillText('SESSİZ OLUN! 🤫', 160, 92); }, true);
  plane(clG, new THREE.MeshBasicMaterial({ map: bt }), 6.1, 2.15, 0, 2.2, -5.36);
  block(clG, C('#8a5a2a'), 2.2, .9, 1.0, -4.5, .45, -4); block(clG, C('#6b4423'), 2.3, .08, 1.1, -4.5, .92, -4);
  // saat
  const ck = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .08, 20), C('#ffffff')); ck.rotation.x = Math.PI / 2; ck.position.set(4.5, 3.5, -5.4); clG.add(ck); clkH = block(clG, C('#111'), .04, .36, .02, 4.5, 3.5, -5.34); block(clG, C('#111'), .04, .25, .02, 4.5, 3.6, -5.34);
  // kapı
  block(clG, C('#4a2a14'), .1, 3.0, 1.8, 7.32, 1.5, -3.6); door = new THREE.Group(); door.position.set(7.3, 0, -4.5); clG.add(door); block(door, C('#8a5a2a'), .08, 2.8, 1.6, 0, 1.4, .8); block(door, C('#ffd84a'), .1, .1, .1, -.08, 1.4, 1.4); }
// sıralar (devrilebilir)
const DROWS = [-1.6, 1.0, 3.6], DCOLS = [-4.5, -1.5, 1.5, 4.5]; const deskG = [];
DROWS.forEach((z, r) => DCOLS.forEach((x, c) => { const g = new THREE.Group(); g.position.set(SNX + x, 0, z); scene.add(hid(g)); g.userData = { x, z, r, c };
  block(g, C('#c89a5a'), 2.4, .08, .8, 0, .78, -.55); block(g, C('#6b4423'), .08, .78, .7, -1.1, .39, -.55); block(g, C('#6b4423'), .08, .78, .7, 1.1, .39, -.55);
  [-.6, .6].forEach(dx => { block(g, C('#2e6b9e'), .6, .06, .55, dx, .45, 0); block(g, C('#2e6b9e'), .6, .6, .06, dx, .78, .28); block(g, C('#888'), .05, .45, .05, dx, .22, 0); block(g, new THREE.MeshBasicMaterial({ color: '#ffffff' }), .45, .01, .55, dx, .83, -.55); }); deskG.push(g); }));
// arka duvar tuğlaları
const bricks = []; { const WL3 = C('#e8e0c8'), WL4 = C('#9fc4a8'); for (let y = 0; y < 6; y++) for (let x = 0; x < 10; x++) { const m = block(scene, y < 2 && false ? WL4 : WL3, 1.5, .75, .3, 0, 0, 0); m.userData = { bx: -6.75 + x * 1.5, by: .375 + y * .75, hole: x >= 1 && x <= 3 && y <= 3 }; bricks.push(hid(m)); } }
// öğrenciler
const mkS = (shirt, skin, hair) => { const g = new THREE.Group(); scene.add(hid(g)); const sh = C(shirt);
  const lL = new THREE.Group(), lR = new THREE.Group(); lL.position.set(-.11, .5, 0); lR.position.set(.11, .5, 0); g.add(lL); g.add(lR); block(lL, C('#2c3e50'), .2, .5, .24, 0, -.25, 0); block(lR, C('#2c3e50'), .2, .5, .24, 0, -.25, 0);
  block(g, sh, .5, .6, .3, 0, .8, 0); const hd = new THREE.Group(); hd.position.y = 1.1; g.add(hd); block(hd, C(skin), .42, .42, .42, 0, .22, 0); block(hd, C(hair), .44, .12, .44, 0, .44, 0); block(hd, C('#111'), .06, .06, .02, -.1, .26, .22); block(hd, C('#111'), .06, .06, .02, .1, .26, .22);
  const mo = block(hd, C('#5a1a1a'), .14, .04, .02, 0, .12, .22);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, sh, .16, .55, .16, 0, -.25, 0); block(aR, sh, .16, .55, .16, 0, -.25, 0);
  g.userData = { aL, aR, lL, lR, hd, mo, ms: mo.scale.clone() }; return g; };
const SPOS = []; DROWS.forEach((z, r) => DCOLS.forEach((x, c) => [-.6, .6].forEach(dx => { if (r === 1 && (c === 1 || c === 2) && ((c === 1 && dx > 0) || (c === 2 && dx < 0))) return; if (c < 2 && r > 0) return; if (hash(x * 7 + z * 3 + dx) < .3) return; SPOS.push([x + dx, z]); })));
const stud = SPOS.map((p, i) => mkS(['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71', '#ff8ac8', '#e67e22', '#1abc9c'][i % 8], ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'][i % 4], ['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i % 4]));
// basur balonu + konfeti
const blon = hid(new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshLambertMaterial({ color: '#ff5a7a', emissive: '#3a0a10' }))); scene.add(blon);
const cnf = []; for (let i = 0; i < 50; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.12, .12, .03), new THREE.MeshBasicMaterial({ color: ['#ff5a7a', '#ffd84a', '#7dff5a', '#3bd1ff', '#ffffff'][i % 5], side: THREE.DoubleSide })); scene.add(m); cnf.push(hid(m)); }
// SOS cihazı
const sosT = pixTex(96, 48, g => { g.fillStyle = '#ffd84a'; g.fillRect(0, 0, 96, 48); g.fillStyle = '#b00000'; g.font = '900 34px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SOS', 48, 26); }, true);
const sos = new THREE.Group(); scene.add(hid(sos)); let sosBtn;
{ block(sos, C('#ffcc1a'), .3, .38, .1, 0, 0, 0); plane(sos, new THREE.MeshBasicMaterial({ map: sosT }), .24, .12, 0, .11, .051); sosBtn = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .05, 16), new THREE.MeshBasicMaterial({ color: '#c01010' })); sosBtn.rotation.x = Math.PI / 2; sosBtn.position.set(0, -.05, .07); sos.add(sosBtn); block(sos, C('#333'), .02, .14, .02, .1, .25, 0); }
// ambulans
const amb2 = new THREE.Group(); scene.add(hid(amb2)); const amL2 = [];
{ const W = C('#f8f8f8'), R = C('#e02020'); block(amb2, W, 2.4, 2.4, 5, 0, 1.6, 0); block(amb2, W, 2.3, 1.6, 1.4, 0, 1.2, -3.1); block(amb2, new THREE.MeshBasicMaterial({ color: '#9fdcff' }), 2.0, .7, .05, 0, 1.7, -3.82); block(amb2, R, 2.42, .3, 5.02, 0, 1.3, 0);
  plane(amb2, new THREE.MeshBasicMaterial({ map: pixTex(128, 32, g => { g.fillStyle = '#f8f8f8'; g.fillRect(0, 0, 128, 32); g.fillStyle = '#e02020'; g.font = '900 24px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('AMBULANS', 64, 17); }, true) }), 1.9, .45, 0, 1.0, -3.81);
  amL2.push(block(amb2, new THREE.MeshBasicMaterial({ color: '#ff2020' }), .4, .2, .4, -.6, 2.9, -1.8), block(amb2, new THREE.MeshBasicMaterial({ color: '#2060ff' }), .4, .2, .4, .6, 2.9, -1.8));
  [[-1.1, -2.6], [1.1, -2.6], [-1.1, 1.6], [1.1, 1.6]].forEach(([x, z]) => { const cy = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .3, 14), C('#151515')); cy.rotation.z = Math.PI / 2; cy.position.set(x, .42, z); amb2.add(cy); }); }
// sağlık ekibi
const pmd = [0, 1].map(i => mkS(i ? '#3fa79a' : '#f8f8f8', ['#c98e6a', '#f2cba8'][i], ['#111', '#6b3a1a'][i]));
const strch = new THREE.Group(); scene.add(hid(strch)); block(strch, C('#ff8a1a'), .7, .08, 2.0, 0, 0, 0); block(strch, C('#ddd'), .05, .05, 2.6, -.36, 0, 0); block(strch, C('#ddd'), .05, .05, 2.6, .36, 0, 0);
// müdür kravat + gözlük
const tie = hid(block(usta.body, C('#1b3f8a'), .09, .45, .02, 0, 1.25, .14)); const gls = new THREE.Group(); usta.head.add(gls); hid(gls); block(gls, C('#111'), .42, .05, .02, 0, .3, .26); block(gls, C('#111'), .14, .1, .02, -.11, .28, .265); block(gls, C('#111'), .14, .1, .02, .11, .28, .265);
CAPS_PLACEHOLDER
const SWELL = 3.2, JSAY1 = 6.7, SCARED = 9.5, FART = 11.36, BIG = 13.9, POP = 16.88, CEIL = 18.4, SOSO = 20.66, BTN = 23.94, SIREN = 24.5, WALL = 27.3, RUN = 29.4, DSAY = 32.1, JSAY = 34.96, ASH = 37.84, ENDC = 39.8;
const STAMPS2 = [[4.7, 'ŞİŞİYOR 🎈', '#ff5a7a'], [FART + .35, 'OSSSSS 💨', '#9ccf5a'], [POP + .05, 'PATLADIII 💥', '#ff5a7a'], [19.4, 'YAPIŞTI 🕷️', '#ffffff'], [WALL + .05, 'GÜÜM 🧱💥', '#ffd84a']];
const blS = tt => tt < SWELL ? 0 : tt < POP ? .18 + .35 * seg(tt, SWELL, 6.2) + .3 * seg(tt, FART, BIG) + .35 * seg(tt, BIG, POP) : 0;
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
  const H2 = c => c.headPos();
  clG.visible = true; lights('#e8e0c8', null, 1.0, .7, C3(-10, 12, 6), C3(0, 0, 0)); clkH.rotation.z = -Math.floor(t) * .3;
  // ===== duvar =====
  const wsh = t > SIREN && t < WALL ? .03 * seg(t, SIREN, WALL) : 0;
  bricks.forEach((m, i) => { const u = m.userData; m.visible = true; m.rotation.set(0, 0, 0); m.position.set(SNX + u.bx + Math.sin(t * 40 + i) * wsh, u.by, 7.6);
    if (u.hole && t > WALL) { const e = Math.min(t - WALL, 1.6); const vz = -(4 + hash(i) * 5), vx = (hash(i * 3) - .5) * 5, vy = 2 + hash(i * 5) * 4; m.position.set(SNX + u.bx + vx * e, Math.max(.375 * .5, u.by + vy * e - 4.9 * e * e), 7.6 + vz * e); m.rotation.set(e * 4 * hash(i), e * 3, e * 5 * hash(i * 7)); if (m.position.y <= .19) m.rotation.set(0, e * 3, 0); } });
  // ===== ambulans =====
  if (t > WALL - .2) { amb2.visible = true; const k = sm(seg(t, WALL - .2, WALL + .5)); amb2.position.set(SNX - 3.75, 0, lerp(12.8, 10.6, k)); amb2.rotation.set(0, 0, 0); amL2.forEach((m, i) => m.material.color.set(Math.floor(t * 6 + i) % 2 ? (i ? '#2060ff' : '#ff2020') : '#333')); }
  // ===== sıralar =====
  const P0 = C3(-3.75, 0, 7.0), P1 = C3(-1.2, 0, -.3), rk = sm(seg(t, RUN, 31.6));
  deskG.forEach((g, i) => { const u = g.userData; g.visible = true; g.position.set(SNX + u.x, 0, u.z); g.rotation.set(0, 0, 0);
    if (u.c < 2 && u.r > 0) { const kt = RUN + (7.0 - (u.z + .3)) / 7.3 * 2.2 + (u.c === 0 ? .15 : 0); if (t > kt) { const e = Math.min(t - kt, .9), sd = u.c === 0 ? -1 : 1; g.position.set(SNX + u.x + sd * 2.2 * e, Math.max(0, 3.2 * e - 4.9 * e * e), u.z - 1.4 * e); g.rotation.set(-e * 1.5, e * 2 * sd, sd * Math.min(1, e * 1.8) * Math.PI / 2); } } });
  // ===== A & J =====
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy');
  stand(J, SNX + .9, 1.0, Math.PI); J.sit();
  if (t < POP) { stand(A, SNX - .9, 1.0, Math.PI); A.sit();
    if (t < SWELL) { A.armR.rotation.x = -.9; A.head.rotation.x = .3; }
    else if (t < SCARED) { A.face(t < 4.4 ? 'happy' : 'shock'); A.head.rotation.y = -.8; A.head.rotation.x = .2; }
    else if (t < FART) { A.face('scared'); A.root.position.x += Math.sin(t * 45) * .015; }
    else { A.face(t < FART + .6 ? 'shock' : t < BIG ? 'sneaky' : 'scared'); A.root.position.y += Math.abs(Math.sin(t * 30)) * .05 * (t > BIG ? 1 : 1 - seg(t, FART, FART + 1)); } }
  else { const k = eo(seg(t, POP, POP + .45)); const p0 = C3(-.9, -.3, 1.0), p1 = C3(-.9, 4.12, 1.9); A.root.rotation.order = 'YXZ'; A.root.rotation.set(Math.PI / 2 * k, Math.PI, 0); A.root.position.lerpVectors(p0, p1, k);
    A.armL.rotation.z = -1.3 * k; A.armR.rotation.z = 1.3 * k; A.legL.rotation.z = -.5 * k; A.legR.rotation.z = .5 * k; A.face(t < CEIL ? 'shock' : t < ASH ? 'scared' : 'happy'); if (t > POP + .45 && t < POP + .8) A.root.position.y += .06 * Math.sin(seg(t, POP + .45, POP + .8) * Math.PI * 3);
    if (t > ASH) shades.visible = true; }
  if (t > JSAY1 && t < SCARED) { talk(J, JSAY1 + .05, 9.0, 'shock'); J.head.rotation.y = .9; J.armR.rotation.x = -1.5; J.armR.rotation.z = .6; }
  else if (t > SWELL && t < POP) { J.face('shock'); J.head.rotation.y = .8; }
  else if (t > POP && t < SOSO) { J.face('shock'); J.head.rotation.x = -.9; }
  else if (t > SOSO && t < WALL) { J.face(t < BTN ? 'angry' : 'sneaky'); J.armR.rotation.x = -1.4; J.head.rotation.x = .2; }
  else if (t > WALL && t < JSAY) { J.face('shock'); J.head.rotation.y = 2.4 * 0 + 1.0; }
  else if (t > JSAY) { talk(J, JSAY + .05, 39.0); J.armR.rotation.x = -2.9; J.head.rotation.x = -.6; J.head.rotation.y = .5; }
  // ===== balon =====
  const bs = blS(t); if (bs > 0) { blon.visible = true; const wob = 1 + Math.sin(t * (t > BIG ? 30 : 8)) * (t > BIG ? .06 : .03); A.root.updateMatrixWorld(true); blon.position.copy(held(A, 0, .5, -(.15 + bs * .85))); blon.scale.set(bs * wob, bs / wob, bs * wob); }
  if (t > POP && t < POP + 2.5) { const e = t - POP, src = C3(-.9, .6, 1.5); cnf.forEach((m, i) => { const a = hash(i) * Math.PI * 2, sp = 2 + hash(i * 3) * 5, up = 3 + hash(i * 5) * 6; m.visible = true; m.position.set(src.x + Math.cos(a) * sp * e * .6, Math.max(.02, src.y + up * e - 3 * e * e), src.z + Math.sin(a) * sp * e * .6); m.rotation.set(e * 9 + i, e * 7, i); });
    if (e < .9) rings.forEach((r, i) => { const qq = e / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#ff5a7a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.6 + qq * 6); r.material.opacity = .9 * (1 - qq); }); if (e < .6) shk = Math.max(shk, .14 * (1 - e / .6)); }
  // ===== osuruk =====
  if (t > FART && t < POP + 1.5) { const src = held(A, 0, .5, -.3); const ee = t - FART; fC.forEach((m, j) => { if (j > 35) return; const q = (t / 1.6 + hash(j)) % 1; m.visible = true; m.position.set(src.x + (hash(j * 3) - .5) * q * 2.5, src.y + q * 1.6, src.z + q * 1.2 + (hash(j * 7) - .5) * q); m.scale.setScalar(.15 + q * .7); m.material.opacity = .55 * (1 - q) * (1 - seg(t, POP, POP + 1.5)); });
    if (ee < .9) rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.4 + qq * 3); r.material.opacity = .8 * (1 - qq); }); }
  // ===== SOS =====
  if (t > SOSO && t < WALL) { sos.visible = true; J.root.updateMatrixWorld(true); sos.position.copy(J.armR.localToWorld(V3(0, -.8, .1))); sos.rotation.set(0, Math.PI, 0); sosBtn.position.z = .07 - (t > BTN && t < BTN + .3 ? .03 : 0); sosBtn.material.color.set(t > BTN && Math.floor(t * 8) % 2 ? '#ff6060' : '#c01010'); }
  // ===== öğrenciler =====
  stud.forEach((g, i) => { const [x, z] = SPOS[i]; const u = g.userData; g.visible = true; g.position.set(SNX + x, -.3, z); g.rotation.set(0, Math.PI, 0); u.lL.rotation.set(-Math.PI / 2, 0, 0); u.lR.rotation.set(-Math.PI / 2, 0, 0); u.aL.rotation.set(-.7, 0, 0); u.aR.rotation.set(-.9 + Math.sin(t * 9 + i) * .08, 0, 0); u.hd.rotation.set(.35, 0, 0); u.mo.scale.copy(u.ms);
    if (t > SWELL + 1.2 + hash(i) * .5 && t < POP) { u.hd.rotation.set(0, x < -.9 ? -1.2 : 1.2, 0); u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); }
    if (t > FART + .8 && t < POP) { u.aR.rotation.set(-2.3, 0, .55); }
    if (t > POP + .2 && t < SIREN) { u.hd.rotation.set(-.8, 0, 0); u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); u.aL.rotation.x = u.aR.rotation.x = -2.6; }
    if (t > SIREN) { u.hd.rotation.set(0, Math.PI * .9 * (x < 0 ? -1 : 1) * .55, 0); u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); if (t > JSAY) u.hd.rotation.set(-.8, 0, 0); } });
  // ===== doktor ekibi =====
  if (t > WALL + .4) { const D2 = doc; D2.root.visible = true; let p, yw;
    if (t < RUN) { const k = seg(t, WALL + .4, WALL + 1.2); p = V3(P0.x, 0, lerp(9.0, P0.z, k)); yw = Math.PI; if (k < 1) D2.walk(t, 10, .7); D2.face('angry'); }
    else { p = V3(lerp(P0.x, P1.x, rk), 0, lerp(P0.z, P1.z, rk)); yw = rk < 1 ? Math.atan2(P1.x - P0.x, P1.z - P0.z) : Math.PI * .1; if (rk < 1) D2.walk(t, 14, .9); D2.face('angry'); }
    stand(D2, p.x, p.z, yw);
    if (t > 31.6) { D2.face('shock'); talk(D2, DSAY + .1, 34.2, 'shock'); D2.head.rotation.y = Math.sin(t * 2.5) * .7; D2.armL.rotation.z = .6; D2.armR.rotation.z = -.6; }
    if (t > ASH) { D2.head.rotation.set(-.8, 0, 0); D2.face('shock'); D2.armL.rotation.set(0, 0, 0); D2.armR.rotation.set(0, 0, 0); }
    pmd.forEach((g, i) => { const u = g.userData; g.visible = true; const k = seg(t, WALL + .7, WALL + 1.6); g.position.set(SNX - 3.75 + (i ? .8 : -.8), 0, lerp(9.4, 6.0, k)); g.rotation.set(0, Math.PI, 0); u.lL.rotation.set(k < 1 ? Math.sin(t * 10 + i * 3) * .6 : 0, 0, 0); u.lR.rotation.set(k < 1 ? -Math.sin(t * 10 + i * 3) * .6 : 0, 0, 0); u.aL.rotation.set(-.4, 0, 0); u.aR.rotation.set(-.4, 0, 0); u.hd.rotation.set(t > ASH ? -.7 : 0, 0, 0); u.mo.scale.copy(u.ms); });
    strch.visible = true; strch.position.copy(V3(SNX - 3.75, .78, lerp(9.4, 6.0, seg(t, WALL + .7, WALL + 1.6)))); }
  // ===== kamera =====
  if (t < SWELL) { cam.copy(C3(5, 3.3, -4.6)); look.copy(C3(-.5, .8, 1.8)); fov = 58; }
  else if (t < JSAY1) { cam.copy(C3(-3.3, 1.4, 3.6)); look.copy(C3(-.9, .7, 1.4)); fov = 52; }
  else if (t < SCARED) { const h = H2(J); cam.copy(h).add(V3(-.5, -.05, -1.5)); look.copy(h).add(V3(-.1, -.2, 0)); fov = 50; }
  else if (t < FART) { const h = H2(A); cam.copy(h).add(V3(.3, -.05, -1.5)); look.copy(h).add(V3(0, -.2, 0)); fov = 50; }
  else if (t < BIG) { cam.copy(C3(-3.8, 1.8, 4.2)); look.copy(C3(-.9, .8, 1.4)); fov = 54; }
  else if (t < POP) { cam.copy(C3(-3.0, 1.3, 2.4)); look.copy(blon.position); fov = 54; }
  else if (t < CEIL) { cam.copy(C3(0, 2.0, -4.6)); look.copy(C3(-.9, 2.6, 1.4)); fov = 66; }
  else if (t < SOSO) { cam.copy(C3(.4, 1.3, -1.0)); look.copy(C3(-.9, 4.2, 1.0)); fov = 62; }
  else if (t < 23.1) { const h = H2(J); cam.copy(h).add(V3(-.4, -.2, -1.6)); look.copy(h).add(V3(-.1, -.45, 0)); fov = 52; }
  else if (t < SIREN) { cam.copy(sos.position).add(V3(.05, .08, -.75)); look.copy(sos.position); fov = 46; }
  else if (t < RUN) { cam.copy(C3(1.5, 3.3, -3)); look.copy(C3(-3.5, 1.4, 7.4)); fov = 54; }
  else if (t < DSAY) { cam.copy(C3(2.4, 2.4, -2.4)); look.copy(doc.root.position).add(V3(0, 1, 0)); fov = 60; }
  else if (t < JSAY) { const h = H2(doc); const yw = doc.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.9, -.1, Math.cos(yw) * 1.9)); look.copy(h).add(V3(0, -.2, 0)); fov = 52; }
  else if (t < ASH) { const h = H2(J); cam.copy(h).add(V3(-.5, -.05, -1.6)); look.copy(h).add(V3(-.1, .1, 0)); fov = 52; }
  else { const h = H2(A); cam.copy(h).add(V3(.3, -1.5, -.4)); look.copy(h); fov = 52; }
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
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>SOS 🆘🚑'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#ff6b6b'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'BASURU PATLAYAN<br>ARKADAŞINA GÖNDER 🎈💥'); setHTML(el.small, 'duvar: yok · sıralar: devrik · abdullah: tavanda'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ffd84a'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > POP && t < POP + .35) { fl = Math.max(fl, .6 * (1 - (t - POP) / .35)); fcol = '#ffd0dc'; }
  if (t > BTN && t < BTN + .25) { fl = Math.max(fl, .35); fcol = '#ff3030'; }
  if (t > SIREN && t < RUN) { fl = Math.max(fl, .1 * Math.abs(Math.sin(t * 6))); fcol = Math.floor(t * 3) % 2 ? '#2060ff' : '#ff2020'; }
  if (t > WALL && t < WALL + .3) { fl = Math.max(fl, .5 * (1 - (t - WALL) / .3)); fcol = '#fff'; }
  if (t > ASH && t < ASH + .2) { fl = Math.max(fl, .35); fcol = '#ffd84a'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
